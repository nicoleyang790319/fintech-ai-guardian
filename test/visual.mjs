/**
 * Fintech AI 守護者 v3 - 前端視覺測試
 * 使用 Playwright 測試桌面（1440×900）和手機（390×844）視圖
 */

import { chromium } from 'playwright';
import { spawn, execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, mkdirSync, copyFileSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..');
const artifactsDir = '/opt/cursor/artifacts';

// Ensure artifacts directory exists
if (!existsSync(artifactsDir)) {
  mkdirSync(artifactsDir, { recursive: true });
}

// Test configurations
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 }
];

let server;
let serverPort = 8765;

async function startServer() {
  return new Promise((resolve, reject) => {
    // Use Python's simple HTTP server which is more reliable
    server = spawn('python3', ['-m', 'http.server', String(serverPort)], {
      cwd: projectRoot,
      stdio: ['ignore', 'pipe', 'pipe']
    });
    
    let started = false;
    
    const checkServer = async () => {
      try {
        const response = await fetch(`http://localhost:${serverPort}/`);
        if (response.ok) {
          if (!started) {
            started = true;
            resolve();
          }
          return true;
        }
      } catch (e) {
        // Server not ready yet
      }
      return false;
    };
    
    server.stderr.on('data', (data) => {
      // Python http.server logs to stderr
      const output = data.toString();
      if (output.includes('Serving HTTP') && !started) {
        setTimeout(checkServer, 300);
      }
    });
    
    server.on('error', reject);
    server.on('exit', (code) => {
      if (!started) reject(new Error(`Server exited with code ${code}`));
    });
    
    // Poll for server readiness
    const pollInterval = setInterval(async () => {
      const ready = await checkServer();
      if (ready) {
        clearInterval(pollInterval);
      }
    }, 300);
    
    setTimeout(() => {
      clearInterval(pollInterval);
      if (!started) {
        started = true;
        resolve();
      }
    }, 5000);
  });
}

async function stopServer() {
  if (server) {
    server.kill();
  }
}

async function runVisualTests() {
  console.log('\n========== Frontend Visual Tests ==========\n');
  
  const results = [];
  let browser;
  
  try {
    // Start local server
    console.log('📦 Starting local server...');
    await startServer();
    console.log(`✅ Server running at http://localhost:${serverPort}`);
    
    // Launch browser
    browser = await chromium.launch({ headless: true });
    
    for (const viewport of viewports) {
      console.log(`\n📱 Testing ${viewport.name} (${viewport.width}×${viewport.height})...`);
      
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        recordVideo: { 
          dir: join(__dirname, 'videos'),
          size: { width: viewport.width, height: viewport.height }
        }
      });
      
      const page = await context.newPage();
      const errors = [];
      
      page.on('console', msg => {
        if (msg.type() === 'error') {
          const text = msg.text();
          // Ignore expected 404s for API endpoints when testing static files
          if (text.includes('404') || text.includes('/api/') || text.includes('Failed to load resource')) {
            return;
          }
          errors.push(text);
        }
      });
      
      page.on('pageerror', error => {
        errors.push(error.message);
      });
      
      try {
        // Load the page
        await page.goto(`http://localhost:${serverPort}`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(1000);
        
        // Test 1: Check no console errors
        const hasErrors = errors.length > 0;
        if (hasErrors) {
          console.log(`  ❌ Console errors: ${errors.join(', ')}`);
        } else {
          console.log('  ✅ No console errors');
        }
        
        // Test 2: Check page renders (no blank)
        const bodyContent = await page.evaluate(() => document.body.innerText.length);
        const hasContent = bodyContent > 100;
        if (!hasContent) {
          console.log('  ❌ Page appears blank');
        } else {
          console.log('  ✅ Page has content');
        }
        
        // Test 3: Check unauthenticated user sees login gate (not tabs/content)
        const loginGate = await page.$('.login-gate');
        const authLoading = await page.$('.auth-loading');
        const topNav = await page.$('.top-nav');
        const bottomTabs = await page.$('.bottom-tabs');
        
        // After auth check completes, should see login gate OR loading
        if (loginGate || authLoading) {
          console.log('  ✅ Unauthenticated: Login gate or loading shown');
          
          // Should NOT see the app tabs
          if (bottomTabs) {
            console.log('  ❌ Tabs visible when unauthenticated');
          } else {
            console.log('  ✅ Tabs hidden when unauthenticated');
          }
          
          // Should NOT see the top nav
          if (topNav) {
            console.log('  ❌ Top nav visible when unauthenticated');
          } else {
            console.log('  ✅ Top nav hidden when unauthenticated');
          }
          
          // Check login gate has no guest bypass
          if (loginGate) {
            const guestButton = await page.evaluate(() => {
              const buttons = document.querySelectorAll('button');
              for (const btn of buttons) {
                if (btn.textContent.includes('訪客') || btn.textContent.includes('guest')) {
                  return true;
                }
              }
              return false;
            });
            
            if (guestButton) {
              console.log('  ❌ Guest bypass button found');
            } else {
              console.log('  ✅ No guest bypass button');
            }
            
            // Check login gate has no close button for dismissing
            const closeButton = await loginGate.$('.modal__close');
            if (closeButton) {
              console.log('  ❌ Login gate has close button');
            } else {
              console.log('  ✅ Login gate cannot be dismissed');
            }
            
            // Check login form renders
            const loginForm = await loginGate.$('#auth-login.active');
            if (loginForm) {
              console.log('  ✅ Login form renders');
            } else {
              console.log('  ❌ Login form not found');
            }
            
            // Check register form exists
            await page.click('[data-tab="register"]');
            await page.waitForTimeout(300);
            const registerForm = await loginGate.$('#auth-register.active');
            if (registerForm) {
              console.log('  ✅ Register form renders');
            } else {
              console.log('  ❌ Register form not found');
            }
          }
        } else {
          console.log('  ⚠️ No login gate found (may need backend for full test)');
        }
        
        // Test ISTQB page login gate
        console.log(`\n  Testing ISTQB page...`);
        await page.goto(`http://localhost:${serverPort}/istqb.html`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(1000);
        
        const istqbLoginGate = await page.$('.istqb-login-gate');
        const istqbAuthLoading = await page.$('.istqb-auth-loading');
        const istqbTabs = await page.$('.istqb-tabs');
        
        if (istqbLoginGate || istqbAuthLoading) {
          console.log('  ✅ ISTQB: Login gate or loading shown');
          
          if (istqbTabs) {
            console.log('  ❌ ISTQB tabs visible when unauthenticated');
          } else {
            console.log('  ✅ ISTQB tabs hidden when unauthenticated');
          }
        } else {
          console.log('  ⚠️ ISTQB: No login gate found (may need backend for full test)');
        }

        const completedAssessments = {
          round1: {
            radarScores: [2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 4, 1],
            assessment5d: { tech: 3, problem: 4, integration: 2, data: 5, collab: 3 },
            submittedAt: '2026-12-21T04:00:00.000Z'
          },
          round2: null,
          requiresRound1: false,
          round2Window: { start: '2027-06-01', end: '2027-07-31', timezone: 'Asia/Taipei' },
          round2Status: 'before_window'
        };

        const pendingAssessments = {
          round1: null,
          round2: null,
          requiresRound1: true,
          round2Window: { start: '2027-06-01', end: '2027-07-31', timezone: 'Asia/Taipei' },
          round2Status: 'before_window'
        };

        async function mockAuthMe(assessments, role = 'member') {
          await page.unroute('**/api/auth/me').catch(() => {});
          await page.route('**/api/auth/me', async (route) => {
            await route.fulfill({
              status: 200,
              contentType: 'application/json',
              body: JSON.stringify({
                user: {
                  id: 'test-user',
                  email: role === 'admin' ? 'admin@example.com' : 'member@example.com',
                  name: role === 'admin' ? 'Admin User' : 'Member User',
                  squad: 'Fintech QA',
                  role
                },
                progress: { xp: 0, level: 1, completedUnits: [], badges: [], radarScores: [], assessment5d: {} },
                assessments,
                requiresRound1: assessments.requiresRound1,
                squadOptions: ['Fintech QA', 'Core QA', 'Growth QA', 'Platform QA']
              })
            });
          });
        }

        await page.route('**/api/progress', async (route) => {
          await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ success: true })
          });
        });

        // Test already-logged-in /istqb load path (mock /api/auth/me)
        console.log(`\n  Testing already-logged-in ISTQB load...`);
        await mockAuthMe(completedAssessments);

        await page.goto(`http://localhost:${serverPort}/istqb.html`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(800);

        const stuckLoading = await page.$('.istqb-auth-loading');
        const istqbHeader = await page.$('#istqb-header');
        const istqbTabsLoggedIn = await page.$('#istqb-tabs .istqb-tab');
        const bodyText = await page.evaluate(() => document.body.innerText);

        if (stuckLoading || (bodyText.includes('載入中') && !istqbHeader)) {
          console.log('  ❌ ISTQB stuck on loading screen for already-logged-in user');
        } else {
          console.log('  ✅ ISTQB did not stay on loading screen');
        }

        if (istqbHeader && istqbTabsLoggedIn) {
          console.log('  ✅ Already-logged-in /istqb restored header and tabs');
        } else {
          console.log('  ❌ Already-logged-in /istqb missing header or tabs');
        }

        const loggedInIstqbOk = !stuckLoading && !!istqbHeader && !!istqbTabsLoggedIn;

        // Sprint cards: list daily materials and open reading content
        console.log(`\n  Testing ISTQB 8-day sprint reading flow...`);
        await mockAuthMe(completedAssessments);
        await page.goto(`http://localhost:${serverPort}/istqb.html`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(600);
        const sprintCards = await page.$$('.istqb-sprint-card');
        const firstCard = page.locator('.istqb-sprint-card[data-day="1"]');
        let sprintFlowOk = sprintCards.length === 8;
        if (!sprintFlowOk) {
          console.log(`  ❌ Expected 8 sprint cards, found ${sprintCards.length}`);
        } else {
          await firstCard.click();
          await page.waitForSelector('#sprint-day-modal.active');
          await page.waitForTimeout(400);
          const dayModal = await page.$('#sprint-day-modal.active, #sprint-day-modal');
          const materialButtons = await page.$$('.istqb-sprint-material');
          const dayModalText = await page.evaluate(() => document.getElementById('sprint-day-modal')?.innerText || '');
          if (dayModal && materialButtons.length >= 6 && dayModalText.includes('本日學習目標')) {
            console.log('  ✅ Day card opens material list');
          } else {
            console.log(`  ❌ Day card did not list materials modal=${!!dayModal} materials=${materialButtons.length}`);
            sprintFlowOk = false;
          }
          await page.screenshot({ path: join(artifactsDir, `screenshot-sprint-day-${viewport.name}.png`), fullPage: false });

          if (materialButtons.length > 0) {
            await materialButtons[0].click();
            await page.waitForSelector('#reading-modal.active');
            await page.waitForTimeout(400);
            const readingText = await page.evaluate(() => document.getElementById('reading-modal')?.innerText || '');
            const readingOk = readingText.includes('學習目標') && readingText.includes('核心概念') && readingText.includes('練習提示');
            if (readingOk) {
              console.log('  ✅ Material opens full reading content');
            } else {
              console.log('  ❌ Reading modal missing structured content');
              sprintFlowOk = false;
            }
            await page.screenshot({ path: join(artifactsDir, `screenshot-sprint-reading-${viewport.name}.png`), fullPage: false });
            await page.click('#close-reading-modal-2');
            await page.waitForTimeout(350);
            const dayModalStillOpen = await page.$('#sprint-day-modal');
            if (dayModalStillOpen) {
              await page.click('#close-sprint-day-modal-2');
              await page.waitForTimeout(350);
            }
          }

          await firstCard.focus();
          await page.keyboard.press('Enter');
          await page.waitForTimeout(300);
          const keyboardOpened = await page.$('#sprint-day-modal');
          if (keyboardOpened) {
            console.log('  ✅ Keyboard Enter opens sprint day card');
          } else {
            console.log('  ❌ Keyboard Enter did not open sprint day card');
            sprintFlowOk = false;
          }
          await page.keyboard.press('Escape');
          await page.waitForTimeout(350);
        }

        // Round 1 required: ISTQB blocked
        console.log(`\n  Testing ISTQB Round 1 gate...`);
        await mockAuthMe(pendingAssessments);
        await page.goto(`http://localhost:${serverPort}/istqb.html`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(600);
        const istqbGateText = await page.evaluate(() => document.body.innerText);
        const istqbRound1Btn = await page.$('a[href="index.html"]');
        const istqbBlocked = istqbGateText.includes('請先完成第 1 次能力自評') && !!istqbRound1Btn;
        if (istqbBlocked) {
          console.log('  ✅ ISTQB blocked until Round 1 is submitted');
        } else {
          console.log('  ❌ ISTQB Round 1 gate missing');
        }
        await page.screenshot({ path: join(artifactsDir, `screenshot-istqb-round1-${viewport.name}.png`), fullPage: false });

        // Round 1 required: main app onboarding
        console.log(`\n  Testing main app Round 1 onboarding...`);
        await mockAuthMe(pendingAssessments);
        await page.goto(`http://localhost:${serverPort}/`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(800);
        const onboardingBanner = await page.$('#onboarding-banner');
        const assessmentPage = await page.$('#page-assessment.active');
        const lockedTabs = await page.$$('.tab-btn--locked');
        const submitBtn = await page.evaluate(() => document.body.innerText.includes('送出第 1 次自評'));
        const prefilledNicole = await page.evaluate(() => {
          const selected = document.querySelectorAll('#ability-form .rating-btn.selected');
          return selected.length > 0;
        });
        const overlapIssue = await page.evaluate(() => {
          const banner = document.getElementById('onboarding-banner');
          const nav = document.querySelector('.top-nav');
          if (!banner || !nav) return false;
          const b = banner.getBoundingClientRect();
          const n = nav.getBoundingClientRect();
          return b.top < n.bottom - 1;
        });

        if (onboardingBanner && assessmentPage && lockedTabs.length >= 3 && submitBtn && !prefilledNicole && !overlapIssue) {
          console.log('  ✅ Round 1 onboarding locks tabs, shows banner, and starts empty');
        } else {
          console.log(`  ❌ Round 1 onboarding UI issue banner=${!!onboardingBanner} page=${!!assessmentPage} locked=${lockedTabs.length} submit=${submitBtn} prefilled=${prefilledNicole} overlap=${overlapIssue}`);
        }
        await page.screenshot({ path: join(artifactsDir, `screenshot-round1-${viewport.name}.png`), fullPage: true });

        // Manager dashboard assessment visibility
        console.log(`\n  Testing manager dashboard assessments...`);
        await mockAuthMe(completedAssessments, 'admin');
        await page.route('**/api/admin/overview', async (route) => {
          await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
              kpis: {
                totalMembers: 2,
                activeIn7Days: 1,
                avgCompletionPercent: 20,
                avgXP: 100,
                notStarted: 1,
                lagging: 0,
                round1Completed: 1,
                round1CompletionRate: 50,
                round2Completed: 0,
                round2CompletionRate: 0
              },
              members: [
                {
                  id: 'm1',
                  name: 'Member User',
                  email: 'member@example.com',
                  squad: 'Fintech QA',
                  role: 'member',
                  completedUnitsCount: 3,
                  xp: 200,
                  lastActiveAt: '2026-12-21T04:00:00.000Z',
                  round2Status: 'before_window',
                  assessments: {
                    round1: {
                      submittedAt: '2026-12-21T04:00:00.000Z',
                      radarScores: [2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 4, 1],
                      assessment5d: { tech: 3, problem: 4, integration: 2, data: 5, collab: 3 },
                      radarAvg: 2.5,
                      dim5Avg: 3.4
                    },
                    round2: null
                  }
                },
                {
                  id: 'm2',
                  name: 'New User',
                  email: 'new@example.com',
                  squad: 'Fintech QA',
                  role: 'member',
                  completedUnitsCount: 0,
                  xp: 0,
                  lastActiveAt: '2026-12-21T04:00:00.000Z',
                  round2Status: 'before_window',
                  assessments: { round1: null, round2: null }
                }
              ],
              wrongAnswerHeatmap: [],
              teamCapabilityAvg: { radar: [], assessment5d: {} },
              squadBreakdown: [{ squad: 'Fintech QA', memberCount: 2, avgXP: 100, avgCompletedUnits: 1.5 }],
              currentUserRole: 'admin',
              currentUserSquad: 'Fintech QA'
            })
          });
        });
        await page.goto(`http://localhost:${serverPort}/`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(500);
        await page.click('[data-tab="dashboard"]');
        await page.waitForTimeout(800);
        const dashboardText = await page.evaluate(() => document.body.innerText);
        const viewBtn = page.locator('button', { hasText: '查看自評' }).locator('visible=true').first();
        const viewBtnCount = await viewBtn.count();
        let dashboardOk = dashboardText.includes('第 1 次自評完成') && dashboardText.includes('查看自評') && dashboardText.includes('未填寫');
        if (dashboardOk) {
          console.log('  ✅ Manager dashboard shows assessment KPIs and member status');
        } else {
          console.log('  ❌ Manager dashboard missing assessment status');
        }
        await page.screenshot({ path: join(artifactsDir, `screenshot-dashboard-${viewport.name}.png`), fullPage: true });
        if (viewBtnCount > 0) {
          await viewBtn.click();
          await page.waitForTimeout(300);
          const modalText = await page.evaluate(() => document.getElementById('member-assessment-modal')?.innerText || '');
          const modalHasScores = modalText.includes('第 1 次') && modalText.includes('第 2 次') && modalText.includes('變化');
          if (!modalHasScores) {
            console.log('  ❌ Assessment detail modal missing score columns');
            dashboardOk = false;
          } else {
            console.log('  ✅ Assessment detail modal shows Round 1/Round 2 columns');
          }
          await page.screenshot({ path: join(artifactsDir, `screenshot-dashboard-modal-${viewport.name}.png`), fullPage: false });
        }

        const round1UiOk = !!(onboardingBanner && assessmentPage && lockedTabs.length >= 3 && submitBtn && !prefilledNicole && !overlapIssue);
        
        // Take screenshot
        const screenshotPath = join(artifactsDir, `screenshot-${viewport.name}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: false });
        console.log(`  📸 Screenshot saved: ${screenshotPath}`);
        
        results.push({
          viewport: viewport.name,
          errors: errors.length,
          hasContent,
          passed: errors.length === 0 && hasContent && loggedInIstqbOk && istqbBlocked && round1UiOk && dashboardOk && sprintFlowOk
        });
        
      } catch (e) {
        console.log(`  ❌ Test error: ${e.message}`);
        results.push({
          viewport: viewport.name,
          error: e.message,
          passed: false
        });
      } finally {
        // Save video
        await context.close();
        
        // Copy video to artifacts
        const videoDir = join(__dirname, 'videos');
        if (existsSync(videoDir)) {
          const { readdirSync } = await import('fs');
          const videos = readdirSync(videoDir);
          if (videos.length > 0) {
            const latestVideo = videos[videos.length - 1];
            const destPath = join(artifactsDir, `walkthrough-${viewport.name}.webm`);
            copyFileSync(join(videoDir, latestVideo), destPath);
            console.log(`  🎬 Video saved: ${destPath}`);
          }
        }
      }
    }
    
  } finally {
    if (browser) await browser.close();
    await stopServer();
  }
  
  // Summary
  console.log('\n========== Visual Test Summary ==========');
  const passed = results.filter(r => r.passed).length;
  const failed = results.filter(r => !r.passed).length;
  console.log(`Total: ${results.length}, Passed: ${passed}, Failed: ${failed}`);
  
  return failed === 0;
}

// Main
runVisualTests()
  .then(success => process.exit(success ? 0 : 1))
  .catch(e => {
    console.error('Visual test error:', e);
    process.exit(1);
  });
