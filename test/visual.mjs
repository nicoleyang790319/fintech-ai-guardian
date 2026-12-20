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
        
        // Test 3: Check header doesn't overlap
        const topNav = await page.$('.top-nav');
        const bottomTabs = await page.$('.bottom-tabs');
        
        if (topNav && bottomTabs) {
          const navBox = await topNav.boundingBox();
          const tabBox = await bottomTabs.boundingBox();
          
          // Check header items don't overlap
          const authBtn = await page.$('.auth-btn');
          const statusItems = await page.$$('.status-item');
          
          let headerOverlap = false;
          if (authBtn && statusItems.length > 0) {
            const authBox = await authBtn.boundingBox();
            for (const item of statusItems) {
              const itemBox = await item.boundingBox();
              if (itemBox && authBox) {
                // Check for horizontal overlap
                const overlap = !(authBox.x + authBox.width < itemBox.x || itemBox.x + itemBox.width < authBox.x);
                if (overlap && Math.abs(authBox.y - itemBox.y) < 20) {
                  headerOverlap = true;
                  break;
                }
              }
            }
          }
          
          if (headerOverlap) {
            console.log('  ❌ Header elements overlap');
          } else {
            console.log('  ✅ Header layout OK');
          }
        }
        
        // Test 4: Check tabs fit without overlap
        const tabs = await page.$$('.tab-btn');
        let tabOverlap = false;
        
        for (let i = 0; i < tabs.length - 1; i++) {
          const box1 = await tabs[i].boundingBox();
          const box2 = await tabs[i + 1].boundingBox();
          if (box1 && box2) {
            if (box1.x + box1.width > box2.x + 5) {
              tabOverlap = true;
              break;
            }
          }
        }
        
        if (tabOverlap) {
          console.log('  ❌ Tab buttons overlap');
        } else {
          console.log(`  ✅ ${tabs.length} tabs fit without overlap`);
        }
        
        // Test 5: Check login modal renders
        await page.click('.auth-btn');
        await page.waitForTimeout(500);
        
        const modal = await page.$('#auth-modal');
        if (modal) {
          const modalBox = await modal.boundingBox();
          if (modalBox && modalBox.width > 0 && modalBox.height > 0) {
            console.log('  ✅ Login modal renders');
          } else {
            console.log('  ❌ Login modal has no size');
          }
          
          // Close modal
          await page.click('.modal__close');
          await page.waitForTimeout(300);
        } else {
          console.log('  ❌ Login modal not found');
        }
        
        // Test 6: Navigate through tabs
        const tabNames = ['challenge', 'curriculum', 'guide', 'assessment'];
        for (const tabName of tabNames) {
          await page.click(`[data-tab="${tabName}"]`);
          await page.waitForTimeout(300);
          
          const pageEl = await page.$(`#page-${tabName}.active`);
          if (pageEl) {
            console.log(`  ✅ Tab "${tabName}" works`);
          } else {
            console.log(`  ❌ Tab "${tabName}" failed`);
          }
        }
        
        // Take screenshot
        const screenshotPath = join(artifactsDir, `screenshot-${viewport.name}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: false });
        console.log(`  📸 Screenshot saved: ${screenshotPath}`);
        
        results.push({
          viewport: viewport.name,
          errors: errors.length,
          hasContent,
          passed: errors.length === 0 && hasContent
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
