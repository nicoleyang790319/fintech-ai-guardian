/**
 * Fintech AI 守護者 v3 - 驗證測試腳本
 * 測試後端 API + 前端視覺
 */

import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync, existsSync, mkdirSync } from 'fs';
import { spawn } from 'child_process';
import vm from 'vm';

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
    const module = await import(tempFile + '?t=' + Date.now());
    return module;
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
let workerModule;
let db;
let env;
let testResults = [];

const SAMPLE_RADAR = [2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 4, 1];
const SAMPLE_RADAR_R2 = [3, 4, 4, 2, 3, 4, 4, 2, 3, 4, 4, 2];
const SAMPLE_5D = { tech: 3, problem: 4, integration: 2, data: 5, collab: 3 };
const SAMPLE_5D_R2 = { tech: 4, problem: 5, integration: 3, data: 5, collab: 4 };

async function loginAs(email, pin) {
  const loginReq = createMockRequest('POST', '/api/auth/login', { email, pin });
  const loginRes = await worker.fetch(loginReq, env);
  return extractCookie(loginRes);
}

async function registerUser({ name, email, pin, squad = 'Fintech QA', inviteCode = TEST_INVITE_CODE }) {
  const req = createMockRequest('POST', '/api/auth/register', {
    inviteCode, name, email, squad, pin
  });
  const res = await worker.fetch(req, env);
  const body = await res.json();
  return { res, body, cookie: extractCookie(res) };
}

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

function loadIstqbQuizBank() {
  const sandbox = { console };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  for (const file of ['istqb-data.js', 'istqb-wayground-questions.js', 'istqb-quiz.js']) {
    vm.runInContext(readFileSync(join(projectRoot, file), 'utf-8'), sandbox, { filename: file });
  }
  return sandbox;
}

function assertBilingualQuestion(question) {
  assert(question.id, 'Question is missing id');
  assert(question.prompt_zh && question.prompt_en, `${question.id} is missing bilingual stems`);
  assert(question.explain_zh && question.explain_en, `${question.id} is missing bilingual explanations`);
  assert(Array.isArray(question.options_zh) && Array.isArray(question.options_en), `${question.id} is missing options`);
  assertEqual(question.options_zh.length, question.options_en.length, `${question.id} option language count`);
  assert(question.options_zh.length >= 3, `${question.id} should have at least 3 options`);
  assert(question.options_zh.every(Boolean) && question.options_en.every(Boolean), `${question.id} has empty options`);
  assert(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options_zh.length, `${question.id} has an invalid answer index`);
  assert(question.lo, `${question.id} is missing LO`);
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

  test('ISTQB sprint cards are clickable and every day has readable materials', async () => {
    const appSource = readFileSync(join(projectRoot, 'istqb-app.js'), 'utf-8');
    const htmlSource = readFileSync(join(projectRoot, 'istqb.html'), 'utf-8');
    const dataSource = readFileSync(join(projectRoot, 'istqb-data.js'), 'utf-8');
    const readingsSource = readFileSync(join(projectRoot, 'istqb-sprint-readings.js'), 'utf-8');

    assert(htmlSource.includes('istqb-sprint-readings.js'), 'istqb.html loads sprint readings');
    assert(htmlSource.includes('istqb-sprint-readings-en.js'), 'istqb.html loads English sprint readings');
    assert(appSource.includes('istqb-sprint-card__open'), 'Sprint cards use a dedicated open button');
    assert(!appSource.includes('role="button"'), 'Sprint cards no longer nest controls inside role=button');
    assert(appSource.includes('openSprintDayModal'), 'Sprint day modal opener exists');
    assert(appSource.includes('查看當天教材'), 'Cards show readable call to action');

    const sectionIds = [...dataSource.matchAll(/\{ id: "(\d+\.\d+\.\d+)"/g)].map(match => match[1]);
    assertEqual(sectionIds.length, 37, 'Syllabus still has 37 sections');
    for (const id of sectionIds) {
      assert(readingsSource.includes(`"${id}":`), `Reading exists for section ${id}`);
    }
    for (let day = 1; day <= 8; day++) {
      assert(readingsSource.includes(`${day}: {`), `Day ${day} guide exists`);
    }
    assert(readingsSource.includes('day8-review'), 'Day 8 includes review material');
    assert(readingsSource.includes('學習目標') || readingsSource.includes('objectives:'), 'Readings include learning objectives');
    assert(readingsSource.includes('練習提示') || readingsSource.includes('practice:'), 'Readings include practice prompts');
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

  // ========== Self-assessment tests ==========
  test('New user GET /api/auth/me requires Round 1', async () => {
    env.NOW = '2026-12-21T00:00:00.000Z';
    const { cookie, body } = await registerUser({
      name: 'Assess New',
      email: 'assess-new@example.com',
      pin: '2468'
    });
    assertEqual(body.requiresRound1, true, 'Register requiresRound1');
    assertEqual(body.assessments.requiresRound1, true, 'Register assessments.requiresRound1');
    assertEqual(body.assessments.round1, null, 'No round1 yet');
    assertEqual(body.assessments.round2Window.start, '2027-06-01', 'Window start');
    assertEqual(body.assessments.round2Window.end, '2027-07-31', 'Window end');
    assertEqual(body.assessments.round2Window.timezone, 'Asia/Taipei', 'Window timezone');

    const meReq = createMockRequest('GET', '/api/auth/me', null, cookie);
    const meRes = await worker.fetch(meReq, env);
    const me = await meRes.json();
    assertEqual(me.requiresRound1, true, ' /me requiresRound1');
    assertEqual(me.assessments.round2Status, 'before_window', 'Default clock is before Round 2 window');
    env.NOW = undefined;
  }),

  test('POST /api/assessments without auth returns 401', async () => {
    const req = createMockRequest('POST', '/api/assessments', {
      round: 1,
      radarScores: SAMPLE_RADAR,
      assessment5d: SAMPLE_5D
    });
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 401, 'Status code');
  }),

  test('Submitting Round 1 succeeds and locks with 409 on retry', async () => {
    const cookie = await loginAs('assess-new@example.com', '2468');

    const invalidReq = createMockRequest('POST', '/api/assessments', {
      round: 1,
      radarScores: [1, 2, 3],
      assessment5d: SAMPLE_5D
    }, cookie);
    const invalidRes = await worker.fetch(invalidReq, env);
    assertEqual(invalidRes.status, 400, 'Invalid radar rejected');

    const submitReq = createMockRequest('POST', '/api/assessments', {
      round: 1,
      radarScores: SAMPLE_RADAR,
      assessment5d: SAMPLE_5D
    }, cookie);
    const submitRes = await worker.fetch(submitReq, env);
    assertEqual(submitRes.status, 201, 'Round 1 submit status');
    const submitBody = await submitRes.json();
    assertEqual(submitBody.assessments.requiresRound1, false, 'Round 1 unlocks app');
    assertEqual(submitBody.assessments.round1.radarScores.length, 12, 'Round 1 radar saved');

    const retryReq = createMockRequest('POST', '/api/assessments', {
      round: 1,
      radarScores: SAMPLE_RADAR_R2,
      assessment5d: SAMPLE_5D_R2
    }, cookie);
    const retryRes = await worker.fetch(retryReq, env);
    assertEqual(retryRes.status, 409, 'Round 1 retry conflict');

    const meReq = createMockRequest('GET', '/api/assessments/me', null, cookie);
    const meRes = await worker.fetch(meReq, env);
    const me = await meRes.json();
    assertEqual(me.round1.radarScores[0], 2, 'Locked Round 1 score unchanged');
  }),

  test('PUT /api/progress cannot modify saved self-assessment scores', async () => {
    const cookie = await loginAs('assess-new@example.com', '2468');

    const progressReq = createMockRequest('PUT', '/api/progress', {
      xp: 120,
      level: 1,
      completedUnits: ['U1-1'],
      radarScores: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
      assessment5d: { tech: 1, problem: 1, integration: 1, data: 1, collab: 1 }
    }, cookie);
    const progressRes = await worker.fetch(progressReq, env);
    assertEqual(progressRes.status, 200, 'Progress save status');

    const getReq = createMockRequest('GET', '/api/progress', null, cookie);
    const getRes = await worker.fetch(getReq, env);
    const progress = await getRes.json();
    assertEqual(progress.xp, 120, 'XP still updates');
    assertEqual(progress.radarScores[0], SAMPLE_RADAR[0], 'Radar score preserved');
    assertEqual(progress.assessment5d.tech, SAMPLE_5D.tech, '5d score preserved');
  }),

  test('Submitting Round 2 before 2027-06-01 00:00:00+08:00 returns 403', async () => {
    env.NOW = '2027-05-31T15:59:59.999Z';
    const cookie = await loginAs('assess-new@example.com', '2468');
    const req = createMockRequest('POST', '/api/assessments', {
      round: 2,
      radarScores: SAMPLE_RADAR_R2,
      assessment5d: SAMPLE_5D_R2
    }, cookie);
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 403, 'Before window forbidden');
    const body = await res.json();
    assert(body.error.includes('2027/06/01'), 'Has window start in message');
    env.NOW = undefined;
  }),

  test('Submitting Round 2 within 2027-06-01 ~ 2027-07-31 succeeds once and returns 409 on retry', async () => {
    env.NOW = '2027-05-31T16:00:00.000Z';
    const cookie = await loginAs('assess-new@example.com', '2468');

    const meReq = createMockRequest('GET', '/api/auth/me', null, cookie);
    const meRes = await worker.fetch(meReq, env);
    const me = await meRes.json();
    assertEqual(me.assessments.round2Status, 'open', 'Window open at start instant');

    const submitReq = createMockRequest('POST', '/api/assessments', {
      round: 2,
      radarScores: SAMPLE_RADAR_R2,
      assessment5d: SAMPLE_5D_R2
    }, cookie);
    const submitRes = await worker.fetch(submitReq, env);
    assertEqual(submitRes.status, 201, 'Round 2 submit status');

    const retryReq = createMockRequest('POST', '/api/assessments', {
      round: 2,
      radarScores: SAMPLE_RADAR,
      assessment5d: SAMPLE_5D
    }, cookie);
    const retryRes = await worker.fetch(retryReq, env);
    assertEqual(retryRes.status, 409, 'Round 2 retry conflict');

    env.NOW = '2027-07-31T15:59:59.999Z';
    const meEndReq = createMockRequest('GET', '/api/auth/me', null, cookie);
    const meEndRes = await worker.fetch(meEndReq, env);
    const meEnd = await meEndRes.json();
    assertEqual(meEnd.assessments.round2Status, 'completed', 'Completed after Round 2 submit');
    env.NOW = undefined;
  }),

  test('Submitting Round 2 after 2027-07-31 23:59:59+08:00 returns 403', async () => {
    const { cookie } = await registerUser({
      name: 'Assess Late',
      email: 'assess-late@example.com',
      pin: '1357'
    });

    env.NOW = '2026-12-21T00:00:00.000Z';
    const r1 = createMockRequest('POST', '/api/assessments', {
      round: 1,
      radarScores: SAMPLE_RADAR,
      assessment5d: SAMPLE_5D
    }, cookie);
    const r1Res = await worker.fetch(r1, env);
    assertEqual(r1Res.status, 201, 'Late user Round 1');

    env.NOW = '2027-07-31T16:00:00.000Z';
    const r2 = createMockRequest('POST', '/api/assessments', {
      round: 2,
      radarScores: SAMPLE_RADAR_R2,
      assessment5d: SAMPLE_5D_R2
    }, cookie);
    const r2Res = await worker.fetch(r2, env);
    assertEqual(r2Res.status, 403, 'After window forbidden');
    const body = await r2Res.json();
    assert(body.error.includes('截止') || body.error.includes('2027/07/31'), 'Closed window message');

    const meReq = createMockRequest('GET', '/api/auth/me', null, cookie);
    const meRes = await worker.fetch(meReq, env);
    const me = await meRes.json();
    assertEqual(me.assessments.round2Status, 'after_window', 'After window status');
    env.NOW = undefined;
  }),

  test('Round 2 without Round 1 returns 400', async () => {
    const { cookie } = await registerUser({
      name: 'Assess Skip',
      email: 'assess-skip@example.com',
      pin: '1122'
    });
    env.NOW = '2027-06-15T00:00:00.000Z';
    const req = createMockRequest('POST', '/api/assessments', {
      round: 2,
      radarScores: SAMPLE_RADAR_R2,
      assessment5d: SAMPLE_5D_R2
    }, cookie);
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 400, 'Round 2 requires Round 1');
    env.NOW = undefined;
  }),

  test('Manager overview and CSV include Round 1 & Round 2 assessment status and scores', async () => {
    const adminCookie = await loginAs('admin@example.com', '5678');

    const overviewReq = createMockRequest('GET', '/api/admin/overview', null, adminCookie);
    const overviewRes = await worker.fetch(overviewReq, env);
    assertEqual(overviewRes.status, 200, 'Overview status');
    const overview = await overviewRes.json();
    assert(overview.kpis.round1Completed >= 1, 'KPI has Round 1 completions');
    assert(typeof overview.kpis.round1CompletionRate === 'number', 'KPI Round 1 rate');
    assert(overview.kpis.round2Completed >= 1, 'KPI has Round 2 completions');

    const assessed = overview.members.find(m => m.email === 'assess-new@example.com');
    assert(assessed, 'Assessed member present');
    assert(assessed.assessments.round1, 'Member Round 1 present');
    assert(assessed.assessments.round2, 'Member Round 2 present');
    assertEqual(assessed.assessments.round1.radarScores.length, 12, 'Member Round 1 radar');
    assertEqual(assessed.assessments.round1.assessment5d.tech, SAMPLE_5D.tech, 'Member Round 1 5d');
    assert(typeof assessed.assessments.round1.radarAvg === 'number', 'Round 1 radar avg');
    assert(typeof assessed.assessments.round2.dim5Avg === 'number', 'Round 2 5d avg');

    const pending = overview.members.find(m => m.email === 'assess-skip@example.com');
    assert(pending, 'Pending member present');
    assertEqual(pending.assessments.round1, null, 'Pending Round 1 empty');

    const csvReq = createMockRequest('GET', '/api/admin/export.csv', null, adminCookie);
    const csvRes = await worker.fetch(csvReq, env);
    const csv = await csvRes.text();
    assert(csv.includes('第1次自評狀態'), 'CSV has Round 1 status header');
    assert(csv.includes('第2次自評狀態'), 'CSV has Round 2 status header');
    assert(csv.includes('assess-new@example.com'), 'CSV has assessed member');
    assert(csv.includes('已完成'), 'CSV has completed status');
  }),

  test('Round 2 window helpers honor Asia/Taipei boundaries', async () => {
    assertEqual(workerModule.computeRound2Status(Date.parse('2027-05-31T15:59:59.999Z'), false), 'before_window', 'Before start');
    assertEqual(workerModule.computeRound2Status(Date.parse('2027-05-31T16:00:00.000Z'), false), 'open', 'At start');
    assertEqual(workerModule.computeRound2Status(Date.parse('2027-07-31T15:59:59.999Z'), false), 'open', 'At end');
    assertEqual(workerModule.computeRound2Status(Date.parse('2027-07-31T16:00:00.000Z'), false), 'after_window', 'After end');
    assertEqual(workerModule.isRound2WindowOpen(Date.parse('2027-06-01T00:00:00+08:00')), true, 'Taipei start open');
  }),

  test('app.js requires explicit assessment submit and does not prefill Nicole scores', async () => {
    const source = readFileSync(join(projectRoot, 'app.js'), 'utf-8');
    assert(source.includes('送出第 ${round} 次自評（送出後不可修改）') || source.includes('送出後不可修改'), 'Has immutable submit button');
    assert(source.includes('confirmSubmitAssessment'), 'Has confirmation flow');
    assert(!source.includes('預載 Nicole'), 'Does not prefill Nicole scores');
    const setAbility = source.match(/function setAbilityScore\([\s\S]*?\n  \}/);
    assert(setAbility, 'setAbilityScore found');
    assert(!setAbility[0].includes('saveData()'), 'Ability changes are not auto-saved');
  }),

  test('English sprint readings exist for every section, day guide, and Day 8 review', async () => {
    const readingsSource = readFileSync(join(projectRoot, 'istqb-sprint-readings.js'), 'utf-8');
    const enSource = readFileSync(join(projectRoot, 'istqb-sprint-readings-en.js'), 'utf-8');
    const dataSource = readFileSync(join(projectRoot, 'istqb-data.js'), 'utf-8');
    const appSource = readFileSync(join(projectRoot, 'istqb-app.js'), 'utf-8');
    const sectionIds = [...dataSource.matchAll(/\{ id: "(\d+\.\d+\.\d+)"/g)].map(match => match[1]);
    for (const id of sectionIds) {
      assert(enSource.includes(`"${id}":`), `English reading exists for ${id}`);
    }
    for (let day = 1; day <= 8; day++) {
      assert(enSource.includes(`${day}: {`), `English day ${day} guide exists`);
    }
    assert(enSource.includes('day8-review'), 'English Day 8 review exists');
    assert(enSource.includes('Learning objectives') || enSource.includes('objectives:'), 'English readings include objectives');
    assert(appSource.includes('renderStructuredReading(reading)'), 'Structured reading is rendered without hiding English mode');
    assert(!appSource.includes("state.langMode !== 'en' ? renderStructuredReading(reading)"), 'English mode no longer skips structured reading');
    assert(readingsSource.includes('day8-review'), 'Chinese Day 8 review still exists');
  }),

  test('Day 8 progress includes the review guide and mark-as-read support', async () => {
    const appSource = readFileSync(join(projectRoot, 'istqb-app.js'), 'utf-8');
    assert(appSource.includes('getExtrasForSprintDay'), 'Day progress counts extras');
    assert(appSource.includes('data-extra'), 'Review guide can be marked read');
    assert(appSource.includes('renderMarkReadControls'), 'Shared mark-as-read controls exist');
  }),

  test('Sprint modal focus trap helpers are present', async () => {
    const appSource = readFileSync(join(projectRoot, 'istqb-app.js'), 'utf-8');
    assert(appSource.includes('trapModalFocus'), 'Focus trap exists');
    assert(appSource.includes('restoreModalFocus'), 'Focus restore exists');
    assert(appSource.includes('pendingFocusSelector'), 'Re-render focus restore exists');
  }),

  test('Typo 闘關 is fully replaced with 闖關', async () => {
    const files = ['app.js', 'index.html', 'istqb.html', 'istqb-app.js', 'README.md'];
    for (const file of files) {
      const source = readFileSync(join(projectRoot, file), 'utf-8');
      assert(!source.includes('闘關'), `${file} still contains 闘關`);
    }
    const appSource = readFileSync(join(projectRoot, 'app.js'), 'utf-8');
    assert(appSource.includes('闖關'), 'Correct 闖關 spelling is present');
  }),

  test('HTML assets use absolute paths and viewport allows zoom', async () => {
    const indexHtml = readFileSync(join(projectRoot, 'index.html'), 'utf-8');
    const istqbHtml = readFileSync(join(projectRoot, 'istqb.html'), 'utf-8');
    const notFoundHtml = readFileSync(join(projectRoot, '404.html'), 'utf-8');
    assert(!indexHtml.includes('user-scalable=no'), 'Homepage allows zoom');
    assert(!indexHtml.includes('maximum-scale=1.0'), 'Homepage has no max-scale lock');
    assert(indexHtml.includes('href="/style.css"'), 'Homepage CSS is absolute');
    assert(indexHtml.includes('src="/app.js"'), 'Homepage JS is absolute');
    assert(istqbHtml.includes('href="/istqb-style.css"'), 'ISTQB CSS is absolute');
    assert(istqbHtml.includes('src="/istqb-data.js"'), 'ISTQB data JS is absolute');
    assert(istqbHtml.includes('src="/istqb-wayground-questions.js"'), 'Wayground question JS is absolute');
    assert(istqbHtml.includes('src="/istqb-quiz.js"'), 'ISTQB quiz helper JS is absolute');
    assert(istqbHtml.includes('src="/istqb-app.js"'), 'ISTQB JS is absolute');
    assert(notFoundHtml.includes('返回首頁'), '404 page has home link');
    assert(notFoundHtml.includes('href="/"'), '404 home link is absolute');
  }),

  test('Login and register fields are wrapped in forms', async () => {
    const appSource = readFileSync(join(projectRoot, 'app.js'), 'utf-8');
    const istqbSource = readFileSync(join(projectRoot, 'istqb-app.js'), 'utf-8');
    assert(appSource.includes('<form id="auth-login"'), 'Main login form exists');
    assert(appSource.includes('<form id="auth-register"'), 'Main register form exists');
    assert(istqbSource.includes('<form id="istqb-auth-login"'), 'ISTQB login form exists');
    assert(istqbSource.includes('<form id="istqb-auth-register"'), 'ISTQB register form exists');
  }),

  test('Unknown paths return HTTP 404 with the friendly 404 page', async () => {
    const paths = ['/this-page-does-not-exist/', '/foo/bar/', '/istqb/anything'];
    for (const path of paths) {
      const req = new Request(`http://localhost${path}`);
      const res = await worker.fetch(req, env);
      assertEqual(res.status, 404, `${path} status`);
      const html = await res.text();
      assert(html.includes('找不到這個頁面'), `${path} shows 404 page`);
      assert(html.includes('返回首頁'), `${path} has home link`);
    }
  }),

  test('GET /robots.txt returns text/plain', async () => {
    const req = new Request('http://localhost/robots.txt');
    const res = await worker.fetch(req, env);
    assertEqual(res.status, 200, 'robots status');
    const contentType = res.headers.get('Content-Type') || '';
    assert(contentType.includes('text/plain'), 'robots content type');
    const body = await res.text();
    assert(body.includes('User-agent:'), 'robots body');
    assert(!body.includes('<html'), 'robots is not HTML');
  }),

  test('Public access to README.md and other repo docs returns 404', async () => {
    for (const path of ['/README.md', '/schema.sql', '/package.json']) {
      const req = new Request(`http://localhost${path}`);
      const res = await worker.fetch(req, env);
      assertEqual(res.status, 404, `${path} blocked`);
    }
  }),

  test('Cloudflare Pages .html 308s do not loop and HTML routes return 200', async () => {
    const { createCloudflarePagesAssetsBinding } = await import('./server.mjs');
    const pagesEnv = {
      ...env,
      ASSETS: createCloudflarePagesAssetsBinding()
    };

    async function fetchFollowingWorkerRedirects(path) {
      const seen = [];
      let current = path;
      for (let hop = 0; hop < 5; hop++) {
        if (seen.includes(current)) {
          throw new Error(`redirect loop for ${path}: ${seen.join(' -> ')} -> ${current}`);
        }
        seen.push(current);
        const res = await worker.fetch(new Request(`http://localhost${current}`), pagesEnv);
        if (res.status >= 300 && res.status < 400) {
          const location = res.headers.get('Location');
          assert(location, `${path} redirect missing Location`);
          current = new URL(location, 'http://localhost').pathname;
          continue;
        }
        return { res, hops: seen };
      }
      throw new Error(`${path} exceeded redirect limit: ${seen.join(' -> ')}`);
    }

    for (const path of ['/', '/index.html', '/istqb', '/istqb/', '/istqb.html']) {
      const first = await worker.fetch(new Request(`http://localhost${path}`), pagesEnv);
      assertEqual(first.status, 200, `${path} first response status`);
      const firstType = first.headers.get('Content-Type') || '';
      assert(firstType.includes('text/html'), `${path} first response is HTML`);
      const firstHtml = await first.text();
      assert(firstHtml.includes('<html'), `${path} first response has HTML body`);

      const { res } = await fetchFollowingWorkerRedirects(path);
      assertEqual(res.status, 200, `${path} final status`);
      const html = await res.text();
      if (path === '/' || path === '/index.html') {
        assert(html.includes('Fintech AI 守護者'), `${path} serves homepage`);
      } else {
        assert(html.includes('ISTQB') || html.includes('istqb'), `${path} serves ISTQB page`);
      }
    }

    for (const path of ['/this-page-does-not-exist/', '/foo/bar/', '/istqb/anything', '/README.md']) {
      const res = await worker.fetch(new Request(`http://localhost${path}`), pagesEnv);
      assertEqual(res.status, 404, `${path} still 404 under Pages pretty URLs`);
      const html = await res.text();
      assert(html.includes('找不到這個頁面'), `${path} still serves friendly 404.html`);
      assert(html.includes('返回首頁'), `${path} 404 page has home link`);
    }

    const robotsRes = await worker.fetch(new Request('http://localhost/robots.txt'), pagesEnv);
    assertEqual(robotsRes.status, 200, 'robots status under Pages pretty URLs');
    const robotsType = robotsRes.headers.get('Content-Type') || '';
    assert(robotsType.includes('text/plain'), 'robots content type under Pages pretty URLs');

    const unauth = await worker.fetch(new Request('http://localhost/api/progress'), pagesEnv);
    assertEqual(unauth.status, 401, 'unauthenticated API still 401');
  }),

  test('ISTQB quiz bank keeps 28 original questions and imports 254 Wayground items', async () => {
    const bank = loadIstqbQuizBank();
    const original = bank.ISTQB_DATA.QUESTIONS;
    const wayground = bank.ISTQB_WAYGROUND_QUESTIONS;
    const all = bank.ISTQB_QUIZ.getAllQuestions();

    assertEqual(original.length, 28, 'Original question count');
    assertEqual(wayground.length, 254, 'Wayground import count');
    assertEqual(all.length, 282, 'Combined quiz practice count');
    assertEqual(original.map(q => q.id).join(','), Array.from({ length: 28 }, (_, i) => `Q${String(i + 1).padStart(2, '0')}`).join(','), 'Original IDs stay Q01-Q28');

    const chapterCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    wayground.forEach(q => { chapterCounts[q.chapter] += 1; });
    assertEqual(chapterCounts[1], 43, 'Wayground CH1 count');
    assertEqual(chapterCounts[2], 84, 'Wayground CH2 count');
    assertEqual(chapterCounts[3], 54, 'Wayground CH3 count');
    assertEqual(chapterCounts[4], 42, 'Wayground CH4 count');
    assertEqual(chapterCounts[5], 31, 'Wayground CH5 count');

    const ids = new Set(all.map(q => q.id));
    assertEqual(ids.size, 282, 'Question IDs are unique');
    assert(!ids.has('WG-CH2-38'), 'WG-CH2-38 is excluded');
    assert(!ids.has('WG-CH4-40'), 'WG-CH4-40 is excluded');
    assert(!ids.has('WG-CH4-EXTRA-1'), 'WG-CH4-EXTRA-1 is not imported');
    assert(!ids.has('WG-CH4-EXTRA-2'), 'WG-CH4-EXTRA-2 is not imported');

    const ch403 = wayground.find(q => q.id === 'WG-CH4-03');
    assert(ch403, 'WG-CH4-03 is imported');
    assert(ch403.prompt_en.startsWith('In the architecture'), 'WG-CH4-03 English stem typo is fixed');
    assert(!ch403.prompt_en.startsWith('n the architecture'), 'WG-CH4-03 no longer starts with the typo');

    original.forEach(assertBilingualQuestion);
    wayground.forEach(assertBilingualQuestion);
    all.forEach(assertBilingualQuestion);
  }),

  test('ISTQB quiz filters by chapter and K-level and can draw random or sequential sets', async () => {
    const { ISTQB_QUIZ } = loadIstqbQuizBank();
    const all = ISTQB_QUIZ.getAllQuestions();
    assertEqual(ISTQB_QUIZ.filterQuestions({ chapter: 'all', kLevel: 'all' }).length, 282, 'Unfiltered bank size');
    assertEqual(ISTQB_QUIZ.filterQuestions({ chapter: 1 }).length, 49, 'CH1 combined count');
    assertEqual(ISTQB_QUIZ.filterQuestions({ chapter: 'ch2' }).length, 90, 'CH2 combined count');
    assertEqual(ISTQB_QUIZ.filterQuestions({ chapter: 3 }).length, 60, 'CH3 combined count');
    assertEqual(ISTQB_QUIZ.filterQuestions({ chapter: 4 }).length, 47, 'CH4 combined count');
    assertEqual(ISTQB_QUIZ.filterQuestions({ chapter: 5 }).length, 36, 'CH5 combined count');

    const k1 = ISTQB_QUIZ.filterQuestions({ kLevel: 'K1' });
    const k2 = ISTQB_QUIZ.filterQuestions({ kLevel: 'K2' });
    const k3 = ISTQB_QUIZ.filterQuestions({ kLevel: 'K3' });
    assert(k1.length > 0 && k2.length > 0 && k3.length > 0, 'Each K-level has questions');
    assertEqual(k1.length + k2.length + k3.length, 282, 'K-level filters cover the full bank');
    assert(k1.every(q => ISTQB_QUIZ.getKLevel(q) === 'K1'), 'K1 filter is exact');

    const ch2k3 = ISTQB_QUIZ.filterQuestions({ chapter: 2, kLevel: 'K3' });
    assert(ch2k3.length > 0, 'Combined chapter + K-level filter returns questions');
    assert(ch2k3.every(q => q.chapter === 2 && ISTQB_QUIZ.getKLevel(q) === 'K3'), 'Combined filter is exact');

    const random10 = ISTQB_QUIZ.buildSession({ mode: 'random10', randomFn: () => 0.42 });
    const random20 = ISTQB_QUIZ.buildSession({ mode: 'random20', randomFn: () => 0.17 });
    const random40 = ISTQB_QUIZ.buildSession({ mode: 'random40', randomFn: () => 0.91 });
    assertEqual(random10.questions.length, 10, 'Random 10 draws 10 questions');
    assertEqual(random20.questions.length, 20, 'Random 20 draws 20 questions');
    assertEqual(random40.questions.length, 40, 'Random 40 draws 40 questions');
    assertEqual(new Set(random10.questions.map(q => q.id)).size, 10, 'Random 10 has unique questions');

    const sequential = ISTQB_QUIZ.buildSession({ chapter: 5, mode: 'sequential' });
    const sequentialIds = sequential.questions.map(q => q.id);
    const expectedSequential = all.filter(q => q.chapter === 5).map(q => q.id);
    assertEqual(sequentialIds.join(','), expectedSequential.join(','), 'Sequential mode keeps bank order');

    const shuffled = ISTQB_QUIZ.buildSession({ chapter: 1, mode: 'shuffle', randomFn: () => 0.33 });
    assertEqual(shuffled.questions.length, 49, 'Shuffled session includes every matching question');
    assertEqual(new Set(shuffled.questions.map(q => q.id)).size, 49, 'Shuffled session has unique questions');
  }),

  test('ISTQB quiz UI hides answers before submit and shows LO, K-level, and notes after', async () => {
    const appSource = readFileSync(join(projectRoot, 'istqb-app.js'), 'utf-8');
    const quizSource = readFileSync(join(projectRoot, 'istqb-quiz.js'), 'utf-8');
    assert(appSource.includes('QUIZ.isAnswerVisible(quizState)'), 'Question render checks answer visibility');
    assert(appSource.includes("${revealed ? renderQuizExplanation(q) : ''}"), 'Explanation markup is omitted before submit');
    assert(appSource.includes('data-quiz-chapter'), 'Chapter filters exist');
    assert(appSource.includes('data-quiz-klevel'), 'K-level filters exist');
    assert(appSource.includes('data-quiz-mode="random10"'), 'Random 10 mode exists');
    assert(appSource.includes('data-quiz-mode="sequential"'), 'Sequential mode exists');
    assert(quizSource.includes('isAnswerVisible'), 'Quiz helper exposes answer visibility');

    const { startWorkerServer } = await import('./server.mjs');
    const { chromium } = await import('playwright');
    const server = await startWorkerServer(8771);
    const browser = await chromium.launch({ headless: true });
    try {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      await page.route('**/api/auth/me', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            user: { name: 'Quiz Tester', email: 'quiz@example.com', squad: 'Fintech QA' },
            requiresRound1: false,
            assessments: { requiresRound1: false },
            squadOptions: ['Fintech QA']
          })
        });
      });
      await page.goto('http://127.0.0.1:8771/istqb', { waitUntil: 'networkidle' });
      await page.click('.istqb-tab[data-tab="quiz"]');
      await page.waitForSelector('.istqb-quiz-setup');
      const setupText = await page.locator('.istqb-quiz-setup').innerText();
      assert(setupText.includes('282'), 'Quiz setup shows 282 questions');
      assert(await page.$('[data-quiz-chapter="1"]'), 'CH1 filter is present');
      assert(await page.$('[data-quiz-klevel="K2"]'), 'K2 filter is present');

      await page.click('[data-quiz-mode="random10"]');
      await page.click('#start-quiz');
      await page.waitForSelector('.istqb-quiz-question');
      assertEqual(await page.locator('.istqb-quiz-explain.visible').count(), 0, 'Explanation stays hidden before submit');
      assertEqual(await page.locator('.istqb-quiz-choice.correct').count(), 0, 'Correct answer stays hidden before submit');
      const beforeText = await page.locator('.istqb-quiz-question').innerText();
      assert(!beforeText.includes('解析') && !beforeText.includes('Explanation'), 'Explanation copy is hidden before submit');

      await page.click('.istqb-quiz-choice[data-option="0"]');
      await page.click('#submit-answer');
      await page.waitForSelector('.istqb-quiz-explain.visible');
      const afterText = await page.locator('.istqb-quiz-explain').innerText();
      assert(afterText.includes('LO') || afterText.includes('學習目標') || afterText.includes('Learning objective'), 'Post-answer panel shows LO');
      assert(afterText.includes('K1') || afterText.includes('K2') || afterText.includes('K3') || afterText.includes('K 級別') || afterText.includes('K-level'), 'Post-answer panel shows K-level');
      assert((await page.locator('.istqb-quiz-choice.correct').count()) === 1, 'Correct answer is revealed after submit');
    } finally {
      await browser.close();
      await server.close();
    }
  }),
];

// ========== Main ==========
async function main() {
  console.log('========== Fintech AI 守護者 v3 驗證測試 ==========');
  
  // Setup
  console.log('\n📦 Setting up test environment...');
  
  db = new MockD1Database();
  const { createTestEnv } = await import('./server.mjs');
  const staticEnv = await createTestEnv();
  env = {
    DB: db,
    INVITE_CODE: TEST_INVITE_CODE,
    ADMIN_CODE: TEST_ADMIN_CODE,
    SESSION_SECRET: TEST_SESSION_SECRET,
    ASSETS: staticEnv.ASSETS
  };
  
  try {
    workerModule = await importWorker();
    worker = workerModule.default;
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
