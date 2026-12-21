# Fintech AI 守護者 v3

🛡️ 金融科技 AI 人才培育遊戲化學習平台 — **Team Learning & Manager Tracking Edition**

## 關於本專案

「Fintech AI 守護者」是一款互動式網頁遊戲，專為金融科技從業人員設計，幫助學習 AI 應用素養、資料治理、提示工程與負責任 AI 等核心概念。

**v3 團隊學習版** 在 v2 基礎上新增：
- 👥 **團隊帳號系統**：Email + PIN 登入，支援邀請碼註冊
- ☁️ **雲端同步**：進度自動同步，跨裝置無縫銜接
- 📈 **主管追蹤儀表板**：Lead / Admin 可查看團隊進度、錯題熱點、能力雷達
- 🔐 **RBAC 權限控制**：Member / Lead / Admin 三層角色
- 📊 **CSV 匯出**：一鍵匯出團隊進度報表

## 技術特點

- ✅ **零建置步驟**：100% 純靜態前端 + 單一 `_worker.js` 後端
- ✅ **Cloudflare Pages + D1**：Direct Upload 相容，SQLite 資料庫
- ✅ **安全認證**：PBKDF2-SHA256 PIN 雜湊、HMAC-SHA256 Session Cookie
- ✅ **Mobile-first**：針對 390×844 手機優化，同時支援桌面版
- ✅ **繁體中文**：溫暖、專業的繁體中文介面
- ✅ **離線快取**：localStorage 作為離線備援

## 檔案結構

```
/
├── index.html          # 主頁面
├── style.css           # 樣式表（Mobile-first + v3 團隊功能）
├── data.js             # 核心遊戲資料（關卡、題庫、徽章）
├── curriculum-data.js  # 15 個子單元課程內容
├── guide-data.js       # 115v4.0 指引寶典內容
├── app.js              # 主應用程式邏輯（含團隊功能）
├── _worker.js          # Cloudflare Worker 後端（ES Module）
├── schema.sql          # D1 資料庫 Schema
├── favicon.svg         # 網站圖示
└── README.md           # 本文件
```

## 部署方式

### 1. 建立 Cloudflare D1 資料庫

```bash
# 安裝 Wrangler CLI
npm install -g wrangler

# 登入 Cloudflare
wrangler login

# 建立 D1 資料庫
wrangler d1 create fintech-ai-guardian

# 執行 schema.sql 初始化資料庫
wrangler d1 execute fintech-ai-guardian --file=./schema.sql
```

### 2. 建立 wrangler.toml（選用，僅開發用）

```toml
name = "fintech-ai-guardian"
main = "_worker.js"
compatibility_date = "2024-01-01"

[[d1_databases]]
binding = "DB"
database_name = "fintech-ai-guardian"
database_id = "<YOUR_DATABASE_ID>"

[vars]
INVITE_CODE = "your-team-invite-code"
ADMIN_CODE = "your-admin-secret-code"
SESSION_SECRET = "your-session-secret-at-least-32-chars"
```

### 3. Cloudflare Pages Direct Upload

1. 前往 [Cloudflare Dashboard](https://dash.cloudflare.com/) → Pages
2. 點擊「Create a project」→「Direct Upload」
3. 上傳所有檔案（`_worker.js` 會自動作為 Functions）
4. 在 Pages 專案設定中：
   - 綁定 D1 資料庫：Settings → Functions → D1 database bindings → `DB`
   - 設定環境變數：Settings → Environment variables
     - `INVITE_CODE`：團隊邀請碼（成員註冊用）
     - `ADMIN_CODE`：管理員邀請碼（首位管理員註冊用）
     - `SESSION_SECRET`：Session 加密金鑰（至少 32 字元）

### 4. 環境變數說明

| 變數名稱 | 必填 | 說明 |
|---------|------|------|
| `INVITE_CODE` | ✅ | 團隊邀請碼，成員註冊時輸入 |
| `ADMIN_CODE` | ✅ | 管理員邀請碼，使用此碼註冊的帳號為 Admin |
| `SESSION_SECRET` | ✅ | Session Cookie 簽名金鑰，至少 32 字元 |

> ⚠️ **安全提醒**：請勿在原始碼中硬編碼任何秘密值。所有敏感設定都應透過 Cloudflare Dashboard 的環境變數設定。

## 資料庫 Schema

```sql
-- 使用者資料
users (id, email, name, squad, role, pin_hash, pin_salt, created_at, last_active_at)

-- 學習進度
user_progress (user_id, xp, level, completed_units_json, stage_scores_json, 
               badges_json, radar_scores_json, assessment_5d_json, full_state_json, updated_at)

-- 答題紀錄（錯題熱點分析用）
quiz_attempts (id, user_id, stage_id, question_id, is_correct, selected_index, answered_at)

-- 應用設定（動態邀請碼等）
app_settings (key, value, updated_at)

-- 登入頻率限制
auth_rate_limits (key, attempts, reset_at)

-- 不可變的兩輪能力自評
self_assessments (id, user_id, round, radar_scores_json, assessment_5d_json, submitted_at)
```

既有 D1 資料庫請執行：

```sql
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
```

## API 端點

### 認證 API

| 方法 | 路徑 | 說明 |
|------|------|------|
| POST | `/api/auth/register` | 註冊新帳號 |
| POST | `/api/auth/login` | 登入 |
| POST | `/api/auth/logout` | 登出 |
| GET | `/api/auth/me` | 取得當前使用者資訊（含自評狀態） |

### 進度同步 API

| 方法 | 路徑 | 說明 |
|------|------|------|
| GET | `/api/progress` | 取得個人進度 |
| PUT | `/api/progress` | 儲存/同步進度（不可覆寫自評分數） |

### 能力自評 API（需登入）

| 方法 | 路徑 | 說明 |
|------|------|------|
| GET | `/api/assessments/me` | 取得個人兩輪自評狀態 |
| POST | `/api/assessments` | 送出第 1 次或第 2 次自評（送出後不可修改） |

第 2 次自評僅開放於 **2027/06/01 00:00:00 ～ 2027/07/31 23:59:59（Asia/Taipei）**。

### 管理員 API（需 Lead 或 Admin 權限）

| 方法 | 路徑 | 說明 |
|------|------|------|
| GET | `/api/admin/overview` | 團隊概覽（KPI、成員列表、錯題熱點） |
| PATCH | `/api/admin/users/:id` | 更新成員（角色、小組、重設 PIN） |
| GET | `/api/admin/export.csv` | 匯出 CSV |

## 角色權限

| 角色 | 說明 | 權限 |
|------|------|------|
| Member | 一般成員 | 學習、同步進度 |
| Lead | 組長 | + 查看自己小組的儀表板 |
| Admin | 管理員 | + 查看所有小組、編輯成員角色 |

## 遊戲機制

### XP 與等級

| 等級 | 名稱 | 所需 XP |
|------|------|---------|
| Lv.1 | 見習指揮官 | 0 |
| Lv.2 | 護欄學徒 | 250 |
| Lv.3 | 資料哨兵 | 550 |
| Lv.4 | 指令參謀 | 900 |
| Lv.5 | AI 品質指揮官 | 1300 |

### XP 獲取方式

- 答對題目：+100 XP
- 連續答對 Combo：額外 +50 XP
- 閱讀完成子單元：+20 XP

### 徽章系統

**主徽章（4 枚）**
- 🛡️ 護欄守門員（第 1 關）
- 💎 資料淨化師（第 2 關）
- 🧭 指令架構師（第 3 關）
- ⚖️ 合規指揮官（第 4 關）

**進階徽章（6 枚）**
- 📚 全課程讀者：15 個子單元全部讀完
- 🏆 指引專家：答對所有指引相關題目
- 🔍 核實達人：第 3 關首次挑戰全對
- 💎 資料守護者：第 2 關首次挑戰全對
- ⚖️ 當責指揮官：第 4 關首次挑戰全對
- 📊 自我盤點者：完成 5 大面向自評

## 本地開發

```bash
# 使用任何靜態伺服器
npx serve .
# 或
python -m http.server 8000

# 使用 Wrangler 開發（含 D1 綁定）
wrangler pages dev . --d1 DB=fintech-ai-guardian
```

## 授權聲明

**CC-BY　數位發展部數位產業署（ADI）、財團法人人工智慧科技基金會（AIF）**

題目與觀念取材自：
- 《AI 產業人才認定指引 115v4.0》
- 附表《AI 產業人才賦能範本教材》（含教材教學手冊、個人 AI 能力評估）

> 表 4 註 2：本圖內容非屬數位發展部依法核發、委託、認證或認可證照，僅供資訊參考。

## 版本歷史

- **v3.2.0**（2026-12）：強制首次自評與主管自評追蹤
  - 首次加入必須完成第 1 次自評後才能使用學習功能
  - 自評最多兩輪、送出後不可修改
  - 第 2 次自評僅開放 2027/06/01 ～ 2027/07/31（台北時間）
  - 主管儀表板可查看成員自評狀態與分數對照

- **v3.0.0**（2026-12）：團隊學習版
  - 團隊帳號系統（Email + PIN）
  - 雲端進度同步
  - 主管追蹤儀表板
  - RBAC 權限控制
  - CSV 匯出

- **v2.0.0**（2026-12）：完整課程版
  - 4 分頁架構（闖關、課程、指引寶典、能力自評）
  - 15 個子單元完整教學內容
  - 25 題情境題庫
  - 完整 115v4.0 指引寶典
  - 雙自評系統（12 項 + 5 面向）
  - 10 枚徽章系統
  - v1→v2 存檔自動遷移
