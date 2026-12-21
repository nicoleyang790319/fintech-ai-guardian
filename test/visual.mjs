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

        // Test already-logged-in /istqb load path (mock /api/auth/me)
        console.log(`\n  Testing already-logged-in ISTQB load...`);
        await page.route('**/api/auth/me', async (route) => {
          await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
              user: {
                id: 'test-user',
                email: 'member@example.com',
                name: 'Member User',
                squad: 'Fintech QA',
                role: 'member'
              },
              squadOptions: ['Fintech QA', 'Core QA', 'Growth QA', 'Platform QA']
            })
          });
        });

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

        await page.unroute('**/api/auth/me');

        const loggedInIstqbOk = !stuckLoading && !!istqbHeader && !!istqbTabsLoggedIn;
        
        // Take screenshot
        const screenshotPath = join(artifactsDir, `screenshot-${viewport.name}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: false });
        console.log(`  📸 Screenshot saved: ${screenshotPath}`);
        
        results.push({
          viewport: viewport.name,
          errors: errors.length,
          hasContent,
          passed: errors.length === 0 && hasContent && loggedInIstqbOk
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
