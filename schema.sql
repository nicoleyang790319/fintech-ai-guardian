-- Fintech AI 守護者 v3 - Cloudflare D1 Schema
-- Team Learning & Manager Tracking Edition
-- CC-BY ADI、AIF

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  squad TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'lead', 'admin')),
  pin_hash TEXT NOT NULL,
  pin_salt TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now')),
  last_active_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_squad ON users(squad);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_last_active ON users(last_active_at);

-- User progress table
CREATE TABLE IF NOT EXISTS user_progress (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  xp INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  completed_units_json TEXT DEFAULT '[]',
  stage_scores_json TEXT DEFAULT '{}',
  badges_json TEXT DEFAULT '[]',
  radar_scores_json TEXT DEFAULT '{}',
  assessment_5d_json TEXT DEFAULT '{}',
  full_state_json TEXT DEFAULT '{}',
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Quiz attempts table (for wrong-answer heatmap)
CREATE TABLE IF NOT EXISTS quiz_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  stage_id TEXT NOT NULL,
  question_id TEXT NOT NULL,
  is_correct INTEGER NOT NULL CHECK (is_correct IN (0, 1)),
  selected_index INTEGER,
  answered_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user ON quiz_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_question ON quiz_attempts(question_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_stage ON quiz_attempts(stage_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_correct ON quiz_attempts(is_correct);

-- App settings table (for dynamic invite code, squad list, etc.)
CREATE TABLE IF NOT EXISTS app_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Auth rate limits table (brute-force protection)
CREATE TABLE IF NOT EXISTS auth_rate_limits (
  key TEXT PRIMARY KEY,
  attempts INTEGER DEFAULT 0,
  reset_at INTEGER NOT NULL
);

-- Immutable self-assessments (Round 1 onboarding + Round 2 follow-up)
CREATE TABLE IF NOT EXISTS self_assessments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  round INTEGER NOT NULL CHECK (round IN (1, 2)),
  radar_scores_json TEXT NOT NULL,
  assessment_5d_json TEXT NOT NULL,
  submitted_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(user_id, round)
);

CREATE INDEX IF NOT EXISTS idx_self_assessments_user ON self_assessments(user_id);
CREATE INDEX IF NOT EXISTS idx_self_assessments_round ON self_assessments(round);
