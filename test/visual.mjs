/**
 * Fintech AI 守護者 v3 - 前端視覺測試
 * 使用 Playwright 測試桌面（1440×900）和手機（390×844）視圖
 */

import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, mkdirSync, copyFileSync } from 'fs';
import { startWorkerServer } from './server.mjs';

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
  server = await startWorkerServer(serverPort);
}

async function stopServer() {
  if (server?.close) {
    await server.close();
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
      const failedAssets = [];
      
      page.on('console', msg => {
        if (msg.type() === 'error') {
          const text = msg.text();
          errors.push(text);
        }
      });
      
      page.on('pageerror', error => {
        errors.push(error.message);
      });

      page.on('response', response => {
        const type = response.request().resourceType();
        if (response.status() >= 400 && ['stylesheet', 'script', 'image', 'font', 'media'].includes(type)) {
          failedAssets.push(`${response.status()} ${type} ${response.url()}`);
        }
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
            const loginForm = await loginGate.$('form#auth-login.active');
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

        console.log(`\n  Testing ISTQB quiz filters and answer reveal...`);
        await mockAuthMe(completedAssessments);
        await page.goto(`http://localhost:${serverPort}/istqb.html`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(600);
        await page.click('.istqb-tab[data-tab="quiz"]');
        await page.waitForSelector('.istqb-quiz-setup');
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: join(artifactsDir, `screenshot-istqb-quiz-filters-${viewport.name}.png`), fullPage: false });

        const quizSetupText = await page.locator('.istqb-quiz-setup').innerText();
        const hasQuizFilters = quizSetupText.includes('282')
          && !!(await page.$('[data-quiz-chapter="1"]'))
          && !!(await page.$('[data-quiz-klevel="K2"]'))
          && !!(await page.$('[data-quiz-mode="random10"]'))
          && !!(await page.$('[data-quiz-mode="sequential"]'));
        if (hasQuizFilters) {
          console.log('  ✅ Quiz setup shows 282 questions with chapter, K-level, and practice-mode filters');
        } else {
          console.log('  ❌ Quiz setup is missing expected filters or 282-question count');
        }

        await page.click('[data-quiz-chapter="1"]');
        await page.click('[data-quiz-mode="sequential"]');
        await page.click('#start-quiz');
        await page.waitForSelector('.istqb-quiz-question');
        await page.evaluate(() => window.scrollTo(0, 0));
        const hiddenBeforeSubmit = (await page.locator('.istqb-quiz-explain.visible').count()) === 0
          && (await page.locator('.istqb-quiz-choice.correct').count()) === 0;
        await page.screenshot({ path: join(artifactsDir, `screenshot-istqb-quiz-question-${viewport.name}.png`), fullPage: false });
        if (hiddenBeforeSubmit) {
          console.log('  ✅ Correct answer and explanation stay hidden before submit');
        } else {
          console.log('  ❌ Answer or explanation leaked before submit');
        }

        let notesVisible = false;
        for (let i = 0; i < 8; i++) {
          await page.click('.istqb-quiz-choice[data-option="0"]');
          await page.click('#submit-answer');
          await page.waitForSelector('.istqb-quiz-explain.visible');
          const explainText = await page.locator('.istqb-quiz-explain').innerText();
          notesVisible = explainText.includes('備註') || explainText.includes('Notes') || explainText.includes('HO-') || explainText.includes('標記');
          if (notesVisible || i === 7) {
            await page.waitForSelector('.istqb-toast', { state: 'detached', timeout: 4000 }).catch(() => {});
            await page.addStyleTag({ content: '.istqb-header,.istqb-tabs{position:static !important;}' });
            await page.locator('.istqb-quiz-question').screenshot({ path: join(artifactsDir, `screenshot-istqb-quiz-explanation-${viewport.name}.png`) });
            break;
          }
          const nextBtn = page.locator('#next-question');
          if (await nextBtn.count()) {
            await nextBtn.click();
            await page.waitForSelector('.istqb-quiz-question');
          }
        }
        const explainAfter = await page.locator('.istqb-quiz-explain').innerText();
        const explainHasMeta = (explainAfter.includes('學習目標') || explainAfter.includes('Learning objective') || explainAfter.includes('LO'))
          && (explainAfter.includes('K 級別') || explainAfter.includes('K-level') || /K[123]/.test(explainAfter));
        if (explainHasMeta) {
          console.log('  ✅ Post-answer explanation shows LO and K-level');
        } else {
          console.log('  ❌ Post-answer explanation is missing LO or K-level');
        }
        if (notesVisible) {
          console.log('  ✅ Post-answer explanation shows notes/flags');
        } else {
          console.log('  ❌ Could not find a noted question explanation in the CH1 sequential sample');
        }

        const overflowX = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
        if (!overflowX) {
          console.log('  ✅ Quiz view has no horizontal overflow');
        } else {
          console.log('  ❌ Quiz view has horizontal overflow');
        }
        const quizFlowOk = hasQuizFilters && hiddenBeforeSubmit && explainHasMeta && notesVisible && !overflowX;

        // Sprint cards: list daily materials and open reading content
        console.log(`\n  Testing ISTQB 8-day sprint reading flow...`);
        await mockAuthMe(completedAssessments);
        await page.goto(`http://localhost:${serverPort}/istqb.html`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(600);
        const sprintCards = await page.$$('.istqb-sprint-card');
        const firstCard = page.locator('.istqb-sprint-card[data-day="1"] .istqb-sprint-card__open');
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
        const istqbRound1Btn = await page.$('a[href="/"], a[href="index.html"]');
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

        // QA fixes: language, Day 8 progress, focus trap, 404, header, forms
        console.log(`\n  Testing QA language, Day 8, focus, 404, and header...`);
        await mockAuthMe(completedAssessments);
        await page.goto(`http://localhost:${serverPort}/istqb.html`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(500);
        await page.click('.istqb-lang-btn[data-lang="en"]');
        await page.waitForTimeout(300);
        const englishCardText = await page.evaluate(() => document.querySelector('.istqb-sprint-card[data-day="1"]')?.innerText || '');
        const englishCardsOk = englishCardText.includes('View materials') && englishCardText.includes('Read ') && englishCardText.includes('Chapter 1');
        if (englishCardsOk) {
          console.log('  ✅ English mode updates sprint card copy');
        } else {
          console.log(`  ❌ English sprint cards not localized: ${englishCardText.slice(0, 120)}`);
        }

        await page.click('.istqb-sprint-card[data-day="1"] .istqb-sprint-card__open');
        await page.waitForSelector('#sprint-day-modal.active');
        const englishDayText = await page.evaluate(() => document.getElementById('sprint-day-modal')?.innerText || '');
        const englishDayOk = englishDayText.includes("Today's learning objectives") && englishDayText.includes('Close');
        if (englishDayOk) {
          console.log('  ✅ English day modal is localized');
        } else {
          console.log('  ❌ English day modal missing localized labels');
        }

        const firstMaterial = page.locator('.istqb-sprint-material').first();
        await firstMaterial.click();
        await page.waitForSelector('#reading-modal.active');
        await page.waitForTimeout(150);
        const englishReading = await page.evaluate(() => document.getElementById('reading-modal')?.innerText || '');
        const englishReadingOk = englishReading.includes('Learning objectives')
          && englishReading.includes('Core concepts')
          && englishReading.includes('Practical case / checkpoints')
          && englishReading.includes('Practice prompt');
        if (englishReadingOk) {
          console.log('  ✅ English mode shows all four reading sections');
        } else {
          console.log('  ❌ English reading modal missing structured sections');
        }
        await page.screenshot({ path: join(artifactsDir, `screenshot-en-reading-${viewport.name}.png`), fullPage: false });

        const focusInsideReading = await page.evaluate(() => {
          const modal = document.getElementById('reading-modal');
          return !!(modal && modal.contains(document.activeElement));
        });
        await page.keyboard.press('Tab');
        const tabStayedInReading = await page.evaluate(() => {
          const modal = document.getElementById('reading-modal');
          return !!(modal && modal.contains(document.activeElement));
        });
        if (focusInsideReading && tabStayedInReading) {
          console.log('  ✅ Reading modal keeps keyboard focus inside');
        } else {
          console.log('  ❌ Reading modal focus trap failed');
        }

        await page.click('#mark-read-btn');
        await page.waitForTimeout(300);
        const markReadFocus = await page.evaluate(() => document.activeElement?.id === 'mark-read-btn');
        if (markReadFocus) {
          console.log('  ✅ Mark-as-read keeps focus on the button');
        } else {
          console.log('  ❌ Mark-as-read lost focus');
        }
        await page.keyboard.press('Escape');
        await page.waitForTimeout(350);
        await page.keyboard.press('Escape');
        await page.waitForTimeout(350);

        await page.click('.istqb-lang-btn[data-lang="zh"]');
        await page.waitForTimeout(200);
        await page.click('.istqb-sprint-card[data-day="8"] .istqb-sprint-card__open');
        await page.waitForSelector('#sprint-day-modal.active');
        const day8Text = await page.evaluate(() => document.getElementById('sprint-day-modal')?.innerText || '');
        const day8ProgressOk = day8Text.includes('0 / 8') && day8Text.includes('總複習與模擬考導讀');
        if (day8ProgressOk) {
          console.log('  ✅ Day 8 progress counts 8 materials including review');
        } else {
          console.log(`  ❌ Day 8 progress/review missing: ${day8Text.slice(0, 180)}`);
        }
        await page.screenshot({ path: join(artifactsDir, `screenshot-day8-${viewport.name}.png`), fullPage: false });
        await page.click('.istqb-sprint-material[data-extra="day8-review"]');
        await page.waitForSelector('#reading-modal.active');
        const reviewHasMark = await page.$('#mark-read-btn');
        if (reviewHasMark) {
          console.log('  ✅ Day 8 review has mark-as-read');
        } else {
          console.log('  ❌ Day 8 review missing mark-as-read');
        }
        await page.screenshot({ path: join(artifactsDir, `screenshot-day8-review-${viewport.name}.png`), fullPage: false });
        if (reviewHasMark) {
          await page.click('#mark-read-btn');
          await page.waitForTimeout(300);
        }
        await page.keyboard.press('Escape');
        await page.waitForTimeout(300);
        const day8AfterRead = await page.evaluate(() => document.getElementById('sprint-day-modal')?.innerText || '');
        const day8MarkedOk = day8AfterRead.includes('1 / 8');
        if (day8MarkedOk) {
          console.log('  ✅ Day 8 review mark-as-read updates progress to 1 / 8');
        } else {
          console.log(`  ❌ Day 8 progress did not update after review mark-as-read: ${day8AfterRead.slice(0, 180)}`);
        }
        await page.keyboard.press('Escape');
        await page.waitForTimeout(300);

        const nestedInteractive = await page.evaluate(() => {
          return [...document.querySelectorAll('.istqb-sprint-card')].some(card => card.getAttribute('role') === 'button' || card.querySelector('[role="button"] input, [role="button"] .istqb-sprint-check'));
        });
        const checkHeight = await page.evaluate(() => {
          const check = document.querySelector('.istqb-sprint-check');
          return check ? check.getBoundingClientRect().height : 0;
        });
        if (!nestedInteractive && checkHeight >= 44) {
          console.log('  ✅ Sprint cards avoid nested interactives and keep 44px check target');
        } else {
          console.log(`  ❌ Sprint card a11y issue nested=${nestedInteractive} height=${checkHeight}`);
        }

        const checkbox = page.locator('.istqb-sprint-check input[data-day="1"]');
        await checkbox.focus();
        await page.keyboard.press('Space');
        await page.waitForTimeout(250);
        const checkboxFocusKept = await page.evaluate(() => document.activeElement?.matches('.istqb-sprint-check input[data-day="1"]'));
        if (checkboxFocusKept) {
          console.log('  ✅ Checkbox Space re-render keeps focus');
        } else {
          console.log('  ❌ Checkbox Space re-render lost focus');
        }

        let headerOk = true;
        if (viewport.name === 'mobile') {
          const headerLayout = await page.evaluate(() => {
            const toggle = document.querySelector('.istqb-lang-toggle');
            const switcher = document.querySelector('.istqb-switcher');
            const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
            if (!toggle || !switcher) return { ok: false, overflow };
            const t = toggle.getBoundingClientRect();
            const s = switcher.getBoundingClientRect();
            return {
              ok: t.width > 200 && s.width > 80 && t.bottom <= s.top + 1 && !overflow,
              overflow,
              toggleWidth: t.width,
              switcherTop: s.top,
              toggleBottom: t.bottom
            };
          });
          headerOk = !!headerLayout.ok;
          if (headerLayout.ok) {
            console.log('  ✅ 390px ISTQB header keeps language toggle and back link tidy');
          } else {
            console.log(`  ❌ 390px ISTQB header layout issue ${JSON.stringify(headerLayout)}`);
          }
          await page.screenshot({ path: join(artifactsDir, `screenshot-istqb-header-${viewport.name}.png`), fullPage: false });
        }

        const notFound = await page.goto(`http://localhost:${serverPort}/this-page-does-not-exist/`, { waitUntil: 'networkidle' });
        const notFoundStatus = notFound?.status();
        const notFoundText = await page.evaluate(() => document.body.innerText);
        const nestedNotFound = await page.goto(`http://localhost:${serverPort}/foo/bar/`, { waitUntil: 'networkidle' });
        const robots = await page.goto(`http://localhost:${serverPort}/robots.txt`, { waitUntil: 'networkidle' });
        const robotsType = robots?.headers()['content-type'] || '';
        const readme = await page.goto(`http://localhost:${serverPort}/README.md`, { waitUntil: 'networkidle' });
        const notFoundAssetsOk = await page.evaluate(() => {
          const css = [...document.styleSheets].some(sheet => (sheet.href || '').includes('/style.css'));
          return css && document.body.innerText.includes('找不到這個頁面');
        });
        const notFoundConsoleErrors = errors.filter(text => !text.includes('Failed to load resource: the server responded with a status of 404'));
        const notFoundOk = notFoundStatus === 404
          && notFoundText.includes('找不到這個頁面')
          && nestedNotFound?.status() === 404
          && robotsType.includes('text/plain')
          && readme?.status() === 404
          && notFoundAssetsOk
          && failedAssets.length === 0
          && notFoundConsoleErrors.length === 0;
        if (notFoundOk) {
          console.log('  ✅ Missing paths return 404 page, robots.txt is text/plain, README is blocked');
        } else {
          console.log(`  ❌ 404/robots/README checks failed status=${notFoundStatus} robots=${robotsType} readme=${readme?.status()} assets=${failedAssets.join('; ')} console=${notFoundConsoleErrors.join('; ')}`);
        }
        await page.goto(`http://localhost:${serverPort}/foo/bar/`, { waitUntil: 'networkidle' });
        await page.screenshot({ path: join(artifactsDir, `screenshot-404-${viewport.name}.png`), fullPage: false });

        await page.unroute('**/api/auth/me').catch(() => {});
        await page.goto(`http://localhost:${serverPort}/`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(400);
        const homeText = await page.evaluate(() => document.body.innerText);
        const viewportContent = await page.evaluate(() => document.querySelector('meta[name="viewport"]')?.getAttribute('content') || '');
        const loginForm = await page.$('form#auth-login');
        const homeOk = !homeText.includes('闘關') && !viewportContent.includes('user-scalable=no') && !!loginForm;
        if (homeOk) {
          console.log('  ✅ Homepage uses 闖關, allows zoom, and wraps login in a form');
        } else {
          console.log('  ❌ Homepage typo/viewport/form check failed');
        }

        const qaOk = englishCardsOk && englishDayOk && englishReadingOk && focusInsideReading && tabStayedInReading && markReadFocus && day8ProgressOk && !!reviewHasMark && day8MarkedOk && !nestedInteractive && checkHeight >= 44 && checkboxFocusKept && notFoundOk && homeOk && headerOk;
        
        // Take screenshot
        const screenshotPath = join(artifactsDir, `screenshot-${viewport.name}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: false });
        console.log(`  📸 Screenshot saved: ${screenshotPath}`);
        
        const unexpectedConsoleErrors = errors.filter(text => !text.includes('Failed to load resource: the server responded with a status of 404'));
        if (unexpectedConsoleErrors.length > 0 || failedAssets.length > 0) {
          console.log(`  ❌ Unexpected console/asset errors: ${[...unexpectedConsoleErrors, ...failedAssets].join(' | ')}`);
        }
        results.push({
          viewport: viewport.name,
          errors: unexpectedConsoleErrors.length + failedAssets.length,
          hasContent,
          passed: unexpectedConsoleErrors.length === 0 && failedAssets.length === 0 && hasContent && loggedInIstqbOk && istqbBlocked && round1UiOk && dashboardOk && qaOk && sprintFlowOk && quizFlowOk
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
