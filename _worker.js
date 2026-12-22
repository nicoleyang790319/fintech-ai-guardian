/**
 * Fintech AI 守護者 v3 - Cloudflare Worker Backend
 * Team Learning & Manager Tracking Edition
 * 
 * Zero-dependency ES Module using only Web APIs + D1 binding
 * CC-BY ADI、AIF
 */

const PBKDF2_ITERATIONS = 100000;
const SESSION_MAX_AGE = 2592000; // 30 days in seconds
const RATE_LIMIT_WINDOW = 900000; // 15 minutes in ms
const RATE_LIMIT_MAX_ATTEMPTS = 10;

const DEFAULT_SQUADS = ['Fintech QA', 'Core QA', 'Growth QA', 'Platform QA'];

const DIMENSION_KEYS = ['tech', 'problem', 'integration', 'data', 'collab'];

// Round 2 window: 2027/06/01 00:00:00 ~ 2027/07/31 23:59:59 Asia/Taipei (UTC+8)
const ROUND2_WINDOW = {
  start: '2027-06-01',
  end: '2027-07-31',
  timezone: 'Asia/Taipei',
  startUtc: '2027-05-31T16:00:00.000Z',
  endUtc: '2027-07-31T15:59:59.999Z'
};

const ROUND2_START_MS = Date.parse(ROUND2_WINDOW.startUtc);
const ROUND2_END_MS = Date.parse(ROUND2_WINDOW.endUtc);

// Injectable clock for tests: env.NOW may be an ISO string or epoch ms
function getNowMs(env) {
  if (env && env.NOW !== undefined && env.NOW !== null && env.NOW !== '') {
    if (typeof env.NOW === 'number' && Number.isFinite(env.NOW)) return env.NOW;
    const parsed = Date.parse(String(env.NOW));
    if (!Number.isNaN(parsed)) return parsed;
  }
  return Date.now();
}

function getNowIso(env) {
  return new Date(getNowMs(env)).toISOString();
}

function isRound2WindowOpen(nowMs) {
  return nowMs >= ROUND2_START_MS && nowMs <= ROUND2_END_MS;
}

function computeRound2Status(nowMs, hasRound2) {
  if (hasRound2) return 'completed';
  if (nowMs < ROUND2_START_MS) return 'before_window';
  if (nowMs > ROUND2_END_MS) return 'after_window';
  return 'open';
}

function averageScore(values) {
  if (!values || values.length === 0) return null;
  const sum = values.reduce((acc, v) => acc + Number(v || 0), 0);
  return Math.round((sum / values.length) * 10) / 10;
}

function parseJsonSafe(value, fallback) {
  try {
    return JSON.parse(value || '');
  } catch {
    return fallback;
  }
}

function parseAssessmentRecord(row) {
  if (!row) return null;
  return {
    radarScores: parseJsonSafe(row.radar_scores_json, []),
    assessment5d: parseJsonSafe(row.assessment_5d_json, {}),
    submittedAt: row.submitted_at
  };
}

function toAdminAssessment(record) {
  if (!record) return null;
  const dimValues = DIMENSION_KEYS.map(k => record.assessment5d?.[k] || 0);
  return {
    submittedAt: record.submittedAt,
    radarScores: record.radarScores,
    assessment5d: record.assessment5d,
    radarAvg: averageScore(record.radarScores),
    dim5Avg: averageScore(dimValues)
  };
}

function validateRadarScores(radarScores) {
  if (!Array.isArray(radarScores) || radarScores.length !== 12) {
    return '12 項能力自評必須完整填寫 12 題';
  }
  for (const score of radarScores) {
    if (!Number.isInteger(score) || score < 1 || score > 4) {
      return '12 項能力自評分數必須為 1 至 4 的整數';
    }
  }
  return null;
}

function validateAssessment5d(assessment5d) {
  if (!assessment5d || typeof assessment5d !== 'object' || Array.isArray(assessment5d)) {
    return '5 大面向自評必須完整填寫';
  }
  for (const key of DIMENSION_KEYS) {
    const score = assessment5d[key];
    if (!Number.isInteger(score) || score < 1 || score > 5) {
      return '5 大面向自評分數必須為 1 至 5 的整數';
    }
  }
  return null;
}

async function loadUserAssessments(db, userId) {
  const roundMap = { 1: null, 2: null };
  try {
    const rows = await db.prepare(`
      SELECT round, radar_scores_json, assessment_5d_json, submitted_at
      FROM self_assessments
      WHERE user_id = ?
    `).bind(userId).all();
    for (const row of (rows.results || [])) {
      if (row.round === 1 || row.round === 2) {
        roundMap[row.round] = parseAssessmentRecord(row);
      }
    }
  } catch {
    // Table may not exist yet on older databases
  }
  return roundMap;
}

async function buildAssessmentSummary(db, userId, env) {
  const rounds = await loadUserAssessments(db, userId);
  const nowMs = getNowMs(env);
  return {
    round1: rounds[1],
    round2: rounds[2],
    requiresRound1: !rounds[1],
    round2Window: {
      start: ROUND2_WINDOW.start,
      end: ROUND2_WINDOW.end,
      timezone: ROUND2_WINDOW.timezone
    },
    round2Status: computeRound2Status(nowMs, !!rounds[2])
  };
}

function serializeProgress(progress) {
  if (!progress) {
    return { xp: 0, level: 1, completedUnits: [], badges: [], radarScores: [], assessment5d: {} };
  }
  return {
    xp: progress.xp || 0,
    level: progress.level || 1,
    completedUnits: parseJsonSafe(progress.completed_units_json, []),
    stageScores: parseJsonSafe(progress.stage_scores_json, {}),
    badges: parseJsonSafe(progress.badges_json, []),
    radarScores: parseJsonSafe(progress.radar_scores_json, []),
    assessment5d: parseJsonSafe(progress.assessment_5d_json, {}),
    fullState: parseJsonSafe(progress.full_state_json, {})
  };
}

async function requireSession(request, env) {
  const sessionSecret = env.SESSION_SECRET;
  if (!sessionSecret) return { error: jsonResponse({ error: '未登入' }, 401) };
  const cookieHeader = request.headers.get('Cookie');
  const session = await parseSessionCookie(cookieHeader, sessionSecret);
  if (!session) return { error: jsonResponse({ error: '未登入' }, 401) };
  return { session };
}

// Helper: Generate UUID v4
function generateUUID() {
  return crypto.randomUUID();
}

// Helper: Generate random hex string
async function generateRandomHex(bytes = 16) {
  const buffer = new Uint8Array(bytes);
  crypto.getRandomValues(buffer);
  return Array.from(buffer).map(b => b.toString(16).padStart(2, '0')).join('');
}

// Helper: Hash PIN with PBKDF2-SHA256
async function hashPIN(pin, salt) {
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(pin),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: encoder.encode(salt),
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256'
    },
    keyMaterial,
    256
  );
  return Array.from(new Uint8Array(bits)).map(b => b.toString(16).padStart(2, '0')).join('');
}

// Helper: Constant-time string comparison
function constantTimeCompare(a, b) {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

// Helper: Create HMAC-SHA256 signature
async function createHMAC(data, secret) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(data));
  return Array.from(new Uint8Array(signature)).map(b => b.toString(16).padStart(2, '0')).join('');
}

// Helper: Verify HMAC-SHA256 signature
async function verifyHMAC(data, signature, secret) {
  const expected = await createHMAC(data, secret);
  return constantTimeCompare(expected, signature);
}

// Helper: Create session cookie
async function createSessionCookie(payload, secret, url) {
  const data = JSON.stringify(payload);
  const signature = await createHMAC(data, secret);
  const token = btoa(data) + '.' + signature;
  
  const isLocalhost = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  const secure = isLocalhost ? '' : 'Secure; ';
  
  return `session=${token}; HttpOnly; ${secure}SameSite=Lax; Path=/; Max-Age=${SESSION_MAX_AGE}`;
}

// Helper: Parse and verify session cookie
async function parseSessionCookie(cookieHeader, secret) {
  if (!cookieHeader) return null;
  
  const cookies = cookieHeader.split(';').reduce((acc, c) => {
    const [key, ...vals] = c.trim().split('=');
    acc[key] = vals.join('=');
    return acc;
  }, {});
  
  const token = cookies.session;
  if (!token) return null;
  
  const [dataB64, signature] = token.split('.');
  if (!dataB64 || !signature) return null;
  
  try {
    const data = atob(dataB64);
    const isValid = await verifyHMAC(data, signature, secret);
    if (!isValid) return null;
    
    const payload = JSON.parse(data);
    if (payload.exp && Date.now() > payload.exp) return null;
    
    return payload;
  } catch {
    return null;
  }
}

// Helper: JSON response
function jsonResponse(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...headers
    }
  });
}

// Helper: Check rate limit
async function checkRateLimit(db, key) {
  const now = Date.now();
  
  try {
    const row = await db.prepare('SELECT attempts, reset_at FROM auth_rate_limits WHERE key = ?').bind(key).first();
    
    if (!row || row.reset_at < now) {
      await db.prepare('INSERT OR REPLACE INTO auth_rate_limits (key, attempts, reset_at) VALUES (?, 1, ?)')
        .bind(key, now + RATE_LIMIT_WINDOW).run();
      return { allowed: true, remaining: RATE_LIMIT_MAX_ATTEMPTS - 1 };
    }
    
    if (row.attempts >= RATE_LIMIT_MAX_ATTEMPTS) {
      return { allowed: false, remaining: 0, retryAfter: Math.ceil((row.reset_at - now) / 1000) };
    }
    
    await db.prepare('UPDATE auth_rate_limits SET attempts = attempts + 1 WHERE key = ?').bind(key).run();
    return { allowed: true, remaining: RATE_LIMIT_MAX_ATTEMPTS - row.attempts - 1 };
  } catch {
    return { allowed: true, remaining: RATE_LIMIT_MAX_ATTEMPTS };
  }
}

// Helper: Get active invite code
async function getActiveInviteCode(db, env) {
  try {
    const setting = await db.prepare('SELECT value FROM app_settings WHERE key = ?').bind('invite_code').first();
    if (setting && setting.value) return setting.value;
  } catch {}
  return env.INVITE_CODE || '';
}

// Helper: Get squad options
async function getSquadOptions(db) {
  try {
    const setting = await db.prepare('SELECT value FROM app_settings WHERE key = ?').bind('squads').first();
    if (setting && setting.value) {
      return JSON.parse(setting.value);
    }
  } catch {}
  return DEFAULT_SQUADS;
}

// Handler: POST /api/auth/register
async function handleRegister(request, env) {
  const db = env.DB;
  if (!db) return jsonResponse({ error: '資料庫未設定' }, 500);
  
  const sessionSecret = env.SESSION_SECRET;
  if (!sessionSecret) return jsonResponse({ error: '伺服器設定錯誤' }, 500);
  
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: '無效的請求格式' }, 400);
  }
  
  const { inviteCode, name, email, squad, pin } = body;
  
  // Validate inputs
  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return jsonResponse({ error: '請輸入姓名' }, 400);
  }
  
  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ error: '請輸入有效的 Email' }, 400);
  }
  
  if (!squad || typeof squad !== 'string' || squad.trim().length === 0) {
    return jsonResponse({ error: '請選擇所屬小組' }, 400);
  }
  
  if (!pin || typeof pin !== 'string' || !/^\d{4,8}$/.test(pin)) {
    return jsonResponse({ error: 'PIN 碼必須為 4-8 位數字' }, 400);
  }
  
  // Check invite code
  const adminCode = env.ADMIN_CODE || '';
  const activeInviteCode = await getActiveInviteCode(db, env);
  
  let role = 'member';
  if (adminCode && inviteCode === adminCode) {
    role = 'admin';
  } else if (activeInviteCode && inviteCode === activeInviteCode) {
    role = 'member';
  } else {
    return jsonResponse({ error: '邀請碼不正確' }, 403);
  }
  
  const normalizedEmail = email.toLowerCase().trim();
  
  // Check if email exists
  const existing = await db.prepare('SELECT id FROM users WHERE email = ?').bind(normalizedEmail).first();
  if (existing) {
    return jsonResponse({ error: '此 Email 已註冊' }, 409);
  }
  
  // Hash PIN
  const salt = await generateRandomHex(16);
  const pinHash = await hashPIN(pin, salt);
  
  // Create user
  const userId = generateUUID();
  const now = new Date().toISOString();
  
  await db.prepare(`
    INSERT INTO users (id, email, name, squad, role, pin_hash, pin_salt, created_at, last_active_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(userId, normalizedEmail, name.trim(), squad.trim(), role, pinHash, salt, now, now).run();
  
  // Create empty progress
  await db.prepare(`
    INSERT INTO user_progress (user_id, updated_at)
    VALUES (?, ?)
  `).bind(userId, now).run();
  
  // Create session
  const sessionPayload = {
    uid: userId,
    role: role,
    exp: Date.now() + (SESSION_MAX_AGE * 1000)
  };
  
  const url = new URL(request.url);
  const cookie = await createSessionCookie(sessionPayload, sessionSecret, url);
  
  const squadOptions = await getSquadOptions(db);
  const assessments = await buildAssessmentSummary(db, userId, env);
  
  return jsonResponse({
    success: true,
    user: { id: userId, email: normalizedEmail, name: name.trim(), squad: squad.trim(), role },
    progress: { xp: 0, level: 1, completedUnits: [], badges: [], radarScores: [], assessment5d: {} },
    assessments,
    requiresRound1: assessments.requiresRound1,
    squadOptions
  }, 201, { 'Set-Cookie': cookie });
}

// Handler: POST /api/auth/login
async function handleLogin(request, env) {
  const db = env.DB;
  if (!db) return jsonResponse({ error: '資料庫未設定' }, 500);
  
  const sessionSecret = env.SESSION_SECRET;
  if (!sessionSecret) return jsonResponse({ error: '伺服器設定錯誤' }, 500);
  
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: '無效的請求格式' }, 400);
  }
  
  const { email, pin } = body;
  
  if (!email || !pin) {
    return jsonResponse({ error: '請輸入 Email 和 PIN 碼' }, 400);
  }
  
  const normalizedEmail = email.toLowerCase().trim();
  
  // Rate limiting
  const rateKey = `login:${normalizedEmail}`;
  const rateCheck = await checkRateLimit(db, rateKey);
  if (!rateCheck.allowed) {
    return jsonResponse({ 
      error: `嘗試次數過多，請 ${rateCheck.retryAfter} 秒後再試` 
    }, 429);
  }
  
  // Find user
  const user = await db.prepare(`
    SELECT id, email, name, squad, role, pin_hash, pin_salt 
    FROM users WHERE email = ?
  `).bind(normalizedEmail).first();
  
  if (!user) {
    return jsonResponse({ error: 'Email 或 PIN 碼錯誤' }, 401);
  }
  
  // Verify PIN
  const pinHash = await hashPIN(pin, user.pin_salt);
  if (!constantTimeCompare(pinHash, user.pin_hash)) {
    return jsonResponse({ error: 'Email 或 PIN 碼錯誤' }, 401);
  }
  
  // Update last active
  const now = new Date().toISOString();
  await db.prepare('UPDATE users SET last_active_at = ? WHERE id = ?').bind(now, user.id).run();
  
  // Get progress
  const progress = await db.prepare('SELECT * FROM user_progress WHERE user_id = ?').bind(user.id).first();
  
  // Create session
  const sessionPayload = {
    uid: user.id,
    role: user.role,
    exp: Date.now() + (SESSION_MAX_AGE * 1000)
  };
  
  const url = new URL(request.url);
  const cookie = await createSessionCookie(sessionPayload, sessionSecret, url);
  
  const squadOptions = await getSquadOptions(db);
  const assessments = await buildAssessmentSummary(db, user.id, env);
  
  return jsonResponse({
    success: true,
    user: { 
      id: user.id, 
      email: user.email, 
      name: user.name, 
      squad: user.squad, 
      role: user.role 
    },
    progress: serializeProgress(progress),
    assessments,
    requiresRound1: assessments.requiresRound1,
    squadOptions
  }, 200, { 'Set-Cookie': cookie });
}

// Handler: POST /api/auth/logout
async function handleLogout(request) {
  const url = new URL(request.url);
  const isLocalhost = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  const secure = isLocalhost ? '' : 'Secure; ';
  
  return jsonResponse({ success: true }, 200, {
    'Set-Cookie': `session=; HttpOnly; ${secure}SameSite=Lax; Path=/; Max-Age=0`
  });
}

// Handler: GET /api/auth/me
async function handleMe(request, env) {
  const db = env.DB;
  if (!db) return jsonResponse({ error: '資料庫未設定' }, 500);
  
  const sessionSecret = env.SESSION_SECRET;
  if (!sessionSecret) return jsonResponse({ user: null, squadOptions: DEFAULT_SQUADS });
  
  const cookieHeader = request.headers.get('Cookie');
  const session = await parseSessionCookie(cookieHeader, sessionSecret);
  
  if (!session) {
    const squadOptions = await getSquadOptions(db);
    return jsonResponse({ user: null, squadOptions });
  }
  
  const user = await db.prepare(`
    SELECT id, email, name, squad, role FROM users WHERE id = ?
  `).bind(session.uid).first();
  
  if (!user) {
    const squadOptions = await getSquadOptions(db);
    return jsonResponse({ user: null, squadOptions });
  }
  
  const progress = await db.prepare('SELECT * FROM user_progress WHERE user_id = ?').bind(user.id).first();
  const squadOptions = await getSquadOptions(db);
  const assessments = await buildAssessmentSummary(db, user.id, env);
  
  return jsonResponse({
    user: { 
      id: user.id, 
      email: user.email, 
      name: user.name, 
      squad: user.squad, 
      role: user.role 
    },
    progress: serializeProgress(progress),
    assessments,
    requiresRound1: assessments.requiresRound1,
    squadOptions
  });
}

// Handler: GET /api/progress
async function handleGetProgress(request, env) {
  const db = env.DB;
  if (!db) return jsonResponse({ error: '資料庫未設定' }, 500);
  
  const sessionSecret = env.SESSION_SECRET;
  if (!sessionSecret) return jsonResponse({ error: '未登入' }, 401);
  
  const cookieHeader = request.headers.get('Cookie');
  const session = await parseSessionCookie(cookieHeader, sessionSecret);
  
  if (!session) {
    return jsonResponse({ error: '未登入' }, 401);
  }
  
  const progress = await db.prepare('SELECT * FROM user_progress WHERE user_id = ?').bind(session.uid).first();
  
  if (!progress) {
    return jsonResponse({ 
      xp: 0, level: 1, completedUnits: [], stageScores: {}, 
      badges: [], radarScores: [], assessment5d: {}, fullState: {} 
    });
  }
  
  return jsonResponse(serializeProgress(progress));
}

// Handler: PUT /api/progress
async function handlePutProgress(request, env) {
  const db = env.DB;
  if (!db) return jsonResponse({ error: '資料庫未設定' }, 500);
  
  const sessionSecret = env.SESSION_SECRET;
  if (!sessionSecret) return jsonResponse({ error: '未登入' }, 401);
  
  const cookieHeader = request.headers.get('Cookie');
  const session = await parseSessionCookie(cookieHeader, sessionSecret);
  
  if (!session) {
    return jsonResponse({ error: '未登入' }, 401);
  }
  
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: '無效的請求格式' }, 400);
  }
  
  const { xp, level, completedUnits, stageScores, badges, fullState, quizAttempts } = body;
  
  const now = new Date().toISOString();

  // Preserve immutable self-assessment scores; ignore client-supplied radar/5d values
  const existing = await db.prepare(
    'SELECT radar_scores_json, assessment_5d_json FROM user_progress WHERE user_id = ?'
  ).bind(session.uid).first();
  const preservedRadar = existing?.radar_scores_json || '[]';
  const preserved5d = existing?.assessment_5d_json || '{}';

  const sanitizedFullState = (fullState && typeof fullState === 'object' && !Array.isArray(fullState))
    ? { ...fullState }
    : {};
  delete sanitizedFullState.abilityScores;
  delete sanitizedFullState.dimensionScores;
  delete sanitizedFullState.radarScores;
  delete sanitizedFullState.assessment5d;
  
  // Upsert progress without allowing radar/5d overwrite
  await db.prepare(`
    INSERT INTO user_progress (user_id, xp, level, completed_units_json, stage_scores_json, badges_json, radar_scores_json, assessment_5d_json, full_state_json, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET
      xp = excluded.xp,
      level = excluded.level,
      completed_units_json = excluded.completed_units_json,
      stage_scores_json = excluded.stage_scores_json,
      badges_json = excluded.badges_json,
      full_state_json = excluded.full_state_json,
      updated_at = excluded.updated_at
  `).bind(
    session.uid,
    xp || 0,
    level || 1,
    JSON.stringify(completedUnits || []),
    JSON.stringify(stageScores || {}),
    JSON.stringify(badges || []),
    preservedRadar,
    preserved5d,
    JSON.stringify(sanitizedFullState),
    now
  ).run();
  
  // Record quiz attempts
  if (quizAttempts && Array.isArray(quizAttempts) && quizAttempts.length > 0) {
    for (const attempt of quizAttempts) {
      await db.prepare(`
        INSERT INTO quiz_attempts (user_id, stage_id, question_id, is_correct, selected_index, answered_at)
        VALUES (?, ?, ?, ?, ?, ?)
      `).bind(
        session.uid,
        attempt.stageId || '',
        attempt.questionId || '',
        attempt.isCorrect ? 1 : 0,
        attempt.selectedIndex ?? null,
        now
      ).run();
    }
  }
  
  // Update user last active
  await db.prepare('UPDATE users SET last_active_at = ? WHERE id = ?').bind(now, session.uid).run();
  
  return jsonResponse({ success: true, updatedAt: now });
}

// Handler: GET /api/assessments/me
async function handleGetMyAssessments(request, env) {
  const db = env.DB;
  if (!db) return jsonResponse({ error: '資料庫未設定' }, 500);

  const auth = await requireSession(request, env);
  if (auth.error) return auth.error;

  const summary = await buildAssessmentSummary(db, auth.session.uid, env);
  return jsonResponse(summary);
}

// Handler: POST /api/assessments
async function handleSubmitAssessment(request, env) {
  const db = env.DB;
  if (!db) return jsonResponse({ error: '資料庫未設定' }, 500);

  const auth = await requireSession(request, env);
  if (auth.error) return auth.error;

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: '無效的請求格式' }, 400);
  }

  const round = Number(body?.round);
  if (round !== 1 && round !== 2) {
    return jsonResponse({ error: '自評次數必須為第 1 次或第 2 次' }, 400);
  }

  const radarError = validateRadarScores(body.radarScores);
  if (radarError) return jsonResponse({ error: radarError }, 400);

  const dimError = validateAssessment5d(body.assessment5d);
  if (dimError) return jsonResponse({ error: dimError }, 400);

  const existingRounds = await loadUserAssessments(db, auth.session.uid);
  if (existingRounds[round]) {
    return jsonResponse({ error: `第 ${round} 次自評已送出，無法再次修改` }, 409);
  }

  if (round === 2) {
    if (!existingRounds[1]) {
      return jsonResponse({ error: '請先完成第 1 次自評後，才能填寫第 2 次自評' }, 400);
    }

    const nowMs = getNowMs(env);
    if (!isRound2WindowOpen(nowMs)) {
      if (nowMs < ROUND2_START_MS) {
        return jsonResponse({
          error: '第 2 次自評尚未開放，開放期間為 2027/06/01 00:00:00 至 2027/07/31 23:59:59（台北時間）'
        }, 403);
      }
      return jsonResponse({
        error: '第 2 次自評已截止，開放期間為 2027/06/01 00:00:00 至 2027/07/31 23:59:59（台北時間）'
      }, 403);
    }
  }

  const submittedAt = getNowIso(env);
  const radarJson = JSON.stringify(body.radarScores);
  const dimJson = JSON.stringify({
    tech: body.assessment5d.tech,
    problem: body.assessment5d.problem,
    integration: body.assessment5d.integration,
    data: body.assessment5d.data,
    collab: body.assessment5d.collab
  });

  try {
    const insertResult = await db.prepare(`
      INSERT INTO self_assessments (user_id, round, radar_scores_json, assessment_5d_json, submitted_at)
      VALUES (?, ?, ?, ?, ?)
    `).bind(auth.session.uid, round, radarJson, dimJson, submittedAt).run();
    if (!insertResult?.meta?.changes) {
      return jsonResponse({ error: `第 ${round} 次自評已送出，無法再次修改` }, 409);
    }
  } catch (e) {
    const message = String(e?.message || '');
    if (message.includes('UNIQUE') || message.includes('unique')) {
      return jsonResponse({ error: `第 ${round} 次自評已送出，無法再次修改` }, 409);
    }
    throw e;
  }

  // Mirror latest submitted scores into user_progress for backward compatibility
  const progress = await db.prepare('SELECT user_id FROM user_progress WHERE user_id = ?').bind(auth.session.uid).first();
  if (progress) {
    await db.prepare(`
      UPDATE user_progress
      SET radar_scores_json = ?, assessment_5d_json = ?, updated_at = ?
      WHERE user_id = ?
    `).bind(radarJson, dimJson, submittedAt, auth.session.uid).run();
  } else {
    await db.prepare(`
      INSERT INTO user_progress (user_id, radar_scores_json, assessment_5d_json, updated_at)
      VALUES (?, ?, ?, ?)
    `).bind(auth.session.uid, radarJson, dimJson, submittedAt).run();
  }

  const assessments = await buildAssessmentSummary(db, auth.session.uid, env);
  return jsonResponse({
    success: true,
    round,
    submittedAt,
    assessments
  }, 201);
}

// Handler: GET /api/admin/overview
async function handleAdminOverview(request, env) {
  const db = env.DB;
  if (!db) return jsonResponse({ error: '資料庫未設定' }, 500);
  
  const sessionSecret = env.SESSION_SECRET;
  if (!sessionSecret) return jsonResponse({ error: '未登入' }, 401);
  
  const cookieHeader = request.headers.get('Cookie');
  const session = await parseSessionCookie(cookieHeader, sessionSecret);
  
  if (!session) {
    return jsonResponse({ error: '未登入' }, 401);
  }
  
  // Get user role
  const user = await db.prepare('SELECT role, squad FROM users WHERE id = ?').bind(session.uid).first();
  if (!user) return jsonResponse({ error: '使用者不存在' }, 404);
  
  if (user.role === 'member') {
    return jsonResponse({ error: '權限不足' }, 403);
  }
  
  const url = new URL(request.url);
  let squadFilter = url.searchParams.get('squad') || '';
  
  // Lead can only see their own squad
  if (user.role === 'lead') {
    squadFilter = user.squad;
  }
  
  // Build query
  let whereClause = '1=1';
  const params = [];
  
  if (squadFilter) {
    whereClause += ' AND u.squad = ?';
    params.push(squadFilter);
  }
  
  // Get all members with progress
  const members = await db.prepare(`
    SELECT 
      u.id, u.name, u.email, u.squad, u.role, u.last_active_at,
      p.xp, p.level, p.completed_units_json, p.stage_scores_json, p.badges_json,
      p.radar_scores_json, p.assessment_5d_json
    FROM users u
    LEFT JOIN user_progress p ON u.id = p.user_id
    WHERE ${whereClause}
    ORDER BY u.last_active_at DESC
  `).bind(...params).all();
  
  const memberList = members.results || [];

  // Load immutable self-assessments for members in scope
  let assessmentQuery = `
    SELECT sa.user_id, sa.round, sa.radar_scores_json, sa.assessment_5d_json, sa.submitted_at
    FROM self_assessments sa
    JOIN users u ON sa.user_id = u.id
    WHERE ${whereClause}
  `;
  let assessmentRows = { results: [] };
  try {
    assessmentRows = await db.prepare(assessmentQuery).bind(...params).all();
  } catch {
    assessmentRows = { results: [] };
  }

  const assessmentsByUser = {};
  for (const row of (assessmentRows.results || [])) {
    if (!assessmentsByUser[row.user_id]) {
      assessmentsByUser[row.user_id] = { round1: null, round2: null };
    }
    const parsed = parseAssessmentRecord(row);
    if (row.round === 1) assessmentsByUser[row.user_id].round1 = toAdminAssessment(parsed);
    if (row.round === 2) assessmentsByUser[row.user_id].round2 = toAdminAssessment(parsed);
  }

  const nowMs = getNowMs(env);
  const globalRound2Status = computeRound2Status(nowMs, false);
  
  // Calculate KPIs
  const now = nowMs;
  const sevenDaysAgo = now - (7 * 24 * 60 * 60 * 1000);
  
  let totalMembers = memberList.length;
  let activeIn7Days = 0;
  let totalCompletedUnits = 0;
  let totalXP = 0;
  let notStarted = 0;
  let lagging = 0;
  let hasRadar = 0;
  let has5d = 0;
  let round1Completed = 0;
  let round2Completed = 0;
  let totalQuizAccuracy = 0;
  let membersWithQuiz = 0;
  
  const radarSums = new Array(12).fill(0);
  let radarCount = 0;
  const dimSums = { tech: 0, problem: 0, integration: 0, data: 0, collab: 0 };
  let dimCount = 0;
  
  const memberDetails = memberList.map(m => {
    const completedUnits = JSON.parse(m.completed_units_json || '[]');
    const stageScores = JSON.parse(m.stage_scores_json || '{}');
    const badges = JSON.parse(m.badges_json || '[]');
    const memberAssessments = assessmentsByUser[m.id] || { round1: null, round2: null };
    const latestAssessment = memberAssessments.round2 || memberAssessments.round1;
    const radarScores = latestAssessment?.radarScores || JSON.parse(m.radar_scores_json || '[]');
    const assessment5d = latestAssessment?.assessment5d || JSON.parse(m.assessment_5d_json || '{}');
    
    const completedCount = completedUnits.length;
    const stagesCleared = Object.keys(stageScores).length;
    const xp = m.xp || 0;
    const level = m.level || 1;
    
    totalXP += xp;
    totalCompletedUnits += completedCount;
    
    if (m.last_active_at && new Date(m.last_active_at).getTime() > sevenDaysAgo) {
      activeIn7Days++;
    }
    
    if (completedCount === 0 && xp === 0) {
      notStarted++;
    } else if (completedCount < 8) { // Less than 50% of 15 units
      lagging++;
    }

    if (memberAssessments.round1) round1Completed++;
    if (memberAssessments.round2) round2Completed++;
    
    if (radarScores.length === 12 && radarScores.some(s => s > 0)) {
      hasRadar++;
      radarScores.forEach((s, i) => { radarSums[i] += s; });
      radarCount++;
    }
    
    const dim5Filled = Object.values(assessment5d).filter(v => v > 0).length === 5;
    if (dim5Filled) {
      has5d++;
      Object.keys(dimSums).forEach(k => { dimSums[k] += (assessment5d[k] || 0); });
      dimCount++;
    }

    const memberRound2Status = computeRound2Status(nowMs, !!memberAssessments.round2);
    
    return {
      id: m.id,
      name: m.name,
      email: m.email,
      squad: m.squad,
      role: m.role,
      level,
      xp,
      completedUnitsCount: completedCount,
      stagesClearedCount: stagesCleared,
      hasRadar: radarScores.length === 12 && radarScores.some(s => s > 0),
      has5dAssessment: dim5Filled,
      lastActiveAt: m.last_active_at,
      assessments: {
        round1: memberAssessments.round1,
        round2: memberAssessments.round2
      },
      round2Status: memberRound2Status
    };
  });
  
  // Get quiz accuracy per member
  const quizStats = await db.prepare(`
    SELECT user_id, COUNT(*) as total, SUM(is_correct) as correct
    FROM quiz_attempts
    GROUP BY user_id
  `).all();
  
  const quizMap = {};
  (quizStats.results || []).forEach(q => {
    quizMap[q.user_id] = q.total > 0 ? Math.round((q.correct / q.total) * 100) : 0;
    totalQuizAccuracy += quizMap[q.user_id];
    membersWithQuiz++;
  });
  
  memberDetails.forEach(m => {
    m.quizAccuracy = quizMap[m.id] ?? null;
  });
  
  // Get wrong-answer heatmap
  let heatmapQuery = `
    SELECT question_id, stage_id, COUNT(*) as total_attempts, SUM(CASE WHEN is_correct = 0 THEN 1 ELSE 0 END) as wrong_count
    FROM quiz_attempts qa
  `;
  
  if (squadFilter) {
    heatmapQuery += `
      JOIN users u ON qa.user_id = u.id
      WHERE u.squad = ?
    `;
  }
  
  heatmapQuery += `
    GROUP BY question_id, stage_id
    HAVING wrong_count > 0
    ORDER BY wrong_count DESC
    LIMIT 10
  `;
  
  const heatmapParams = squadFilter ? [squadFilter] : [];
  const heatmap = await db.prepare(heatmapQuery).bind(...heatmapParams).all();
  
  const wrongAnswerHeatmap = (heatmap.results || []).map(h => ({
    questionId: h.question_id,
    stageId: h.stage_id,
    totalAttempts: h.total_attempts,
    wrongCount: h.wrong_count,
    wrongRate: Math.round((h.wrong_count / h.total_attempts) * 100)
  }));
  
  // Squad breakdown (admin only)
  let squadBreakdown = null;
  if (user.role === 'admin') {
    const squads = await db.prepare(`
      SELECT 
        u.squad,
        COUNT(*) as member_count,
        AVG(COALESCE(p.xp, 0)) as avg_xp,
        AVG(CASE WHEN p.completed_units_json IS NOT NULL THEN json_array_length(p.completed_units_json) ELSE 0 END) as avg_units
      FROM users u
      LEFT JOIN user_progress p ON u.id = p.user_id
      GROUP BY u.squad
      ORDER BY u.squad
    `).all();
    
    squadBreakdown = (squads.results || []).map(s => ({
      squad: s.squad,
      memberCount: s.member_count,
      avgXP: Math.round(s.avg_xp || 0),
      avgCompletedUnits: Math.round((s.avg_units || 0) * 10) / 10
    }));
  }
  
  // Calculate averages
  const avgRadar = radarCount > 0 ? radarSums.map(s => Math.round((s / radarCount) * 10) / 10) : [];
  const avgDim = dimCount > 0 ? Object.fromEntries(
    Object.entries(dimSums).map(([k, v]) => [k, Math.round((v / dimCount) * 10) / 10])
  ) : {};
  
  return jsonResponse({
    kpis: {
      totalMembers,
      activeIn7Days,
      avgCompletionPercent: totalMembers > 0 ? Math.round((totalCompletedUnits / (totalMembers * 15)) * 100) : 0,
      avgXP: totalMembers > 0 ? Math.round(totalXP / totalMembers) : 0,
      avgQuizAccuracy: membersWithQuiz > 0 ? Math.round(totalQuizAccuracy / membersWithQuiz) : null,
      notStarted,
      lagging,
      hasRadar,
      has5dAssessment: has5d,
      round1Completed,
      round1CompletionRate: totalMembers > 0 ? Math.round((round1Completed / totalMembers) * 100) : 0,
      round2Completed,
      round2CompletionRate: totalMembers > 0 ? Math.round((round2Completed / totalMembers) * 100) : 0
    },
    members: memberDetails,
    wrongAnswerHeatmap,
    teamCapabilityAvg: {
      radar: avgRadar,
      assessment5d: avgDim
    },
    squadBreakdown,
    currentUserRole: user.role,
    currentUserSquad: user.squad,
    round2Window: {
      start: ROUND2_WINDOW.start,
      end: ROUND2_WINDOW.end,
      timezone: ROUND2_WINDOW.timezone
    },
    round2Status: globalRound2Status
  });
}

// Handler: PATCH /api/admin/users/:id
async function handleAdminPatchUser(request, env, userId) {
  const db = env.DB;
  if (!db) return jsonResponse({ error: '資料庫未設定' }, 500);
  
  const sessionSecret = env.SESSION_SECRET;
  if (!sessionSecret) return jsonResponse({ error: '未登入' }, 401);
  
  const cookieHeader = request.headers.get('Cookie');
  const session = await parseSessionCookie(cookieHeader, sessionSecret);
  
  if (!session) {
    return jsonResponse({ error: '未登入' }, 401);
  }
  
  // Only admin can modify users
  const admin = await db.prepare('SELECT role FROM users WHERE id = ?').bind(session.uid).first();
  if (!admin || admin.role !== 'admin') {
    return jsonResponse({ error: '權限不足' }, 403);
  }
  
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: '無效的請求格式' }, 400);
  }
  
  const { role, squad, newPin } = body;
  
  // Build update
  const updates = [];
  const params = [];
  
  if (role && ['member', 'lead', 'admin'].includes(role)) {
    updates.push('role = ?');
    params.push(role);
  }
  
  if (squad && typeof squad === 'string' && squad.trim().length > 0) {
    updates.push('squad = ?');
    params.push(squad.trim());
  }
  
  if (newPin && /^\d{4,8}$/.test(newPin)) {
    const salt = await generateRandomHex(16);
    const pinHash = await hashPIN(newPin, salt);
    updates.push('pin_hash = ?, pin_salt = ?');
    params.push(pinHash, salt);
  }
  
  if (updates.length === 0) {
    return jsonResponse({ error: '沒有要更新的欄位' }, 400);
  }
  
  params.push(userId);
  
  const result = await db.prepare(`
    UPDATE users SET ${updates.join(', ')} WHERE id = ?
  `).bind(...params).run();
  
  if (result.meta.changes === 0) {
    return jsonResponse({ error: '使用者不存在' }, 404);
  }
  
  return jsonResponse({ success: true });
}

// Handler: GET /api/admin/export.csv
async function handleAdminExportCSV(request, env) {
  const db = env.DB;
  if (!db) return jsonResponse({ error: '資料庫未設定' }, 500);
  
  const sessionSecret = env.SESSION_SECRET;
  if (!sessionSecret) return jsonResponse({ error: '未登入' }, 401);
  
  const cookieHeader = request.headers.get('Cookie');
  const session = await parseSessionCookie(cookieHeader, sessionSecret);
  
  if (!session) {
    return jsonResponse({ error: '未登入' }, 401);
  }
  
  // Get user role
  const user = await db.prepare('SELECT role, squad FROM users WHERE id = ?').bind(session.uid).first();
  if (!user) return jsonResponse({ error: '使用者不存在' }, 404);
  
  if (user.role === 'member') {
    return jsonResponse({ error: '權限不足' }, 403);
  }
  
  const url = new URL(request.url);
  let squadFilter = url.searchParams.get('squad') || '';
  
  // Lead can only export their own squad
  if (user.role === 'lead') {
    squadFilter = user.squad;
  }
  
  // Build query
  let whereClause = '1=1';
  const params = [];
  
  if (squadFilter) {
    whereClause += ' AND u.squad = ?';
    params.push(squadFilter);
  }
  
  const members = await db.prepare(`
    SELECT 
      u.id, u.name, u.email, u.squad, u.role, u.last_active_at,
      p.xp, p.level, p.completed_units_json, p.stage_scores_json, p.badges_json,
      p.radar_scores_json, p.assessment_5d_json
    FROM users u
    LEFT JOIN user_progress p ON u.id = p.user_id
    WHERE ${whereClause}
    ORDER BY u.squad, u.name
  `).bind(...params).all();

  let assessmentRows = { results: [] };
  try {
    assessmentRows = await db.prepare(`
      SELECT sa.user_id, sa.round, sa.radar_scores_json, sa.assessment_5d_json, sa.submitted_at
      FROM self_assessments sa
      JOIN users u ON sa.user_id = u.id
      WHERE ${whereClause}
    `).bind(...params).all();
  } catch {
    assessmentRows = { results: [] };
  }

  const assessmentsByUser = {};
  for (const row of (assessmentRows.results || [])) {
    if (!assessmentsByUser[row.user_id]) {
      assessmentsByUser[row.user_id] = { round1: null, round2: null };
    }
    const parsed = toAdminAssessment(parseAssessmentRecord(row));
    if (row.round === 1) assessmentsByUser[row.user_id].round1 = parsed;
    if (row.round === 2) assessmentsByUser[row.user_id].round2 = parsed;
  }

  const nowMs = getNowMs(env);
  
  // Build CSV with UTF-8 BOM
  const BOM = '\uFEFF';
  const headers = [
    '姓名', 'Email', '小組', '角色', '等級', 'XP', '已完成單元數', '已過關數',
    '有雷達圖', '有5面向自評', '最後活躍時間',
    '第1次自評狀態', '第1次自評時間', '第1次12項平均', '第1次5面向平均',
    '第2次自評狀態', '第2次自評時間', '第2次12項平均', '第2次5面向平均'
  ];
  
  let csv = BOM + headers.join(',') + '\n';
  
  for (const m of (members.results || [])) {
    const completedUnits = JSON.parse(m.completed_units_json || '[]');
    const stageScores = JSON.parse(m.stage_scores_json || '{}');
    const memberAssessments = assessmentsByUser[m.id] || { round1: null, round2: null };
    const latest = memberAssessments.round2 || memberAssessments.round1;
    const radarScores = latest?.radarScores || JSON.parse(m.radar_scores_json || '[]');
    const assessment5d = latest?.assessment5d || JSON.parse(m.assessment_5d_json || '{}');
    
    const hasRadar = radarScores.length === 12 && radarScores.some(s => s > 0) ? '是' : '否';
    const has5d = Object.values(assessment5d).filter(v => v > 0).length === 5 ? '是' : '否';
    
    const roleMap = { member: '成員', lead: '組長', admin: '管理員' };
    const round2Status = computeRound2Status(nowMs, !!memberAssessments.round2);
    const round2StatusLabel = memberAssessments.round2
      ? '已完成'
      : (round2Status === 'before_window' ? '待開放' : (round2Status === 'open' ? '開放中未填' : '已結束未填'));
    
    const row = [
      `"${(m.name || '').replace(/"/g, '""')}"`,
      `"${(m.email || '').replace(/"/g, '""')}"`,
      `"${(m.squad || '').replace(/"/g, '""')}"`,
      roleMap[m.role] || m.role,
      m.level || 1,
      m.xp || 0,
      completedUnits.length,
      Object.keys(stageScores).length,
      hasRadar,
      has5d,
      m.last_active_at || '',
      memberAssessments.round1 ? '已完成' : '未填寫',
      memberAssessments.round1?.submittedAt || '',
      memberAssessments.round1?.radarAvg ?? '',
      memberAssessments.round1?.dim5Avg ?? '',
      round2StatusLabel,
      memberAssessments.round2?.submittedAt || '',
      memberAssessments.round2?.radarAvg ?? '',
      memberAssessments.round2?.dim5Avg ?? ''
    ];
    
    csv += row.join(',') + '\n';
  }
  
  return new Response(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="team-progress-${new Date().toISOString().slice(0, 10)}.csv"`
    }
  });
}

const PUBLIC_HTML_PATHS = new Set([
  '/',
  '/index.html',
  '/istqb',
  '/istqb/',
  '/istqb.html',
  '/404.html'
]);

const BLOCKED_EXACT_PATHS = new Set([
  '/README.md',
  '/readme.md',
  '/schema.sql',
  '/package.json',
  '/package-lock.json',
  '/.gitignore',
  '/_worker.js',
  '/wrangler.toml',
  '/wrangler.json'
]);

function normalizePathname(pathname) {
  if (!pathname) return '/';
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}

function isBlockedPublicPath(pathname) {
  const path = normalizePathname(pathname);
  const trimmed = path.length > 1 ? path.replace(/\/+$/, '') : path;
  if (BLOCKED_EXACT_PATHS.has(path) || BLOCKED_EXACT_PATHS.has(trimmed)) return true;
  if (path.startsWith('/test/') || path.startsWith('/.git/') || path.startsWith('/node_modules/')) return true;
  if (/\.md$/i.test(trimmed)) return true;
  return false;
}

function isPublicHtmlPath(pathname) {
  const path = normalizePathname(pathname);
  if (PUBLIC_HTML_PATHS.has(path)) return true;
  const trimmed = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return PUBLIC_HTML_PATHS.has(trimmed);
}

function trimPathname(pathname) {
  const path = normalizePathname(pathname);
  if (path.length > 1) return path.replace(/\/+$/, '') || '/';
  return path || '/';
}

function isRedirectStatus(status) {
  return status === 301 || status === 302 || status === 303 || status === 307 || status === 308;
}

function prettyHtmlCandidates(pathname) {
  const path = trimPathname(pathname);
  if (path === '/' || path === '/index.html' || path === '/index') {
    return ['/', '/index.html'];
  }
  if (path === '/istqb' || path === '/istqb.html') {
    // Cloudflare Pages pretty URLs: request /istqb, never /istqb.html
    return ['/istqb', '/istqb.html'];
  }
  if (path === '/404' || path === '/404.html') {
    return ['/404', '/404.html'];
  }
  return null;
}

function buildAssetRequest(request, pathname) {
  const url = new URL(request.url);
  url.pathname = pathname;
  const method = request.method === 'HEAD' ? 'HEAD' : 'GET';
  return new Request(url.toString(), {
    method,
    headers: request.headers,
    redirect: 'manual'
  });
}

async function fetchAssetFollowingPrettyRedirects(env, request, assetPath) {
  const origin = new URL(request.url).origin;
  const seen = new Set();
  let currentPath = assetPath;
  let response = null;

  for (let hop = 0; hop < 4; hop++) {
    if (seen.has(currentPath)) break;
    seen.add(currentPath);

    response = await env.ASSETS.fetch(buildAssetRequest(request, currentPath));
    if (!response || !isRedirectStatus(response.status)) return response;

    const location = response.headers.get('Location');
    if (!location) return response;

    const nextUrl = new URL(location, new URL(currentPath, origin));
    if (nextUrl.origin !== origin) return response;
    currentPath = nextUrl.pathname || '/';
  }

  return response;
}

async function fetchFirstAvailableAsset(env, request, candidates) {
  let lastResponse = null;
  for (const candidate of candidates) {
    lastResponse = await fetchAssetFollowingPrettyRedirects(env, request, candidate);
    if (lastResponse && lastResponse.ok) return lastResponse;
  }
  return lastResponse;
}

async function serveNotFoundPage(request, env) {
  if (env.ASSETS) {
    try {
      const page = await fetchFirstAvailableAsset(env, request, ['/404', '/404.html']);
      if (page && page.ok) {
        return new Response(page.body, {
          status: 404,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'no-store'
          }
        });
      }
    } catch {
      // Fall through to the plain-text 404 if the asset binding is unavailable
    }
  }
  return new Response('找不到頁面', {
    status: 404,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}

async function serveStaticAsset(request, env) {
  const url = new URL(request.url);
  const pathname = normalizePathname(url.pathname);

  if (isBlockedPublicPath(pathname)) {
    return serveNotFoundPage(request, env);
  }

  if (pathname === '/robots.txt') {
    let body = 'User-agent: *\nAllow: /\nDisallow: /api/\n';
    if (env.ASSETS) {
      try {
        const robotsResponse = await env.ASSETS.fetch(new Request(new URL('/robots.txt', url), { method: 'GET' }));
        if (robotsResponse && robotsResponse.ok) {
          body = await robotsResponse.text();
        }
      } catch {
        // Keep the default robots.txt body
      }
    }
    return new Response(body, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=300'
      }
    });
  }

  if (!env.ASSETS) {
    return serveNotFoundPage(request, env);
  }

  const htmlCandidates = prettyHtmlCandidates(pathname);
  const assetResponse = htmlCandidates
    ? await fetchFirstAvailableAsset(env, request, htmlCandidates)
    : await fetchAssetFollowingPrettyRedirects(env, request, pathname);

  if (!assetResponse) {
    return serveNotFoundPage(request, env);
  }

  // Never pass a Pages pretty-URL 308 back to the browser for HTML routes.
  if (isRedirectStatus(assetResponse.status) && htmlCandidates) {
    return serveNotFoundPage(request, env);
  }

  const contentType = assetResponse.headers.get('Content-Type') || '';
  const looksLikeHtmlFallback = assetResponse.ok
    && contentType.includes('text/html')
    && !isPublicHtmlPath(pathname)
    && !pathname.endsWith('.html');

  if (assetResponse.status === 404 || looksLikeHtmlFallback) {
    return serveNotFoundPage(request, env);
  }

  return assetResponse;
}

// Named exports for unit tests (injectable clock + window helpers)
export {
  getNowMs,
  getNowIso,
  isRound2WindowOpen,
  computeRound2Status,
  ROUND2_WINDOW,
  ROUND2_START_MS,
  ROUND2_END_MS,
  isBlockedPublicPath,
  serveStaticAsset
};

// Main router
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;
    
    // CORS headers for API routes
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Credentials': 'true'
    };
    
    // Handle preflight
    if (method === 'OPTIONS' && path.startsWith('/api/')) {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    
    // API routes
    if (path.startsWith('/api/')) {
      let response;
      
      try {
        // Public routes (no auth required)
        if (path === '/api/health' && method === 'GET') {
          response = jsonResponse({ status: 'ok', timestamp: new Date().toISOString() });
        }
        // Auth routes (public endpoints for auth flow)
        else if (path === '/api/auth/register' && method === 'POST') {
          response = await handleRegister(request, env);
        } else if (path === '/api/auth/login' && method === 'POST') {
          response = await handleLogin(request, env);
        } else if (path === '/api/auth/logout' && method === 'POST') {
          response = await handleLogout(request);
        } else if (path === '/api/auth/me' && method === 'GET') {
          response = await handleMe(request, env);
        }
        // Progress routes (requires auth - returns 401 if not authenticated)
        else if (path === '/api/progress' && method === 'GET') {
          response = await handleGetProgress(request, env);
        } else if (path === '/api/progress' && method === 'PUT') {
          response = await handlePutProgress(request, env);
        }
        // Self-assessment routes (authenticated, immutable after submit)
        else if (path === '/api/assessments/me' && method === 'GET') {
          response = await handleGetMyAssessments(request, env);
        } else if (path === '/api/assessments' && method === 'POST') {
          response = await handleSubmitAssessment(request, env);
        }
        // Admin routes (requires auth + role - returns 401/403 appropriately)
        else if (path === '/api/admin/overview' && method === 'GET') {
          response = await handleAdminOverview(request, env);
        } else if (path.match(/^\/api\/admin\/users\/[^/]+$/) && method === 'PATCH') {
          const userId = path.split('/').pop();
          response = await handleAdminPatchUser(request, env, userId);
        } else if (path === '/api/admin/export.csv' && method === 'GET') {
          response = await handleAdminExportCSV(request, env);
        }
        // Not found
        else {
          response = jsonResponse({ error: 'Not found' }, 404);
        }
      } catch (error) {
        console.error('API Error:', error);
        response = jsonResponse({ error: '伺服器錯誤', details: error.message }, 500);
      }
      
      // Add CORS headers to response
      Object.entries(corsHeaders).forEach(([key, value]) => {
        response.headers.set(key, value);
      });
      
      return response;
    }
    
    // Serve static files via ASSETS binding, with explicit 404 / robots handling
    return serveStaticAsset(request, env);
  }
};
