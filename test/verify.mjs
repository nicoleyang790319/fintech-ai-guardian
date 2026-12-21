/**
 * Fintech AI 守護者 v3 - 驗證測試腳本
 * 測試後端 API + 前端視覺
 */

import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync, existsSync, mkdirSync } from 'fs';
import { spawn } from 'child_process';

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..');

// ========== Test Configuration ==========
const TEST_INVITE_CODE = 'test-invite-123';
const TEST_ADMIN_CODE = 'test-admin-456';
const TEST_SESSION_SECRET = 'test-session-secret-at-least-32-chars';

// ========== Mock D1 Database using better-sqlite3 ==========
let Database;
try {
  Database = require('better-sqlite3');
} catch (e) {
  console.log('Installing better-sqlite3...');
  const { execSync } = require('child_process');
  execSync('npm install better-sqlite3 --no-save', { cwd: projectRoot, stdio: 'inherit' });
  Database = require('better-sqlite3');
}

class MockD1Database {
  constructor() {
    this.db = new Database(':memory:');
    this.initSchema();
  }

  initSchema() {
    const schema = readFileSync(join(projectRoot, 'schema.sql'), 'utf-8');
    const statements = schema.split(';').filter(s => s.trim());
    for (const stmt of statements) {
      if (stmt.trim()) {
        try {
          this.db.exec(stmt + ';');
        } catch (e) {
          // Ignore errors for IF NOT EXISTS
        }
      }
    }
  }

  prepare(sql) {
    const db = this.db;
    return {
      _sql: sql,
      _params: [],
      bind(...params) {
        this._params = params;
        return this;
      },
      async first() {
        try {
          const stmt = db.prepare(this._sql);
          return stmt.get(...this._params) || null;
        } catch (e) {
          console.error('D1 first error:', e.message, this._sql);
          return null;
        }
      },
      async all() {
        try {
          const stmt = db.prepare(this._sql);
          return { results: stmt.all(...this._params) };
        } catch (e) {
          console.error('D1 all error:', e.message, this._sql);
          return { results: [] };
        }
      },
      async run() {
        try {
          const stmt = db.prepare(this._sql);
          const result = stmt.run(...this._params);
          return { meta: { changes: result.changes } };
        } catch (e) {
          console.error('D1 run error:', e.message, this._sql);
          return { meta: { changes: 0 } };
        }
      }
    };
  }
}

// ========== Import Worker Module ==========
async function importWorker() {
  // Read the worker code
  let workerCode = readFileSync(join(projectRoot, '_worker.js'), 'utf-8');
  
  // Write to temp file and import (Node.js 20+ has built-in crypto.subtle)
  const tempFile = join(__dirname, '_worker_test.mjs');
  const { writeFileSync, unlinkSync } = await import('fs');
  writeFileSync(tempFile, workerCode);
  
  try {
    const module = await import(tempFile);
    return module.default;
  } finally {
    try { unlinkSync(tempFile); } catch {}
  }
}

// ========== Test Helpers ==========
function createMockRequest(method, path, body = null, cookies = '') {
  const url = `http://localhost${path}`;
  const headers = new Map([
    ['Content-Type', 'application/json'],
    ['Cookie', cookies]
  ]);
  
  return {
    method,
    url,
    headers: {
      get: (key) => headers.get(key) || null
    },
    json: async () => body
  };
}

function extractCookie(response) {
  const setCookie = response.headers.get('Set-Cookie');
  if (!setCookie) return '';
  const match = setCookie.match(/session=([^;]+)/);
  return match ? `session=${match[1]}` : '';
}

// ========== Test Suite ==========
let worker;
let db;
let env;
let testResults = [];

function test(name, fn) {
  return { name, fn };
}

async function runTests(tests) {
  console.log('\n========== Backend API Tests ==========\n');
  
  for (const t of tests) {
    try {
      await t.fn();
      console.log(`✅ ${t.name}`);
      testResults.push({ name: t.name, status: 'pass' });
    } catch (e) {
      console.log(`❌ ${t.name}: ${e.message}`);
      testResults.push({ name: t.name, status: 'fail', error: e.message });
    }
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(`${message}: expected ${expected}, got ${actual}`);
  }
}

// ========== Test Cases ==========
const tests = [
  // Health endpoint (public)
  test('GET /api/health returns ok without auth', async () => {
    const req = createMockRequest('GET', '/api/health');
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 200, 'Status code');
    const body = await res.json();
    assertEqual(body.status, 'ok', 'Health status');
  }),
  
  // Auth gating tests
  test('GET /api/progress without auth returns 401', async () => {
    const req = createMockRequest('GET', '/api/progress');
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 401, 'Status code');
  }),
  
  test('GET /api/admin/overview without auth returns 401', async () => {
    const req = createMockRequest('GET', '/api/admin/overview');
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 401, 'Status code');
  }),
  
  test('GET /api/admin/export.csv without auth returns 401', async () => {
    const req = createMockRequest('GET', '/api/admin/export.csv');
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 401, 'Status code');
  }),

  // Registration Tests
  test('Registration with invalid invite code returns 403', async () => {
    const req = createMockRequest('POST', '/api/auth/register', {
      inviteCode: 'wrong-code',
      name: 'Test User',
      email: 'test@example.com',
      squad: 'Fintech QA',
      pin: '1234'
    });
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 403, 'Status code');
    const body = await res.json();
    assert(body.error.includes('邀請碼'), 'Error message');
  }),

  test('Registration with valid invite code creates member', async () => {
    const req = createMockRequest('POST', '/api/auth/register', {
      inviteCode: TEST_INVITE_CODE,
      name: 'Member User',
      email: 'member@example.com',
      squad: 'Fintech QA',
      pin: '1234'
    });
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 201, 'Status code');
    const body = await res.json();
    assertEqual(body.user.role, 'member', 'Role');
    assertEqual(body.user.email, 'member@example.com', 'Email');
    assert(extractCookie(res).includes('session='), 'Has session cookie');
  }),

  test('Registration with admin code creates admin', async () => {
    const req = createMockRequest('POST', '/api/auth/register', {
      inviteCode: TEST_ADMIN_CODE,
      name: 'Admin User',
      email: 'admin@example.com',
      squad: 'Core QA',
      pin: '5678'
    });
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 201, 'Status code');
    const body = await res.json();
    assertEqual(body.user.role, 'admin', 'Role');
  }),

  test('Registration with duplicate email returns 409', async () => {
    const req = createMockRequest('POST', '/api/auth/register', {
      inviteCode: TEST_INVITE_CODE,
      name: 'Duplicate',
      email: 'member@example.com',
      squad: 'Fintech QA',
      pin: '1234'
    });
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 409, 'Status code');
  }),

  test('Registration with invalid PIN format returns 400', async () => {
    const req = createMockRequest('POST', '/api/auth/register', {
      inviteCode: TEST_INVITE_CODE,
      name: 'Bad PIN',
      email: 'badpin@example.com',
      squad: 'Fintech QA',
      pin: '123' // Too short
    });
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 400, 'Status code');
  }),

  // Login Tests
  test('Login with correct credentials succeeds', async () => {
    const req = createMockRequest('POST', '/api/auth/login', {
      email: 'member@example.com',
      pin: '1234'
    });
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 200, 'Status code');
    const body = await res.json();
    assert(body.success, 'Success flag');
    assert(body.user, 'Has user');
    assert(body.progress, 'Has progress');
  }),

  test('Login with wrong PIN returns 401', async () => {
    const req = createMockRequest('POST', '/api/auth/login', {
      email: 'member@example.com',
      pin: '9999'
    });
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 401, 'Status code');
  }),

  test('Login with nonexistent email returns 401', async () => {
    const req = createMockRequest('POST', '/api/auth/login', {
      email: 'nonexistent@example.com',
      pin: '1234'
    });
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 401, 'Status code');
  }),

  // Session Tests
  test('GET /api/auth/me with valid session returns user', async () => {
    // First login to get cookie
    const loginReq = createMockRequest('POST', '/api/auth/login', {
      email: 'member@example.com',
      pin: '1234'
    });
    const loginRes = await worker.fetch(loginReq, env);
    const cookie = extractCookie(loginRes);
    
    // Then check /me
    const meReq = createMockRequest('GET', '/api/auth/me', null, cookie);
    const meRes = await worker.fetch(meReq, env);
    assertEqual(meRes.status, 200, 'Status code');
    const body = await meRes.json();
    assert(body.user, 'Has user');
    assertEqual(body.user.email, 'member@example.com', 'Email');
  }),

  test('GET /api/auth/me without session returns null user', async () => {
    const req = createMockRequest('GET', '/api/auth/me');
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 200, 'Status code');
    const body = await res.json();
    assertEqual(body.user, null, 'User is null');
  }),

  test('Logout clears session cookie', async () => {
    const req = createMockRequest('POST', '/api/auth/logout');
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 200, 'Status code');
    const setCookie = res.headers.get('Set-Cookie');
    assert(setCookie.includes('Max-Age=0'), 'Cookie cleared');
  }),

  // Progress Sync Tests
  test('PUT /api/progress saves progress for authenticated user', async () => {
    // Login first
    const loginReq = createMockRequest('POST', '/api/auth/login', {
      email: 'member@example.com',
      pin: '1234'
    });
    const loginRes = await worker.fetch(loginReq, env);
    const cookie = extractCookie(loginRes);
    
    // Save progress
    const progressReq = createMockRequest('PUT', '/api/progress', {
      xp: 500,
      level: 2,
      completedUnits: ['U1-1', 'U1-2'],
      stageScores: { '1': 100 },
      badges: ['shield'],
      radarScores: [2, 4, 2, 3, 3, 4, 3, 3, 1, 1, 2, 1],
      assessment5d: { tech: 4, problem: 3, integration: 3, data: 2, collab: 4 },
      quizAttempts: [
        { stageId: '1', questionId: '1-1', isCorrect: true, selectedIndex: 1 },
        { stageId: '1', questionId: '1-2', isCorrect: false, selectedIndex: 0 }
      ]
    }, cookie);
    const progressRes = await worker.fetch(progressReq, env);
    assertEqual(progressRes.status, 200, 'Status code');
    
    // Verify by getting progress
    const getReq = createMockRequest('GET', '/api/progress', null, cookie);
    const getRes = await worker.fetch(getReq, env);
    const body = await getRes.json();
    assertEqual(body.xp, 500, 'XP saved');
    assertEqual(body.level, 2, 'Level saved');
    assertEqual(body.completedUnits.length, 2, 'Units saved');
  }),

  test('PUT /api/progress without auth returns 401', async () => {
    const req = createMockRequest('PUT', '/api/progress', { xp: 100 });
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 401, 'Status code');
  }),

  // RBAC Tests
  test('Member cannot access /api/admin/overview', async () => {
    // Login as member
    const loginReq = createMockRequest('POST', '/api/auth/login', {
      email: 'member@example.com',
      pin: '1234'
    });
    const loginRes = await worker.fetch(loginReq, env);
    const cookie = extractCookie(loginRes);
    
    // Try to access admin endpoint
    const adminReq = createMockRequest('GET', '/api/admin/overview', null, cookie);
    const adminRes = await worker.fetch(adminReq, env);
    assertEqual(adminRes.status, 403, 'Status code');
  }),

  test('Admin can access /api/admin/overview', async () => {
    // Login as admin
    const loginReq = createMockRequest('POST', '/api/auth/login', {
      email: 'admin@example.com',
      pin: '5678'
    });
    const loginRes = await worker.fetch(loginReq, env);
    const cookie = extractCookie(loginRes);
    
    // Access admin endpoint
    const adminReq = createMockRequest('GET', '/api/admin/overview', null, cookie);
    const adminRes = await worker.fetch(adminReq, env);
    assertEqual(adminRes.status, 200, 'Status code');
    const body = await adminRes.json();
    assert(body.kpis, 'Has KPIs');
    assert(body.members, 'Has members');
    assert(body.wrongAnswerHeatmap !== undefined, 'Has heatmap');
  }),

  test('Create lead user and verify squad filter', async () => {
    // Create lead user
    const registerReq = createMockRequest('POST', '/api/auth/register', {
      inviteCode: TEST_INVITE_CODE,
      name: 'Lead User',
      email: 'lead@example.com',
      squad: 'Growth QA',
      pin: '1111'
    });
    await worker.fetch(registerReq, env);
    
    // Admin promotes to lead
    const adminLoginReq = createMockRequest('POST', '/api/auth/login', {
      email: 'admin@example.com',
      pin: '5678'
    });
    const adminLoginRes = await worker.fetch(adminLoginReq, env);
    const adminCookie = extractCookie(adminLoginRes);
    
    // Get lead user ID
    const overviewReq = createMockRequest('GET', '/api/admin/overview', null, adminCookie);
    const overviewRes = await worker.fetch(overviewReq, env);
    const overviewBody = await overviewRes.json();
    const leadUser = overviewBody.members.find(m => m.email === 'lead@example.com');
    
    // Promote to lead
    const patchReq = createMockRequest('PATCH', `/api/admin/users/${leadUser.id}`, {
      role: 'lead'
    }, adminCookie);
    const patchRes = await worker.fetch(patchReq, env);
    assertEqual(patchRes.status, 200, 'Patch status');
    
    // Login as lead and check they only see their squad
    const leadLoginReq = createMockRequest('POST', '/api/auth/login', {
      email: 'lead@example.com',
      pin: '1111'
    });
    const leadLoginRes = await worker.fetch(leadLoginReq, env);
    const leadCookie = extractCookie(leadLoginRes);
    
    const leadOverviewReq = createMockRequest('GET', '/api/admin/overview', null, leadCookie);
    const leadOverviewRes = await worker.fetch(leadOverviewReq, env);
    assertEqual(leadOverviewRes.status, 200, 'Lead can access overview');
    const leadOverview = await leadOverviewRes.json();
    // Lead should only see their own squad
    const otherSquadMembers = leadOverview.members.filter(m => m.squad !== 'Growth QA');
    assertEqual(otherSquadMembers.length, 0, 'Lead only sees own squad');
  }),

  test('Admin can filter by squad', async () => {
    const loginReq = createMockRequest('POST', '/api/auth/login', {
      email: 'admin@example.com',
      pin: '5678'
    });
    const loginRes = await worker.fetch(loginReq, env);
    const cookie = extractCookie(loginRes);
    
    const req = createMockRequest('GET', '/api/admin/overview?squad=Fintech%20QA', null, cookie);
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 200, 'Status code');
    const body = await res.json();
    const otherSquad = body.members.filter(m => m.squad !== 'Fintech QA');
    assertEqual(otherSquad.length, 0, 'Only Fintech QA members');
  }),

  test('Admin can reset user PIN', async () => {
    // Login as admin
    const loginReq = createMockRequest('POST', '/api/auth/login', {
      email: 'admin@example.com',
      pin: '5678'
    });
    const loginRes = await worker.fetch(loginReq, env);
    const cookie = extractCookie(loginRes);
    
    // Get member user ID
    const overviewReq = createMockRequest('GET', '/api/admin/overview', null, cookie);
    const overviewRes = await worker.fetch(overviewReq, env);
    const overviewBody = await overviewRes.json();
    const memberUser = overviewBody.members.find(m => m.email === 'member@example.com');
    
    // Reset PIN
    const patchReq = createMockRequest('PATCH', `/api/admin/users/${memberUser.id}`, {
      newPin: '9999'
    }, cookie);
    const patchRes = await worker.fetch(patchReq, env);
    assertEqual(patchRes.status, 200, 'Patch status');
    
    // Verify new PIN works
    const newLoginReq = createMockRequest('POST', '/api/auth/login', {
      email: 'member@example.com',
      pin: '9999'
    });
    const newLoginRes = await worker.fetch(newLoginReq, env);
    assertEqual(newLoginRes.status, 200, 'New PIN works');
  }),

  test('istqb-app.js restores page structure before init when already logged in', async () => {
    const source = readFileSync(join(projectRoot, 'istqb-app.js'), 'utf-8');
    const initMatch = source.match(/async function init\(\) \{[\s\S]*?\n  \}/);
    assert(initMatch, 'init() found');
    const initBody = initMatch[0];
    const restoreIdx = initBody.indexOf('restoreFullPageStructure()');
    const initAppIdx = initBody.indexOf('initializeFullApp()');
    assert(restoreIdx !== -1, 'init() calls restoreFullPageStructure()');
    assert(initAppIdx !== -1, 'init() calls initializeFullApp()');
    assert(restoreIdx < initAppIdx, 'restoreFullPageStructure() runs before initializeFullApp()');
  }),

  test('app.js logout clears both v2 and v1 localStorage keys', async () => {
    const source = readFileSync(join(projectRoot, 'app.js'), 'utf-8');
    const logoutMatch = source.match(/async function handleLogout\(\) \{[\s\S]*?\n  \}/);
    assert(logoutMatch, 'handleLogout() found');
    const logoutBody = logoutMatch[0];
    assert(logoutBody.includes('localStorage.removeItem(GAME_DATA.STORAGE_KEY)'), 'Removes v2 storage key');
    assert(logoutBody.includes('localStorage.removeItem(GAME_DATA.STORAGE_KEY_V1)'), 'Removes v1 storage key');
  }),

  test('CSV export returns valid CSV with headers', async () => {
    const loginReq = createMockRequest('POST', '/api/auth/login', {
      email: 'admin@example.com',
      pin: '5678'
    });
    const loginRes = await worker.fetch(loginReq, env);
    const cookie = extractCookie(loginRes);
    
    const req = createMockRequest('GET', '/api/admin/export.csv', null, cookie);
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 200, 'Status code');
    
    const contentType = res.headers.get('Content-Type');
    assert(contentType.includes('text/csv'), 'Content-Type is CSV');
    
    // Check raw bytes for BOM (Node.js Response.text() strips BOM)
    const arrayBuffer = await res.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);
    // UTF-8 BOM is EF BB BF
    const hasBOM = bytes[0] === 0xEF && bytes[1] === 0xBB && bytes[2] === 0xBF;
    assert(hasBOM, 'Has UTF-8 BOM');
    
    // Decode and check content
    const text = new TextDecoder('utf-8').decode(bytes);
    assert(text.includes('姓名'), 'Has Chinese header');
  }),
];

// ========== Main ==========
async function main() {
  console.log('========== Fintech AI 守護者 v3 驗證測試 ==========');
  
  // Setup
  console.log('\n📦 Setting up test environment...');
  
  db = new MockD1Database();
  env = {
    DB: db,
    INVITE_CODE: TEST_INVITE_CODE,
    ADMIN_CODE: TEST_ADMIN_CODE,
    SESSION_SECRET: TEST_SESSION_SECRET,
    ASSETS: null
  };
  
  try {
    worker = await importWorker();
    console.log('✅ Worker module loaded');
  } catch (e) {
    console.error('❌ Failed to load worker:', e.message);
    process.exit(1);
  }
  
  // Run backend tests
  await runTests(tests);
  
  // Summary
  console.log('\n========== Test Summary ==========');
  const passed = testResults.filter(t => t.status === 'pass').length;
  const failed = testResults.filter(t => t.status === 'fail').length;
  console.log(`Total: ${testResults.length}, Passed: ${passed}, Failed: ${failed}`);
  
  if (failed > 0) {
    console.log('\n❌ Failed tests:');
    testResults.filter(t => t.status === 'fail').forEach(t => {
      console.log(`  - ${t.name}: ${t.error}`);
    });
  }
  
  // Return exit code
  process.exit(failed > 0 ? 1 : 0);
}

main().catch(e => {
  console.error('Test runner error:', e);
  process.exit(1);
});
