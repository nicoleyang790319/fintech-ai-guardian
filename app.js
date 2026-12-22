/**
 * Fintech AI 守護者 v3 - 主應用程式
 * Team Learning & Manager Tracking Edition
 * CC-BY ADI、AIF
 */

(function() {
  'use strict';

  // ========== 狀態管理 ==========
  const state = {
    currentTab: 'challenge',
    currentStage: null,
    currentUnit: null,
    currentQuiz: null,
    quizIndex: 0,
    hearts: 3,
    combo: 0,
    isAnswered: false,
    stageFirstAttempts: {},
    
    // 存檔資料
    xp: 0,
    level: 1,
    completedUnits: [],
    completedStages: [],
    earnedBadges: [],
    abilityScores: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    dimensionScores: { tech: 0, problem: 0, integration: 0, data: 0, collab: 0 },
    draftRadarScores: [null, null, null, null, null, null, null, null, null, null, null, null],
    draftAssessment5d: { tech: null, problem: null, integration: null, data: null, collab: null },
    answeredQuestions: {},
    stageAttempts: {},
    
    // v3: 團隊功能
    user: null,
    squadOptions: ['Fintech QA', 'Core QA', 'Growth QA', 'Platform QA'],
    syncStatus: 'idle', // 'idle' | 'syncing' | 'synced' | 'error'
    pendingQuizAttempts: [],
    syncDebounceTimer: null,
    
    // v3.1: 認證狀態
    authChecked: false,

    // v3.2: 兩輪自評
    assessments: null,
    requiresRound1: false
  };

  const EMPTY_RADAR = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  const EMPTY_DRAFT_RADAR = [null, null, null, null, null, null, null, null, null, null, null, null];
  const EMPTY_DIMS = { tech: 0, problem: 0, integration: 0, data: 0, collab: 0 };
  const EMPTY_DRAFT_DIMS = { tech: null, problem: null, integration: null, data: null, collab: null };
  const DIM_KEYS = ['tech', 'problem', 'integration', 'data', 'collab'];

  // ========== DOM 快取 ==========
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  // ========== 初始化 ==========
  async function init() {
    // 先顯示載入中畫面，直到認證檢查完成
    renderLoadingScreen();
    
    // 檢查登入狀態
    await checkAuthStatus();
    
    // 若未登入，顯示登入閘門
    if (!state.user) {
      renderLoginGate();
      return;
    }
    
    // 已登入：初始化完整應用程式
    initializeFullApp();
  }
  
  function initializeFullApp() {
    loadSaveData();
    renderApp();
  }
  
  function renderApp() {
    const container = $('.app-container');
    container.innerHTML = '';
    
    renderTopNav();
    renderBottomTabs();
    renderAllPages();
    renderOnboardingBanner();
    switchTab(state.requiresRound1 ? 'assessment' : 'challenge');
    setupEventListeners();
  }

  function renderOnboardingBanner() {
    const existing = $('#onboarding-banner');
    if (existing) existing.remove();
    const container = $('.app-container');
    if (container) container.classList.toggle('has-onboarding-banner', !!(state.user && state.requiresRound1));
    if (!state.user || !state.requiresRound1) return;

    const banner = document.createElement('div');
    banner.id = 'onboarding-banner';
    banner.className = 'onboarding-banner';
    banner.innerHTML = `
      <div class="onboarding-banner__icon">📝</div>
      <div class="onboarding-banner__text">
        首次加入請先完成第 1 次能力自評表，送出後即鎖定存檔並解鎖所有學習與闖關功能。
      </div>
    `;
    const main = $('.main-content');
    if (main) {
      main.insertBefore(banner, main.firstChild);
    } else {
      $('.app-container').appendChild(banner);
    }
  }
  
  function renderLoadingScreen() {
    const container = $('.app-container');
    container.innerHTML = `
      <div class="auth-loading">
        <div class="auth-loading__spinner"></div>
        <div class="auth-loading__text">載入中...</div>
      </div>
    `;
  }

  // ========== v3: 雲端認證 ==========
  async function checkAuthStatus() {
    try {
      const response = await fetch('/api/auth/me', { credentials: 'include' });
      const data = await response.json();
      
      state.authChecked = true;
      
      if (data.user) {
        state.user = data.user;
        state.squadOptions = data.squadOptions || state.squadOptions;
        applyAssessmentSummary(data);
        
        // 合併雲端進度與本地進度
        if (data.progress) {
          mergeCloudProgress(data.progress);
        }
      } else {
        state.user = null;
        state.assessments = null;
        state.requiresRound1 = false;
        state.squadOptions = data.squadOptions || state.squadOptions;
      }
    } catch (e) {
      console.log('離線模式或 API 未設定');
      state.authChecked = true;
      state.user = null;
    }
  }
  
  // ========== v3.1: 全頁面登入閘門 ==========
  function renderLoginGate() {
    const container = $('.app-container');
    container.innerHTML = `
      <div class="login-gate">
        <div class="login-gate__card">
          <div class="login-gate__header">
            <div class="login-gate__logo">
              <span class="login-gate__logo-icon">🛡️</span>
              <div>
                <div class="login-gate__logo-text">Fintech AI 守護者</div>
                <div class="login-gate__logo-subtitle">金融科技 AI 人才培育平台</div>
              </div>
            </div>
          </div>
          
          <div class="login-gate__notice">
            <span class="login-gate__notice-icon">ℹ️</span>
            <span>所有學習功能與能力自評皆需登入後使用，以便同步您的學習進度至團隊帳戶。</span>
          </div>
          
          <div class="auth-tabs">
            <button class="auth-tab active" data-tab="login" onclick="app.switchAuthTab('login')">登入</button>
            <button class="auth-tab" data-tab="register" onclick="app.switchAuthTab('register')">首次加入</button>
          </div>
          
          <form id="auth-login" class="auth-form active" novalidate>
            <div class="form-group">
              <label for="login-email">Email</label>
              <input type="email" id="login-email" name="email" placeholder="your@email.com" autocomplete="email">
            </div>
            <div class="form-group">
              <label for="login-pin">PIN 碼</label>
              <input type="password" id="login-pin" name="pin" placeholder="4-8 位數字" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="current-password">
            </div>
            <div id="login-error" class="form-error"></div>
            <button type="submit" class="btn btn--primary btn--block">登入</button>
          </form>
          
          <form id="auth-register" class="auth-form" novalidate>
            <div class="form-group">
              <label for="register-invite">團隊邀請碼</label>
              <input type="text" id="register-invite" name="invite" placeholder="請向團隊管理員索取邀請碼">
            </div>
            <div class="form-group">
              <label for="register-name">姓名</label>
              <input type="text" id="register-name" name="name" placeholder="您的姓名" autocomplete="name">
            </div>
            <div class="form-group">
              <label for="register-email">Email</label>
              <input type="email" id="register-email" name="email" placeholder="your@email.com" autocomplete="email">
            </div>
            <div class="form-group">
              <label for="register-squad">所屬小組</label>
              <select id="register-squad" name="squad">
                ${state.squadOptions.map(s => `<option value="${s}">${s}</option>`).join('')}
                <option value="__other__">其他（自訂）</option>
              </select>
              <input type="text" id="register-squad-custom" name="squadCustom" placeholder="輸入自訂小組名稱" style="display: none; margin-top: 0.5rem;">
            </div>
            <div class="form-group">
              <label for="register-pin">自設 PIN 碼（4-8 位數字）</label>
              <input type="password" id="register-pin" name="pin" placeholder="請設定 4-8 位數字 PIN 碼" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="new-password">
            </div>
            <div id="register-error" class="form-error"></div>
            <button type="submit" class="btn btn--primary btn--block">加入團隊</button>
          </form>
        </div>
        
        <footer class="login-gate__footer">
          <p>CC-BY　<a href="https://www.adi.gov.tw/" target="_blank" rel="noopener">ADI</a>、<a href="https://aif.tw/" target="_blank" rel="noopener">AIF</a></p>
        </footer>
      </div>
    `;
    
    // 監聽小組選擇變化
    const loginForm = $('#auth-login');
    const registerForm = $('#auth-register');
    if (loginForm) {
      loginForm.addEventListener('submit', (event) => {
        event.preventDefault();
        handleLogin();
      });
    }
    if (registerForm) {
      registerForm.addEventListener('submit', (event) => {
        event.preventDefault();
        handleRegister();
      });
    }

    const squadSelect = $('#register-squad');
    const squadCustom = $('#register-squad-custom');
    if (squadSelect && squadCustom) {
      squadSelect.addEventListener('change', () => {
        squadCustom.style.display = squadSelect.value === '__other__' ? 'block' : 'none';
      });
    }
  }

  function mergeCloudProgress(cloudProgress) {
    // 保留較高的 XP
    if (cloudProgress.xp > state.xp) {
      state.xp = cloudProgress.xp;
      state.level = cloudProgress.level || calculateLevel(state.xp);
    }
    
    // 合併已完成單元（取聯集）
    if (cloudProgress.completedUnits) {
      const localUnits = new Set(state.completedUnits);
      cloudProgress.completedUnits.forEach(u => localUnits.add(u));
      state.completedUnits = Array.from(localUnits);
    }
    
    // 合併徽章（取聯集）
    if (cloudProgress.badges) {
      const localBadges = new Set(state.earnedBadges);
      cloudProgress.badges.forEach(b => localBadges.add(b));
      state.earnedBadges = Array.from(localBadges);
    }
    
    // 保留最佳關卡分數
    if (cloudProgress.stageScores) {
      Object.entries(cloudProgress.stageScores).forEach(([stageId, score]) => {
        if (!state.stageAttempts[stageId] || score > (state.stageAttempts[stageId].bestScore || 0)) {
          state.stageAttempts[stageId] = state.stageAttempts[stageId] || {};
          state.stageAttempts[stageId].bestScore = score;
        }
      });
    }
    
    // 僅在已送出正式自評後，才套用雲端分數
    if (state.assessments && (state.assessments.round2 || state.assessments.round1)) {
      const latest = state.assessments.round2 || state.assessments.round1;
      if (latest.radarScores && latest.radarScores.length === 12) {
        state.abilityScores = latest.radarScores;
      }
      if (latest.assessment5d) {
        state.dimensionScores = { ...EMPTY_DIMS, ...latest.assessment5d };
      }
    }
    
    // 完整狀態覆蓋（如果雲端更新）
    if (cloudProgress.fullState && Object.keys(cloudProgress.fullState).length > 0) {
      if (cloudProgress.fullState.answeredQuestions) {
        Object.assign(state.answeredQuestions, cloudProgress.fullState.answeredQuestions);
      }
    }
    
    // 重算已過關
    GAME_DATA.STAGES.forEach(stage => {
      const unitsInStage = stage.units;
      const allRead = unitsInStage.every(u => state.completedUnits.includes(u));
      if (allRead && !state.completedStages.includes(stage.id)) {
        // 檢查是否有 quiz 分數
        if (state.stageAttempts[stage.id] && state.stageAttempts[stage.id].bestScore) {
          state.completedStages.push(stage.id);
        }
      }
    });
    
    saveData();
  }

  async function syncToCloud() {
    if (!state.user) return;
    
    state.syncStatus = 'syncing';
    updateSyncIndicator();
    
    try {
      const payload = {
        xp: state.xp,
        level: state.level,
        completedUnits: state.completedUnits,
        stageScores: Object.fromEntries(
          Object.entries(state.stageAttempts).map(([k, v]) => [k, v.bestScore || 0])
        ),
        badges: state.earnedBadges,
        radarScores: state.abilityScores,
        assessment5d: state.dimensionScores,
        fullState: {
          answeredQuestions: state.answeredQuestions,
          stageAttempts: state.stageAttempts
        },
        quizAttempts: state.pendingQuizAttempts
      };
      
      const response = await fetch('/api/progress', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload)
      });
      
      if (response.ok) {
        state.syncStatus = 'synced';
        state.pendingQuizAttempts = [];
      } else {
        state.syncStatus = 'error';
      }
    } catch (e) {
      state.syncStatus = 'error';
    }
    
    updateSyncIndicator();
  }

  function debounceSyncToCloud() {
    if (state.syncDebounceTimer) {
      clearTimeout(state.syncDebounceTimer);
    }
    state.syncDebounceTimer = setTimeout(() => {
      syncToCloud();
    }, 2000);
  }

  function updateSyncIndicator() {
    const indicator = $('#sync-indicator');
    if (!indicator) return;
    
    if (!state.user) {
      indicator.style.display = 'none';
      return;
    }
    
    indicator.style.display = 'inline-flex';
    
    switch (state.syncStatus) {
      case 'syncing':
        indicator.innerHTML = '<span class="sync-icon spinning">↻</span> 同步中';
        indicator.className = 'sync-indicator syncing';
        break;
      case 'synced':
        indicator.innerHTML = '<span class="sync-icon">✓</span> 已同步';
        indicator.className = 'sync-indicator synced';
        break;
      case 'error':
        indicator.innerHTML = '<span class="sync-icon">!</span> 同步失敗';
        indicator.className = 'sync-indicator error';
        break;
      default:
        indicator.innerHTML = '';
        indicator.className = 'sync-indicator';
    }
  }

  // ========== localStorage 管理 ==========
  function loadSaveData() {
    const preserved = {
      user: state.user,
      squadOptions: state.squadOptions,
      authChecked: state.authChecked,
      assessments: state.assessments,
      requiresRound1: state.requiresRound1,
      currentTab: state.currentTab,
      syncStatus: state.syncStatus,
      pendingQuizAttempts: state.pendingQuizAttempts
    };

    const v2Data = localStorage.getItem(GAME_DATA.STORAGE_KEY);
    const v1Data = localStorage.getItem(GAME_DATA.STORAGE_KEY_V1);

    if (v2Data) {
      try {
        const saved = JSON.parse(v2Data);
        Object.assign(state, saved);
      } catch (e) {
        console.error('Failed to load v2 save data:', e);
      }
    } else if (v1Data) {
      try {
        const v1 = JSON.parse(v1Data);
        state.xp = v1.xp || 0;
        state.level = v1.level || 1;
        state.completedStages = v1.completedStages || [];
        state.earnedBadges = v1.earnedBadges || [];
        saveData();
        console.log('Migrated from v1 to v2');
      } catch (e) {
        console.error('Failed to migrate v1 data:', e);
      }
    }

    Object.assign(state, preserved);
    applySubmittedScoresToState();
    state.level = calculateLevel(state.xp);
  }

  function applyAssessmentSummary(data) {
    const summary = data?.assessments || null;
    state.assessments = summary;
    state.requiresRound1 = summary ? !!summary.requiresRound1 : !!data?.requiresRound1;
    applySubmittedScoresToState();
  }

  function applySubmittedScoresToState() {
    const latest = state.assessments?.round2 || state.assessments?.round1;
    if (latest) {
      state.abilityScores = Array.isArray(latest.radarScores) ? [...latest.radarScores] : [...EMPTY_RADAR];
      state.dimensionScores = { ...EMPTY_DIMS, ...(latest.assessment5d || {}) };
    } else {
      state.abilityScores = [...EMPTY_RADAR];
      state.dimensionScores = { ...EMPTY_DIMS };
    }
  }

  function resetAssessmentDraft() {
    state.draftRadarScores = [...EMPTY_DRAFT_RADAR];
    state.draftAssessment5d = { ...EMPTY_DRAFT_DIMS };
  }

  function formatTaipeiDateTime(iso) {
    if (!iso) return '-';
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleString('zh-TW', {
      timeZone: 'Asia/Taipei',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  }

  function formatTaipeiDate(iso) {
    if (!iso) return '';
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('zh-TW', { timeZone: 'Asia/Taipei' });
  }

  function averageOf(values) {
    if (!values || values.length === 0) return null;
    const sum = values.reduce((acc, v) => acc + Number(v || 0), 0);
    return Math.round((sum / values.length) * 10) / 10;
  }

  function saveData() {
    const saveObj = {
      xp: state.xp,
      level: state.level,
      completedUnits: state.completedUnits,
      completedStages: state.completedStages,
      earnedBadges: state.earnedBadges,
      abilityScores: state.abilityScores,
      dimensionScores: state.dimensionScores,
      answeredQuestions: state.answeredQuestions,
      stageAttempts: state.stageAttempts
    };
    localStorage.setItem(GAME_DATA.STORAGE_KEY, JSON.stringify(saveObj));
    
    // v3: 同步到雲端
    if (state.user) {
      debounceSyncToCloud();
    }
  }

  // ========== 等級計算 ==========
  function calculateLevel(xp) {
    const levels = GAME_DATA.LEVELS;
    for (let i = levels.length - 1; i >= 0; i--) {
      if (xp >= levels[i].minXP) return levels[i].level;
    }
    return 1;
  }

  function getLevelInfo(level) {
    return GAME_DATA.LEVELS.find(l => l.level === level) || GAME_DATA.LEVELS[0];
  }

  // ========== XP 與徽章 ==========
  function addXP(amount, reason) {
    const oldLevel = state.level;
    state.xp += amount;
    state.level = calculateLevel(state.xp);
    saveData();
    
    showXPPopup(`+${amount} XP`);
    updateTopNav();
    
    if (state.level > oldLevel) {
      showLevelUp(state.level);
    }
  }

  function showXPPopup(text) {
    const popup = document.createElement('div');
    popup.className = 'xp-popup';
    popup.textContent = text;
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 1000);
  }

  function showLevelUp(level) {
    const info = getLevelInfo(level);
    const overlay = document.createElement('div');
    overlay.className = 'level-up-overlay';
    overlay.innerHTML = `
      <div class="level-up-card">
        <div class="level-up-card__emoji">${info.emoji}</div>
        <div class="level-up-card__title">升級了！</div>
        <div class="level-up-card__level">Lv.${level} ${info.name}</div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', () => overlay.remove());
    setTimeout(() => overlay.remove(), 3000);
  }

  function checkBadges() {
    const badges = [];
    
    if (state.completedUnits.length >= 15 && !state.earnedBadges.includes('reader')) {
      badges.push({ id: 'reader', ...GAME_DATA.EXTRA_BADGES.find(b => b.id === 'reader') });
    }
    
    const guideQuestions = GAME_DATA.QUESTIONS.filter(q => q.unit === 'GUIDE');
    const allGuideCorrect = guideQuestions.every(q => state.answeredQuestions[q.id] === true);
    if (allGuideCorrect && guideQuestions.length > 0 && !state.earnedBadges.includes('expert')) {
      badges.push({ id: 'expert', ...GAME_DATA.EXTRA_BADGES.find(b => b.id === 'expert') });
    }
    
    [2, 3, 4].forEach(stageId => {
      const badgeMap = { 2: 'data_guard', 3: 'verify', 4: 'accountable' };
      const badgeId = badgeMap[stageId];
      if (state.stageAttempts[stageId] && state.stageAttempts[stageId].firstTryPerfect && !state.earnedBadges.includes(badgeId)) {
        badges.push({ id: badgeId, ...GAME_DATA.EXTRA_BADGES.find(b => b.id === badgeId) });
      }
    });
    
    const allDimensionsFilled = Object.values(state.dimensionScores).every(v => v > 0);
    if (allDimensionsFilled && !state.earnedBadges.includes('assessor')) {
      badges.push({ id: 'assessor', ...GAME_DATA.EXTRA_BADGES.find(b => b.id === 'assessor') });
    }
    
    badges.forEach(badge => {
      if (!state.earnedBadges.includes(badge.id)) {
        state.earnedBadges.push(badge.id);
        showBadgeEarned(badge);
      }
    });
    
    saveData();
  }

  function showBadgeEarned(badge) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal">
        <div class="modal__header">
          <h2 class="modal__title">獲得徽章！</h2>
        </div>
        <div class="modal__body" style="text-align: center;">
          <div style="font-size: 4rem; margin-bottom: 1rem;">${badge.emoji}</div>
          <div style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">${badge.name}</div>
          <div style="color: var(--text-secondary);">${badge.condition}</div>
        </div>
        <div class="modal__footer">
          <button class="btn btn--primary btn--block" onclick="this.closest('.modal-overlay').remove()">太棒了！</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  // ========== 渲染頂部導覽 ==========
  function renderTopNav() {
    const info = getLevelInfo(state.level);
    
    const nav = document.createElement('header');
    nav.className = 'top-nav';
    nav.innerHTML = `
      <div class="top-nav__logo">
        <span class="top-nav__logo-icon">🛡️</span>
        <span class="top-nav__logo-text">AI 守護者</span>
      </div>
      <div class="top-nav__right">
        <div id="sync-indicator" class="sync-indicator" style="display: none;"></div>
        <div class="top-nav__status">
          <div class="status-item">
            <span>${info.emoji}</span>
            <span class="status-item__value">Lv.${state.level}</span>
          </div>
          <div class="status-item">
            <span>⭐</span>
            <span class="status-item__value" id="xp-display">${state.xp}</span>
          </div>
        </div>
        <a href="/istqb.html" class="istqb-link ${state.requiresRound1 ? 'istqb-link--locked' : ''}" title="ISTQB CT-GenAI v1.1" onclick="return app.guardIstqbLink(event)">
          <span>🎓</span>
          <span class="istqb-link__text">ISTQB</span>
        </a>
        <button class="auth-btn" id="auth-btn" onclick="app.showAuthModal()">
          ${state.user ? `<span class="auth-btn__avatar">${state.user.name.charAt(0)}</span>` : '登入'}
        </button>
      </div>
    `;
    const container = $('.app-container');
    container.prepend(nav);
  }

  function updateTopNav() {
    const xpDisplay = $('#xp-display');
    if (xpDisplay) xpDisplay.textContent = state.xp;
    
    const authBtn = $('#auth-btn');
    if (authBtn) {
      if (state.user) {
        authBtn.innerHTML = `<span class="auth-btn__avatar">${state.user.name.charAt(0)}</span>`;
        authBtn.title = `${state.user.name} (${state.user.squad})`;
      } else {
        authBtn.innerHTML = '登入';
        authBtn.title = '登入 / 加入團隊';
      }
    }
    
    updateSyncIndicator();
  }

  // ========== v3: 認證彈窗 ==========
  function showAuthModal() {
    // 因為現在所有功能都需要登入，點擊 auth-btn 只會顯示使用者資料
    // 如果用戶未登入（不應該發生，因為會被導向登入閘門），就重新渲染登入閘門
    if (state.user) {
      showUserProfileModal();
    } else {
      renderLoginGate();
    }
  }

  function showUserProfileModal() {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'profile-modal';
    overlay.innerHTML = `
      <div class="modal">
        <div class="modal__header">
          <h2 class="modal__title">個人資訊</h2>
          <button class="modal__close" onclick="document.getElementById('profile-modal').remove()">&times;</button>
        </div>
        <div class="modal__body">
          <div class="profile-info">
            <div class="profile-avatar">${state.user.name.charAt(0)}</div>
            <div class="profile-details">
              <div class="profile-name">${state.user.name}</div>
              <div class="profile-email">${state.user.email}</div>
              <div class="profile-squad">
                <span class="squad-badge">${state.user.squad}</span>
                ${state.user.role !== 'member' ? `<span class="role-badge role-badge--${state.user.role}">${state.user.role === 'admin' ? '管理員' : '組長'}</span>` : ''}
              </div>
            </div>
          </div>
          <div class="profile-stats">
            <div class="profile-stat">
              <div class="profile-stat__value">${state.xp}</div>
              <div class="profile-stat__label">XP</div>
            </div>
            <div class="profile-stat">
              <div class="profile-stat__value">${state.completedUnits.length}/15</div>
              <div class="profile-stat__label">單元</div>
            </div>
            <div class="profile-stat">
              <div class="profile-stat__value">${state.earnedBadges.length}/10</div>
              <div class="profile-stat__label">徽章</div>
            </div>
          </div>
        </div>
        <div class="modal__footer">
          <button class="btn btn--secondary" onclick="app.handleLogout()">登出</button>
          <button class="btn btn--primary" onclick="document.getElementById('profile-modal').remove()">關閉</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  function switchAuthTab(tab) {
    $$('.auth-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    $$('.auth-form').forEach(f => f.classList.toggle('active', f.id === `auth-${tab}`));
  }

  async function handleLogin() {
    const email = $('#login-email').value.trim();
    const pin = $('#login-pin').value;
    const errorEl = $('#login-error');
    
    errorEl.textContent = '';
    
    if (!email || !pin) {
      errorEl.textContent = '請輸入 Email 和 PIN 碼';
      return;
    }
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, pin })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        errorEl.textContent = data.error || '登入失敗';
        return;
      }
      
      state.user = data.user;
      state.squadOptions = data.squadOptions || state.squadOptions;
      applyAssessmentSummary(data);
      
      if (data.progress) {
        mergeCloudProgress(data.progress);
      }
      
      // 關閉彈窗（如果有）
      const authModal = document.getElementById('auth-modal');
      if (authModal) {
        authModal.remove();
        updateTopNav();
        updateBottomTabs();
        syncToCloud();
      } else {
        // 從登入閘門進入：初始化完整應用程式
        initializeFullApp();
        syncToCloud();
      }
      
    } catch (e) {
      errorEl.textContent = '網路錯誤，請稍後再試';
    }
  }

  async function handleRegister() {
    const inviteCode = $('#register-invite').value.trim();
    const name = $('#register-name').value.trim();
    const email = $('#register-email').value.trim();
    const squadSelect = $('#register-squad');
    const squadCustom = $('#register-squad-custom').value.trim();
    const squad = squadSelect.value === '__other__' ? squadCustom : squadSelect.value;
    const pin = $('#register-pin').value;
    const errorEl = $('#register-error');
    
    errorEl.textContent = '';
    
    if (!inviteCode) {
      errorEl.textContent = '請輸入邀請碼';
      return;
    }
    if (!name) {
      errorEl.textContent = '請輸入姓名';
      return;
    }
    if (!email) {
      errorEl.textContent = '請輸入 Email';
      return;
    }
    if (!squad) {
      errorEl.textContent = '請選擇或輸入所屬小組';
      return;
    }
    if (!pin || !/^\d{4,8}$/.test(pin)) {
      errorEl.textContent = 'PIN 碼必須為 4-8 位數字';
      return;
    }
    
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ inviteCode, name, email, squad, pin })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        errorEl.textContent = data.error || '註冊失敗';
        return;
      }
      
      state.user = data.user;
      state.squadOptions = data.squadOptions || state.squadOptions;
      applyAssessmentSummary(data);
      resetAssessmentDraft();
      
      // 關閉彈窗（如果有）
      const authModal = document.getElementById('auth-modal');
      if (authModal) {
        authModal.remove();
        updateTopNav();
        updateBottomTabs();
        syncToCloud();
      } else {
        // 從登入閘門進入：初始化完整應用程式
        initializeFullApp();
        syncToCloud();
      }
      
    } catch (e) {
      errorEl.textContent = '網路錯誤，請稍後再試';
    }
  }

  async function handleLogout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } catch (e) {}
    
    // 清除使用者狀態
    state.user = null;
    
    // 清除所有本地進度和自評資料，避免資料外洩給下一位使用者
    state.xp = 0;
    state.level = 1;
    state.completedUnits = [];
    state.completedStages = [];
    state.earnedBadges = [];
    state.abilityScores = [...EMPTY_RADAR];
    state.dimensionScores = { ...EMPTY_DIMS };
    resetAssessmentDraft();
    state.assessments = null;
    state.requiresRound1 = false;
    state.answeredQuestions = {};
    state.stageAttempts = {};
    state.stageFirstAttempts = {};
    state.pendingQuizAttempts = [];
    state.syncStatus = 'idle';
    state.currentTab = 'challenge';
    state.currentStage = null;
    state.currentUnit = null;
    state.currentQuiz = null;
    
    // 清除 localStorage 中的快取（包含舊版資料）
    try {
      localStorage.removeItem(GAME_DATA.STORAGE_KEY);
      localStorage.removeItem(GAME_DATA.STORAGE_KEY_V1);
    } catch (e) {}
    
    // 關閉任何打開的彈窗
    const profileModal = document.getElementById('profile-modal');
    if (profileModal) profileModal.remove();
    
    // 返回登入閘門
    renderLoginGate();
  }

  // ========== 渲染底部分頁 ==========
  function renderBottomTabs() {
    const tabs = document.createElement('nav');
    tabs.className = 'bottom-tabs';
    tabs.id = 'bottom-tabs';
    tabs.innerHTML = getBottomTabsHTML();
    const container = $('.app-container');
    container.appendChild(tabs);
  }

  function getBottomTabsHTML() {
    const showDashboard = state.user && (state.user.role === 'admin' || state.user.role === 'lead');
    
    return `
      <button class="tab-btn ${state.requiresRound1 ? 'tab-btn--locked' : 'active'}" data-tab="challenge" ${state.requiresRound1 ? 'disabled' : ''}>
        <span class="tab-btn__icon">🏠</span>
        <span class="tab-btn__label">闖關</span>
      </button>
      <button class="tab-btn ${state.requiresRound1 ? 'tab-btn--locked' : ''}" data-tab="curriculum" ${state.requiresRound1 ? 'disabled' : ''}>
        <span class="tab-btn__icon">📖</span>
        <span class="tab-btn__label">課程</span>
      </button>
      <button class="tab-btn ${state.requiresRound1 ? 'tab-btn--locked' : ''}" data-tab="guide" ${state.requiresRound1 ? 'disabled' : ''}>
        <span class="tab-btn__icon">📚</span>
        <span class="tab-btn__label">寶典</span>
      </button>
      <button class="tab-btn ${state.requiresRound1 ? 'active' : ''}" data-tab="assessment">
        <span class="tab-btn__icon">📊</span>
        <span class="tab-btn__label">自評</span>
      </button>
      ${showDashboard ? `
      <button class="tab-btn ${state.requiresRound1 ? 'tab-btn--locked' : ''}" data-tab="dashboard" ${state.requiresRound1 ? 'disabled' : ''}>
        <span class="tab-btn__icon">📈</span>
        <span class="tab-btn__label">團隊</span>
      </button>
      ` : ''}
    `;
  }

  function updateBottomTabs() {
    const tabs = $('#bottom-tabs');
    if (tabs) {
      tabs.innerHTML = getBottomTabsHTML();
      $$('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === state.currentTab);
      });
    }
    
    // 確保 dashboard 頁面存在
    if (!$('#page-dashboard')) {
      const main = $('.main-content');
      const dashboardPage = document.createElement('div');
      dashboardPage.id = 'page-dashboard';
      dashboardPage.className = 'page';
      main.insertBefore(dashboardPage, $('.app-footer'));
    }
  }

  // ========== 分頁切換 ==========
  function guardIstqbLink(event) {
    if (state.requiresRound1) {
      event.preventDefault();
      switchTab('assessment');
      return false;
    }
    return true;
  }

  function switchTab(tabId) {
    if (state.requiresRound1 && tabId !== 'assessment') {
      tabId = 'assessment';
    }

    state.currentTab = tabId;
    state.currentStage = null;
    state.currentUnit = null;
    state.currentQuiz = null;
    
    $$('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    
    $$('.page').forEach(page => {
      page.classList.toggle('active', page.id === `page-${tabId}`);
    });
    
    if (tabId === 'challenge') renderChallengePage();
    if (tabId === 'curriculum') renderCurriculumPage();
    if (tabId === 'guide') renderGuidePage();
    if (tabId === 'assessment') renderAssessmentPage();
    if (tabId === 'dashboard') renderDashboardPage();
  }

  // ========== 渲染所有頁面容器 ==========
  function renderAllPages() {
    const container = $('.app-container');
    const main = document.createElement('main');
    main.className = 'main-content';
    main.innerHTML = `
      <div id="page-challenge" class="page active"></div>
      <div id="page-curriculum" class="page"></div>
      <div id="page-guide" class="page"></div>
      <div id="page-assessment" class="page"></div>
      <div id="page-dashboard" class="page"></div>
    `;
    
    const footer = document.createElement('footer');
    footer.className = 'app-footer';
    footer.innerHTML = `
      <p>CC-BY　<a href="https://www.adi.gov.tw/" target="_blank" rel="noopener">ADI</a>、<a href="https://aif.tw/" target="_blank" rel="noopener">AIF</a></p>
      <p>題目與觀念取材自數位發展部數位產業署《AI 產業人才認定指引 115v4.0》與附表《AI 產業人才賦能範本教材》</p>
    `;
    
    container.insertBefore(main, $('.bottom-tabs'));
    main.appendChild(footer);
  }

  // ========== v3: 團隊追蹤儀表板 ==========
  async function renderDashboardPage() {
    const page = $('#page-dashboard');
    if (!page) return;
    
    if (!state.user || (state.user.role !== 'admin' && state.user.role !== 'lead')) {
      page.innerHTML = `
        <div class="dashboard-empty">
          <p>此功能僅供組長或管理員使用</p>
        </div>
      `;
      return;
    }
    
    page.innerHTML = `
      <h2 class="section-title">📈 團隊追蹤</h2>
      <div class="dashboard-loading">
        <div class="loading-spinner"></div>
        <p>載入中...</p>
      </div>
    `;
    
    try {
      const response = await fetch('/api/admin/overview', { credentials: 'include' });
      const data = await response.json();
      
      if (!response.ok) {
        page.innerHTML = `<div class="dashboard-error">${data.error || '載入失敗'}</div>`;
        return;
      }
      
      renderDashboardContent(page, data);
    } catch (e) {
      page.innerHTML = `<div class="dashboard-error">網路錯誤，請稍後再試</div>`;
    }
  }

  function renderDashboardContent(page, data) {
    const { kpis, members, wrongAnswerHeatmap, teamCapabilityAvg, squadBreakdown, currentUserRole, currentUserSquad } = data;
    
    page.innerHTML = `
      <h2 class="section-title">📈 團隊追蹤</h2>
      
      ${currentUserRole === 'admin' && squadBreakdown ? `
      <div class="dashboard-filter">
        <label>篩選小組：</label>
        <select id="squad-filter" onchange="app.filterDashboard()">
          <option value="">全部小組</option>
          ${squadBreakdown.map(s => `<option value="${s.squad}">${s.squad}</option>`).join('')}
        </select>
      </div>
      ` : `
      <div class="dashboard-squad-badge">
        <span class="squad-badge">${currentUserSquad}</span>
      </div>
      `}
      
      <div class="filter-pills">
        <button class="filter-pill active" data-filter="all" onclick="app.filterMembers('all')">全部</button>
        <button class="filter-pill" data-filter="not-started" onclick="app.filterMembers('not-started')">未開始 (${kpis.notStarted})</button>
        <button class="filter-pill" data-filter="lagging" onclick="app.filterMembers('lagging')">進度落後 (${kpis.lagging})</button>
        <button class="filter-pill" data-filter="completed" onclick="app.filterMembers('completed')">已完成課程</button>
      </div>
      
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-card__value">${kpis.totalMembers}</div>
          <div class="kpi-card__label">人數</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card__value">${kpis.avgCompletionPercent}%</div>
          <div class="kpi-card__label">平均完成率</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card__value">${kpis.activeIn7Days}</div>
          <div class="kpi-card__label">近7天活躍</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card__value">${kpis.avgXP}</div>
          <div class="kpi-card__label">平均 XP</div>
        </div>
      </div>

      <div class="kpi-grid kpi-grid--assessments">
        <div class="kpi-card">
          <div class="kpi-card__value">${kpis.round1Completed ?? 0}/${kpis.totalMembers}</div>
          <div class="kpi-card__label">第 1 次自評完成</div>
          <div class="kpi-card__sub">${kpis.round1CompletionRate ?? 0}%</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card__value">${kpis.round2Completed ?? 0}/${kpis.totalMembers}</div>
          <div class="kpi-card__label">第 2 次自評完成</div>
          <div class="kpi-card__sub">${kpis.round2CompletionRate ?? 0}%</div>
        </div>
      </div>
      
      <div class="dashboard-section">
        <h3 class="dashboard-section__title">成員進度</h3>
        <div class="member-table-wrapper">
          <table class="member-table" id="member-table">
            <thead>
              <tr>
                <th onclick="app.sortMembers('name')">姓名</th>
                <th onclick="app.sortMembers('squad')">小組</th>
                <th onclick="app.sortMembers('completedUnitsCount')">單元</th>
                <th onclick="app.sortMembers('xp')">XP</th>
                <th>第 1 次自評</th>
                <th>第 2 次自評</th>
                <th onclick="app.sortMembers('lastActiveAt')">最後活躍</th>
                <th>自評</th>
                ${currentUserRole === 'admin' ? '<th>操作</th>' : ''}
              </tr>
            </thead>
            <tbody>
              ${members.map(m => renderMemberRow(m, currentUserRole)).join('')}
            </tbody>
          </table>
        </div>
      </div>
      
      <div class="dashboard-section">
        <h3 class="dashboard-section__title">全團隊錯題熱點 Top 5</h3>
        <div class="heatmap-list">
          ${wrongAnswerHeatmap.slice(0, 5).map((h, i) => {
            const question = GAME_DATA.QUESTIONS.find(q => q.id === h.questionId);
            return `
              <div class="heatmap-item">
                <div class="heatmap-item__rank">#${i + 1}</div>
                <div class="heatmap-item__content">
                  <div class="heatmap-item__tag">${question ? question.tag : h.questionId}</div>
                  <div class="heatmap-item__prompt">${question ? question.prompt.slice(0, 50) + '...' : ''}</div>
                </div>
                <div class="heatmap-item__bar">
                  <div class="heatmap-item__bar-fill" style="width: ${h.wrongRate}%"></div>
                  <span class="heatmap-item__rate">${h.wrongRate}%</span>
                </div>
              </div>
            `;
          }).join('') || '<p class="text-muted">尚無資料</p>'}
        </div>
      </div>
      
      ${teamCapabilityAvg.radar && teamCapabilityAvg.radar.length > 0 ? `
      <div class="dashboard-section">
        <h3 class="dashboard-section__title">團隊能力雷達圖平均</h3>
        <div class="radar-container">
          <canvas id="team-radar" width="300" height="300"></canvas>
        </div>
      </div>
      ` : ''}
      
      ${teamCapabilityAvg.assessment5d && Object.keys(teamCapabilityAvg.assessment5d).length > 0 ? `
      <div class="dashboard-section">
        <h3 class="dashboard-section__title">5 面向自評平均</h3>
        <div class="dim-bars">
          ${Object.entries(teamCapabilityAvg.assessment5d).map(([key, value]) => {
            const dimInfo = GAME_DATA.PERSONAL_DIMENSIONS.find(d => d.id === key);
            return `
              <div class="dim-bar">
                <div class="dim-bar__label">${dimInfo ? dimInfo.name : key}</div>
                <div class="dim-bar__track">
                  <div class="dim-bar__fill" style="width: ${(value / 5) * 100}%"></div>
                </div>
                <div class="dim-bar__value">${value.toFixed(1)}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
      ` : ''}
      
      <div class="dashboard-actions">
        <button class="btn btn--primary" onclick="app.exportCSV()">
          一鍵匯出 CSV
        </button>
      </div>
    `;
    
    // 儲存資料供排序和篩選使用
    page.dataset.members = JSON.stringify(members);
    page.dataset.currentUserRole = currentUserRole;
    
    // 繪製團隊雷達圖
    if (teamCapabilityAvg.radar && teamCapabilityAvg.radar.length > 0) {
      setTimeout(() => drawTeamRadar(teamCapabilityAvg.radar), 100);
    }
  }

  function renderMemberRow(m, currentUserRole) {
    const round1 = m.assessments?.round1;
    const round2 = m.assessments?.round2;
    const growth = (round1 && round2 && round1.radarAvg != null && round2.radarAvg != null)
      ? Math.round((round2.radarAvg - round1.radarAvg) * 10) / 10
      : null;

    return `
      <tr data-filter-status="${getFilterStatus(m)}" data-squad="${m.squad}">
        <td>
          <div class="member-name">
            ${m.name}
            ${m.role !== 'member' ? `<span class="role-badge role-badge--${m.role}">${m.role === 'admin' ? '管理' : '組長'}</span>` : ''}
          </div>
                    <div class="member-email">${m.email}</div>
                    <div class="member-assess-mobile">
                      ${renderRound1Badge(round1)}
                      ${renderRound2Badge(round2, m.round2Status)}
                      <button class="btn btn--sm" onclick="app.showMemberAssessmentModal('${m.id}')">查看自評</button>
                    </div>
                  </td>
        <td><span class="squad-badge squad-badge--sm">${m.squad}</span></td>
        <td>${m.completedUnitsCount}/15</td>
        <td>${m.xp}</td>
        <td>${renderRound1Badge(round1)}</td>
        <td>
          ${renderRound2Badge(round2, m.round2Status)}
          ${round2 ? `<div class="assessment-avg">均 ${round2.radarAvg ?? '-'} / ${round2.dim5Avg ?? '-'}${growth != null ? `（${growth > 0 ? '+' : ''}${growth}）` : ''}</div>` : (round1 ? `<div class="assessment-avg">均 ${round1.radarAvg ?? '-'} / ${round1.dim5Avg ?? '-'}</div>` : '')}
        </td>
        <td>${formatLastActive(m.lastActiveAt)}</td>
        <td>
          <button class="btn btn--sm" onclick="app.showMemberAssessmentModal('${m.id}')">查看自評</button>
        </td>
        ${currentUserRole === 'admin' ? `
        <td>
          <button class="btn btn--sm" onclick="app.showAdminUserModal('${m.id}', '${m.name}', '${m.email}', '${m.squad}', '${m.role}')">編輯</button>
        </td>
        ` : ''}
      </tr>
    `;
  }

  function renderRound1Badge(round1) {
    if (round1) {
      return `<span class="assess-badge assess-badge--done">已完成＋${formatTaipeiDate(round1.submittedAt)}</span>`;
    }
    return `<span class="assess-badge assess-badge--missing">未填寫</span>`;
  }

  function renderRound2Badge(round2, round2Status) {
    if (round2) {
      return `<span class="assess-badge assess-badge--done">已完成＋${formatTaipeiDate(round2.submittedAt)}</span>`;
    }
    if (round2Status === 'open') {
      return `<span class="assess-badge assess-badge--open">開放中未填</span>`;
    }
    if (round2Status === 'after_window') {
      return `<span class="assess-badge assess-badge--closed">已結束未填</span>`;
    }
    return `<span class="assess-badge assess-badge--pending">待開放</span>`;
  }

  function showMemberAssessmentModal(userId) {
    const page = $('#page-dashboard');
    const members = JSON.parse(page?.dataset.members || '[]');
    const member = members.find(m => m.id === userId);
    if (!member) return;

    const existing = document.getElementById('member-assessment-modal');
    if (existing) existing.remove();

    const round1 = member.assessments?.round1;
    const round2 = member.assessments?.round2;

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'member-assessment-modal';
    overlay.innerHTML = `
      <div class="modal modal--wide">
        <div class="modal__header">
          <h2 class="modal__title">${member.name} 的自評紀錄</h2>
          <button class="modal__close" onclick="document.getElementById('member-assessment-modal').remove()">&times;</button>
        </div>
        <div class="modal__body">
          ${!round1 ? '<p class="text-muted">此成員尚未完成第 1 次自評。</p>' : renderAssessmentCompareTable(round1, round2)}
        </div>
        <div class="modal__footer">
          <button class="btn btn--primary" onclick="document.getElementById('member-assessment-modal').remove()">關閉</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  function renderAssessmentCompareTable(round1, round2) {
    const radarRows = GAME_DATA.ABILITIES.map((ability, i) => {
      const s1 = round1?.radarScores?.[i];
      const s2 = round2?.radarScores?.[i];
      const delta = (s1 != null && s2 != null) ? s2 - s1 : null;
      return `
        <tr>
          <td>${ability.id}. ${ability.name}</td>
          <td>${s1 ?? '-'}</td>
          <td>${round2 ? (s2 ?? '-') : '—'}</td>
          <td>${delta == null ? '—' : `${delta > 0 ? '+' : ''}${delta}`}</td>
        </tr>
      `;
    }).join('');

    const dimRows = GAME_DATA.PERSONAL_DIMENSIONS.map(dim => {
      const s1 = round1?.assessment5d?.[dim.id];
      const s2 = round2?.assessment5d?.[dim.id];
      const delta = (s1 != null && s2 != null) ? s2 - s1 : null;
      return `
        <tr>
          <td>${dim.name}</td>
          <td>${s1 ?? '-'}</td>
          <td>${round2 ? (s2 ?? '-') : '—'}</td>
          <td>${delta == null ? '—' : `${delta > 0 ? '+' : ''}${delta}`}</td>
        </tr>
      `;
    }).join('');

    return `
      <div class="assessment-compare-meta">
        <div>第 1 次：${round1 ? formatTaipeiDateTime(round1.submittedAt) : '未填寫'}（台北時間）</div>
        <div>第 2 次：${round2 ? formatTaipeiDateTime(round2.submittedAt) : '尚未送出'} ${round2 ? '（台北時間）' : ''}</div>
      </div>
      <h4 class="assessment-compare-title">12 項能力自評（1–4）</h4>
      <div class="member-table-wrapper">
        <table class="member-table assessment-compare-table">
          <thead><tr><th>項目</th><th>第 1 次</th><th>第 2 次</th><th>變化</th></tr></thead>
          <tbody>${radarRows}</tbody>
        </table>
      </div>
      <h4 class="assessment-compare-title">5 大面向自評（1–5）</h4>
      <div class="member-table-wrapper">
        <table class="member-table assessment-compare-table">
          <thead><tr><th>面向</th><th>第 1 次</th><th>第 2 次</th><th>變化</th></tr></thead>
          <tbody>${dimRows}</tbody>
        </table>
      </div>
    `;
  }

  function getFilterStatus(member) {
    if (member.completedUnitsCount === 0 && member.xp === 0) return 'not-started';
    if (member.completedUnitsCount >= 15) return 'completed';
    if (member.completedUnitsCount < 8) return 'lagging';
    return 'in-progress';
  }

  function formatLastActive(dateStr) {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 86400000) return '今天';
    if (diff < 172800000) return '昨天';
    if (diff < 604800000) return `${Math.floor(diff / 86400000)} 天前`;
    return date.toLocaleDateString('zh-TW');
  }

  function filterMembers(filter) {
    $$('.filter-pill').forEach(p => p.classList.toggle('active', p.dataset.filter === filter));
    
    $$('#member-table tbody tr').forEach(row => {
      const status = row.dataset.filterStatus;
      let show = true;
      
      if (filter === 'not-started') show = status === 'not-started';
      else if (filter === 'lagging') show = status === 'lagging';
      else if (filter === 'completed') show = status === 'completed';
      
      row.style.display = show ? '' : 'none';
    });
  }

  async function filterDashboard() {
    const squad = $('#squad-filter')?.value || '';
    const url = squad ? `/api/admin/overview?squad=${encodeURIComponent(squad)}` : '/api/admin/overview';
    
    const page = $('#page-dashboard');
    page.innerHTML = `
      <h2 class="section-title">📈 團隊追蹤</h2>
      <div class="dashboard-loading">
        <div class="loading-spinner"></div>
        <p>載入中...</p>
      </div>
    `;
    
    try {
      const response = await fetch(url, { credentials: 'include' });
      const data = await response.json();
      
      if (!response.ok) {
        page.innerHTML = `<div class="dashboard-error">${data.error || '載入失敗'}</div>`;
        return;
      }
      
      renderDashboardContent(page, data);
      
      // 恢復篩選選項
      if ($('#squad-filter')) {
        $('#squad-filter').value = squad;
      }
    } catch (e) {
      page.innerHTML = `<div class="dashboard-error">網路錯誤，請稍後再試</div>`;
    }
  }

  function sortMembers(field) {
    const page = $('#page-dashboard');
    const members = JSON.parse(page.dataset.members || '[]');
    const currentUserRole = page.dataset.currentUserRole;
    
    members.sort((a, b) => {
      let va = a[field];
      let vb = b[field];
      
      if (field === 'lastActiveAt') {
        va = va ? new Date(va).getTime() : 0;
        vb = vb ? new Date(vb).getTime() : 0;
      }
      
      if (typeof va === 'string') return va.localeCompare(vb);
      return vb - va;
    });
    
    const tbody = $('#member-table tbody');
    tbody.innerHTML = members.map(m => renderMemberRow(m, currentUserRole)).join('');
    
    page.dataset.members = JSON.stringify(members);
  }

  function showAdminUserModal(userId, name, email, squad, role) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'admin-user-modal';
    overlay.innerHTML = `
      <div class="modal">
        <div class="modal__header">
          <h2 class="modal__title">編輯成員</h2>
          <button class="modal__close" onclick="document.getElementById('admin-user-modal').remove()">&times;</button>
        </div>
        <div class="modal__body">
          <div class="profile-info" style="margin-bottom: 1rem;">
            <div class="profile-avatar">${name.charAt(0)}</div>
            <div class="profile-details">
              <div class="profile-name">${name}</div>
              <div class="profile-email">${email}</div>
            </div>
          </div>
          <div class="form-group">
            <label>小組</label>
            <select id="admin-edit-squad">
              ${state.squadOptions.map(s => `<option value="${s}" ${s === squad ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>角色</label>
            <select id="admin-edit-role">
              <option value="member" ${role === 'member' ? 'selected' : ''}>成員</option>
              <option value="lead" ${role === 'lead' ? 'selected' : ''}>組長</option>
              <option value="admin" ${role === 'admin' ? 'selected' : ''}>管理員</option>
            </select>
          </div>
          <div class="form-group">
            <label>重設 PIN 碼（留空則不變更）</label>
            <input type="text" id="admin-edit-pin" placeholder="4-8 位數字" inputmode="numeric" pattern="[0-9]*" maxlength="8">
          </div>
          <div id="admin-edit-error" class="form-error"></div>
        </div>
        <div class="modal__footer">
          <button class="btn btn--secondary" onclick="document.getElementById('admin-user-modal').remove()">取消</button>
          <button class="btn btn--primary" onclick="app.saveAdminUserEdit('${userId}')">儲存</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  async function saveAdminUserEdit(userId) {
    const squad = $('#admin-edit-squad').value;
    const role = $('#admin-edit-role').value;
    const newPin = $('#admin-edit-pin').value.trim();
    const errorEl = $('#admin-edit-error');
    
    errorEl.textContent = '';
    
    const payload = { squad, role };
    if (newPin) {
      if (!/^\d{4,8}$/.test(newPin)) {
        errorEl.textContent = 'PIN 碼必須為 4-8 位數字';
        return;
      }
      payload.newPin = newPin;
    }
    
    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        errorEl.textContent = data.error || '更新失敗';
        return;
      }
      
      document.getElementById('admin-user-modal').remove();
      renderDashboardPage(); // 重新載入
    } catch (e) {
      errorEl.textContent = '網路錯誤';
    }
  }

  async function exportCSV() {
    const squad = $('#squad-filter')?.value || '';
    const url = squad ? `/api/admin/export.csv?squad=${encodeURIComponent(squad)}` : '/api/admin/export.csv';
    
    try {
      const response = await fetch(url, { credentials: 'include' });
      
      if (!response.ok) {
        alert('匯出失敗');
        return;
      }
      
      const blob = await response.blob();
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `team-progress-${new Date().toISOString().slice(0, 10)}.csv`;
      link.click();
    } catch (e) {
      alert('匯出失敗');
    }
  }

  function drawTeamRadar(scores) {
    const canvas = document.getElementById('team-radar');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 40;
    const numPoints = 12;
    const angleStep = (2 * Math.PI) / numPoints;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 繪製網格
    for (let level = 1; level <= 4; level++) {
      ctx.beginPath();
      for (let i = 0; i < numPoints; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = centerX + (radius * level / 4) * Math.cos(angle);
        const y = centerY + (radius * level / 4) * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
      ctx.stroke();
    }
    
    // 繪製軸線
    for (let i = 0; i < numPoints; i++) {
      const angle = i * angleStep - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle));
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
      ctx.stroke();
    }
    
    // 繪製數據
    ctx.beginPath();
    scores.forEach((score, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const r = (score / 4) * radius;
      const x = centerX + r * Math.cos(angle);
      const y = centerY + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(16, 185, 129, 0.3)';
    ctx.fill();
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // 繪製標籤
    ctx.font = '10px sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'center';
    GAME_DATA.ABILITIES.forEach((ability, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const labelRadius = radius + 25;
      const x = centerX + labelRadius * Math.cos(angle);
      const y = centerY + labelRadius * Math.sin(angle);
      ctx.fillText(ability.short, x, y + 4);
    });
  }

  // ========== 闖關頁面 ==========
  function renderChallengePage() {
    const page = $('#page-challenge');
    
    if (state.currentQuiz) {
      renderQuiz();
      return;
    }
    
    if (state.currentUnit) {
      renderUnitDetail();
      return;
    }
    
    if (state.currentStage) {
      renderStageDetail();
      return;
    }
    
    const completedCount = state.completedStages.length;
    const totalUnits = state.completedUnits.length;
    
    page.innerHTML = `
      <h2 class="section-title">🏠 闖關地圖</h2>
      
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-card__value">${state.xp}</div>
          <div class="stat-card__label">總 XP</div>
        </div>
        <div class="stat-card">
          <div class="stat-card__value">${completedCount}/4</div>
          <div class="stat-card__label">已過關</div>
        </div>
        <div class="stat-card">
          <div class="stat-card__value">${totalUnits}/15</div>
          <div class="stat-card__label">已讀單元</div>
        </div>
        <div class="stat-card">
          <div class="stat-card__value">${state.earnedBadges.length}/10</div>
          <div class="stat-card__label">徽章</div>
        </div>
      </div>
      
      <div class="stage-map" id="stage-map"></div>
      
      <h3 class="section-title" style="margin-top: var(--spacing-xl);">🏆 徽章收藏</h3>
      <div class="badge-grid" id="badge-grid"></div>
    `;
    
    renderStageMap();
    renderBadgeGrid();
  }

  function renderStageMap() {
    const container = $('#stage-map');
    if (!container) return;
    
    container.innerHTML = GAME_DATA.STAGES.map((stage, index) => {
      const isCompleted = state.completedStages.includes(stage.id);
      const isLocked = index > 0 && !state.completedStages.includes(index);
      const unitsInStage = stage.units.length;
      const completedInStage = stage.units.filter(u => state.completedUnits.includes(u)).length;
      
      return `
        <div class="stage-card ${isCompleted ? 'completed' : ''} ${isLocked ? 'locked' : ''}" 
             data-stage="${stage.id}" ${isLocked ? '' : 'onclick="app.openStage(' + stage.id + ')"'}>
          <div class="stage-card__header">
            <span class="stage-card__badge">${stage.badgeEmoji}</span>
            <div class="stage-card__info">
              <div class="stage-card__part">${stage.part}</div>
              <div class="stage-card__title">${stage.title}</div>
            </div>
          </div>
          <div class="progress-bar">
            <div class="progress-bar__fill ${isCompleted ? 'progress-bar__fill--success' : ''}" 
                 style="width: ${(completedInStage / unitsInStage) * 100}%"></div>
          </div>
          <div class="stage-card__status">
            ${isLocked ? '🔒 請先完成上一關' : isCompleted ? '✅ 已過關' : `📖 ${completedInStage}/${unitsInStage} 單元`}
          </div>
        </div>
      `;
    }).join('');
  }

  function renderBadgeGrid() {
    const container = $('#badge-grid');
    if (!container) return;
    
    const allBadges = [...GAME_DATA.MAIN_BADGES, ...GAME_DATA.EXTRA_BADGES];
    
    container.innerHTML = allBadges.map(badge => {
      const isEarned = state.earnedBadges.includes(badge.id) || 
        (badge.stage && state.completedStages.includes(badge.stage));
      
      return `
        <div class="badge-item ${isEarned ? '' : 'locked'}">
          <div class="badge-item__emoji">${badge.emoji}</div>
          <div class="badge-item__name">${badge.name}</div>
          ${badge.condition ? `<div class="badge-item__condition">${badge.condition}</div>` : ''}
        </div>
      `;
    }).join('');
  }

  // ========== 關卡詳情 ==========
  function openStage(stageId) {
    state.currentStage = stageId;
    renderStageDetail();
  }

  function renderStageDetail() {
    const page = $('#page-challenge');
    const stage = GAME_DATA.STAGES.find(s => s.id === state.currentStage);
    if (!stage) return;
    
    const units = CURRICULUM_DATA.units.filter(u => stage.units.includes(u.id));
    const allUnitsRead = units.every(u => state.completedUnits.includes(u.id));
    const questions = GAME_DATA.QUESTIONS.filter(q => q.stageId === stage.id);
    
    page.innerHTML = `
      <button class="back-btn" onclick="app.backToStageMap()">
        ← 返回地圖
      </button>
      
      <div class="card">
        <div class="card__header">
          <span class="card__icon">${stage.badgeEmoji}</span>
          <div>
            <div class="card__title">${stage.part}：${stage.title}</div>
            <div class="card__subtitle">對應能力：${stage.abilityType}</div>
          </div>
        </div>
        <p style="color: var(--text-secondary); margin-bottom: var(--spacing-md);">${stage.objective}</p>
      </div>
      
      <div class="cheat-sheet">
        <div class="cheat-sheet__title">⚡ 30 秒速讀</div>
        <ul class="cheat-sheet__list">
          ${stage.cheat.map(c => `<li>${c}</li>`).join('')}
        </ul>
      </div>
      
      <h3 class="section-title">📖 子單元</h3>
      <div class="unit-list" id="unit-list">
        ${units.map(unit => {
          const isCompleted = state.completedUnits.includes(unit.id);
          return `
            <div class="unit-item ${isCompleted ? 'completed' : ''}" onclick="app.openUnit('${unit.id}')">
              <div class="unit-item__check">${isCompleted ? '✓' : ''}</div>
              <div class="unit-item__content">
                <div class="unit-item__title">${unit.title}</div>
                <div class="unit-item__meta">${unit.source}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      
      <div style="margin-top: var(--spacing-xl);">
        <button class="btn btn--primary btn--block btn--lg" onclick="app.startQuiz(${stage.id})" ${allUnitsRead ? '' : 'style="opacity: 0.7"'}>
          🎯 開始挑戰（${questions.length} 題）
        </button>
        ${!allUnitsRead ? '<p style="text-align: center; font-size: 0.875rem; color: var(--text-muted); margin-top: var(--spacing-sm);">建議先讀完所有單元再挑戰</p>' : ''}
      </div>
    `;
  }

  function backToStageMap() {
    state.currentStage = null;
    state.currentUnit = null;
    state.currentQuiz = null;
    renderChallengePage();
  }

  // ========== 子單元詳情 ==========
  function openUnit(unitId) {
    state.currentUnit = unitId;
    renderUnitDetail();
  }

  function renderUnitDetail() {
    const page = $('#page-challenge');
    const unit = CURRICULUM_DATA.units.find(u => u.id === state.currentUnit);
    if (!unit) return;
    
    const isCompleted = state.completedUnits.includes(unit.id);
    
    page.innerHTML = `
      <button class="back-btn" onclick="app.backToStage()">
        ← 返回關卡
      </button>
      
      <div class="unit-detail">
        <div class="unit-detail__header">
          <span class="unit-detail__ability">${unit.ability}</span>
          <h2 class="unit-detail__title">${unit.title}</h2>
          <div class="unit-detail__source">${unit.source}</div>
        </div>
        
        <div class="unit-detail__section">
          <h3 class="unit-detail__section-title">📌 核心重點</h3>
          <ul class="unit-detail__list">
            ${unit.keyPoints.map(p => `<li>${p}</li>`).join('')}
          </ul>
        </div>
        
        ${unit.formulas.length > 0 ? `
          <div class="unit-detail__section">
            <h3 class="unit-detail__section-title">🔑 關鍵名詞／公式</h3>
            ${unit.formulas.map(f => `<div class="unit-detail__formula">${f}</div>`).join('')}
          </div>
        ` : ''}
        
        ${unit.cases.length > 0 ? `
          <div class="unit-detail__section">
            <h3 class="unit-detail__section-title">📋 真實案例</h3>
            ${unit.cases.map(c => `<div class="unit-detail__case">${c}</div>`).join('')}
          </div>
        ` : ''}
        
        <div class="unit-detail__section">
          <h3 class="unit-detail__section-title">💼 QA／職場反思</h3>
          <div class="unit-detail__reflection">
            <span class="unit-detail__reflection-label">整理</span>
            <p>${unit.qaReflection.replace('【整理】', '')}</p>
          </div>
        </div>
        
        <button class="btn btn--success btn--block btn--lg" onclick="app.completeUnit('${unit.id}')" style="margin-top: var(--spacing-lg);" ${isCompleted ? 'disabled' : ''}>
          ${isCompleted ? '✓ 已讀完' : '✓ 我讀完了 (+20 XP)'}
        </button>
      </div>
    `;
  }

  function completeUnit(unitId) {
    if (!state.completedUnits.includes(unitId)) {
      state.completedUnits.push(unitId);
      addXP(GAME_DATA.XP_READING, '閱讀單元');
      checkBadges();
      renderUnitDetail();
    }
  }

  function backToStage() {
    state.currentUnit = null;
    renderStageDetail();
  }

  // ========== 題目系統 ==========
  function startQuiz(stageId) {
    const questions = GAME_DATA.QUESTIONS.filter(q => q.stageId === stageId);
    state.currentQuiz = shuffleArray([...questions]);
    state.quizIndex = 0;
    state.hearts = GAME_DATA.HEARTS_PER_STAGE;
    state.combo = 0;
    state.isAnswered = false;
    
    if (!state.stageAttempts[stageId]) {
      state.stageAttempts[stageId] = { attempts: 0, firstTryPerfect: true };
    }
    state.stageAttempts[stageId].attempts++;
    state.stageFirstAttempts[stageId] = {};
    
    renderQuiz();
  }

  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function renderQuiz() {
    const page = $('#page-challenge');
    const question = state.currentQuiz[state.quizIndex];
    if (!question) return;
    
    const heartsDisplay = '❤️'.repeat(state.hearts) + '🖤'.repeat(GAME_DATA.HEARTS_PER_STAGE - state.hearts);
    const optionLabels = ['A', 'B', 'C', 'D'];
    
    page.innerHTML = `
      <div class="quiz-container">
        <div class="quiz-header">
          <div class="quiz-progress">第 ${state.quizIndex + 1} / ${state.currentQuiz.length} 題</div>
          <div class="quiz-hearts">${heartsDisplay}</div>
        </div>
        
        ${state.combo > 1 ? `<div style="text-align: center; color: var(--accent); font-weight: 600; margin-bottom: var(--spacing-md);">🔥 Combo x${state.combo}</div>` : ''}
        
        <div class="quiz-question">
          <span class="quiz-question__tag">${question.tag}</span>
          <p class="quiz-question__prompt">${question.prompt}</p>
        </div>
        
        <div class="quiz-options" id="quiz-options">
          ${question.options.map((opt, i) => `
            <button class="quiz-option" data-index="${i}" onclick="app.selectAnswer(${i})">
              <span class="quiz-option__marker">${optionLabels[i]}</span>
              <span class="quiz-option__text">${opt}</span>
            </button>
          `).join('')}
        </div>
        
        <div id="explain-container"></div>
        
        <div id="quiz-actions" style="display: none; margin-top: var(--spacing-lg);">
          <button class="btn btn--primary btn--block" onclick="app.nextQuestion()">
            ${state.quizIndex < state.currentQuiz.length - 1 ? '下一題 →' : '查看結果'}
          </button>
        </div>
      </div>
    `;
  }

  function selectAnswer(index) {
    if (state.isAnswered) return;
    state.isAnswered = true;
    
    const question = state.currentQuiz[state.quizIndex];
    const isCorrect = index === question.answer;
    const stageId = question.stageId;
    
    if (!(question.id in state.stageFirstAttempts[stageId])) {
      state.stageFirstAttempts[stageId][question.id] = isCorrect;
      if (!isCorrect) {
        state.stageAttempts[stageId].firstTryPerfect = false;
      }
    }
    
    // v3: 記錄答題紀錄
    state.pendingQuizAttempts.push({
      stageId: String(stageId),
      questionId: question.id,
      isCorrect: isCorrect,
      selectedIndex: index
    });
    
    const options = $$('.quiz-option');
    options.forEach((opt, i) => {
      opt.disabled = true;
      if (i === question.answer) {
        opt.classList.add('correct');
      } else if (i === index && !isCorrect) {
        opt.classList.add('incorrect');
      }
    });
    
    if (isCorrect) {
      state.combo++;
      let xpGain = GAME_DATA.XP_CORRECT;
      if (state.combo > 1) {
        xpGain += GAME_DATA.XP_COMBO;
      }
      addXP(xpGain, '答對');
      state.answeredQuestions[question.id] = true;
    } else {
      state.combo = 0;
      state.hearts--;
      state.answeredQuestions[question.id] = false;
    }
    
    const explainContainer = $('#explain-container');
    explainContainer.innerHTML = `
      <div class="explain-card ${isCorrect ? '' : 'explain-card--incorrect'}">
        <div class="explain-card__title">
          ${isCorrect ? '✅ 答對了！' : '❌ 翻車復盤'}
        </div>
        <div class="explain-card__content">${question.explain}</div>
      </div>
    `;
    
    $('#quiz-actions').style.display = 'block';
    
    if (state.hearts <= 0) {
      setTimeout(() => showGameOver(), 500);
    }
    
    saveData();
  }

  function nextQuestion() {
    state.quizIndex++;
    state.isAnswered = false;
    
    if (state.quizIndex >= state.currentQuiz.length) {
      completeStage();
    } else {
      renderQuiz();
    }
  }

  function completeStage() {
    const stageId = state.currentQuiz[0].stageId;
    const stage = GAME_DATA.STAGES.find(s => s.id === stageId);
    
    if (!state.completedStages.includes(stageId)) {
      state.completedStages.push(stageId);
      state.earnedBadges.push(GAME_DATA.MAIN_BADGES.find(b => b.stage === stageId).id);
    }
    
    saveData();
    checkBadges();
    
    const page = $('#page-challenge');
    page.innerHTML = `
      <div style="text-align: center; padding: var(--spacing-xl);">
        <div style="font-size: 5rem; margin-bottom: var(--spacing-lg);">${stage.badgeEmoji}</div>
        <h2 style="font-size: 1.5rem; margin-bottom: var(--spacing-md);">恭喜過關！</h2>
        <p style="color: var(--text-secondary); margin-bottom: var(--spacing-md);">你獲得了「${stage.badge}」徽章</p>
        <div class="stats-grid" style="max-width: 300px; margin: 0 auto var(--spacing-xl);">
          <div class="stat-card">
            <div class="stat-card__value">${state.xp}</div>
            <div class="stat-card__label">總 XP</div>
          </div>
          <div class="stat-card">
            <div class="stat-card__value">${state.hearts}/${GAME_DATA.HEARTS_PER_STAGE}</div>
            <div class="stat-card__label">剩餘愛心</div>
          </div>
        </div>
        <button class="btn btn--primary btn--lg" onclick="app.backToStageMap()">
          返回地圖
        </button>
      </div>
    `;
  }

  function showGameOver() {
    const page = $('#page-challenge');
    page.innerHTML = `
      <div style="text-align: center; padding: var(--spacing-xl);">
        <div style="font-size: 5rem; margin-bottom: var(--spacing-lg);">💔</div>
        <h2 style="font-size: 1.5rem; margin-bottom: var(--spacing-md);">愛心用完了</h2>
        <p style="color: var(--text-secondary); margin-bottom: var(--spacing-xl);">別灰心，回去複習一下再來挑戰吧！</p>
        <button class="btn btn--primary btn--lg" onclick="app.backToStageMap()">
          返回地圖
        </button>
      </div>
    `;
    state.currentQuiz = null;
  }

  // ========== 課程頁面 ==========
  function renderCurriculumPage() {
    const page = $('#page-curriculum');
    const totalUnits = CURRICULUM_DATA.units.length;
    const completedCount = state.completedUnits.length;
    
    page.innerHTML = `
      <h2 class="section-title">📖 課程總覽</h2>
      
      <div class="card">
        <div class="card__header">
          <span class="card__icon">📚</span>
          <div>
            <div class="card__title">學習進度</div>
            <div class="card__subtitle">${completedCount} / ${totalUnits} 單元完成</div>
          </div>
        </div>
        <div class="progress-bar">
          <div class="progress-bar__fill progress-bar__fill--success" style="width: ${(completedCount / totalUnits) * 100}%"></div>
        </div>
      </div>
      
      ${GAME_DATA.STAGES.map(stage => {
        const units = CURRICULUM_DATA.units.filter(u => stage.units.includes(u.id));
        return `
          <div class="guide-section">
            <h3 class="guide-section__title">
              ${stage.badgeEmoji} ${stage.part}：${stage.title}
            </h3>
            <div class="unit-list">
              ${units.map(unit => {
                const isCompleted = state.completedUnits.includes(unit.id);
                return `
                  <div class="unit-item ${isCompleted ? 'completed' : ''}" onclick="app.openCurriculumUnit('${unit.id}')">
                    <div class="unit-item__check">${isCompleted ? '✓' : ''}</div>
                    <div class="unit-item__content">
                      <div class="unit-item__title">${unit.title}</div>
                      <div class="unit-item__meta">${unit.ability} · ${unit.source}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('')}
    `;
  }

  function openCurriculumUnit(unitId) {
    state.currentTab = 'challenge';
    state.currentUnit = unitId;
    const unit = CURRICULUM_DATA.units.find(u => u.id === unitId);
    if (unit) {
      state.currentStage = unit.stageId;
    }
    $$('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === 'challenge');
    });
    $$('.page').forEach(page => {
      page.classList.toggle('active', page.id === 'page-challenge');
    });
    renderUnitDetail();
  }

  // ========== 指引寶典頁面 ==========
  function renderGuidePage() {
    const page = $('#page-guide');
    const guide = GUIDE_DATA;
    
    page.innerHTML = `
      <h2 class="section-title">📚 指引寶典（115v4.0）</h2>
      
      <!-- 更新重點 -->
      <div class="guide-section">
        <h3 class="guide-section__title">
          🆕 ${guide.updateHighlights.title}
          <span class="guide-section__source">${guide.updateHighlights.source}</span>
        </h3>
        <div class="card">
          <ul class="unit-detail__list">
            ${guide.updateHighlights.items.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      </div>
      
      <!-- 3 大人才類別 -->
      <div class="guide-section">
        <h3 class="guide-section__title">
          👥 ${guide.talentCategories.title}
          <span class="guide-section__source">${guide.talentCategories.source}</span>
        </h3>
        <div class="accordion" id="talent-accordion">
          ${guide.talentCategories.categories.map((cat, i) => `
            <div class="accordion-item">
              <div class="accordion-header" onclick="app.toggleAccordion(this)">
                <span class="accordion-header__title">${cat.name}</span>
                <span class="accordion-header__icon">▼</span>
              </div>
              <div class="accordion-content">
                <p style="color: var(--primary-light); margin-bottom: var(--spacing-sm);">${cat.summary}</p>
                <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: var(--spacing-sm);"><strong>職責範圍：</strong>${cat.scope}</p>
                <p style="font-size: 0.875rem; color: var(--text-secondary);"><strong>擔任角色：</strong>${cat.role}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <!-- 5 大能力類型與 12 項能力 -->
      <div class="guide-section">
        <h3 class="guide-section__title">
          🎯 ${guide.capabilityTypes.title}
          <span class="guide-section__source">${guide.capabilityTypes.source}</span>
        </h3>
        <div class="accordion">
          ${guide.capabilityTypes.types.map(type => `
            <div class="accordion-item">
              <div class="accordion-header" onclick="app.toggleAccordion(this)">
                <span class="accordion-header__title">${type.type}</span>
                <span class="accordion-header__icon">▼</span>
              </div>
              <div class="accordion-content">
                <div style="display: flex; gap: var(--spacing-sm); margin-bottom: var(--spacing-sm);">
                  <span class="tag">${type.talent}</span>
                  <span class="tag tag--primary">${type.codeLevel}</span>
                </div>
                <ul class="unit-detail__list">
                  ${type.abilities.map(a => `<li>${a.id}. ${a.name}</li>`).join('')}
                </ul>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <!-- 表 3：三種證照分類 -->
      <div class="guide-section">
        <h3 class="guide-section__title">
          📜 ${guide.table3.title}
          <span class="guide-section__source">${guide.table3.source}</span>
        </h3>
        <div class="disclaimer">${guide.table3.disclaimer}</div>
        <div class="accordion">
          ${guide.table3.categories.map(cat => `
            <div class="accordion-item">
              <div class="accordion-header" onclick="app.toggleAccordion(this)">
                <span class="accordion-header__title">${cat.type}</span>
                <span class="accordion-header__icon">▼</span>
              </div>
              <div class="accordion-content">
                <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: var(--spacing-sm);"><strong>對應能力類型：</strong>${cat.abilityType}</p>
                <p style="font-size: 0.875rem; color: var(--primary-light); margin-bottom: var(--spacing-sm);">${cat.focus}</p>
                <p style="font-size: 0.875rem; color: var(--text-secondary);">${cat.description}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <!-- 表 5：能力關鍵內涵 -->
      <div class="guide-section">
        <h3 class="guide-section__title">
          📋 ${guide.table5.title}
          <span class="guide-section__source">${guide.table5.source}</span>
        </h3>
        <div class="accordion">
          ${guide.table5.abilities.map(ability => `
            <div class="accordion-item">
              <div class="accordion-header" onclick="app.toggleAccordion(this)">
                <span class="accordion-header__title">${ability.id}. ${ability.name}</span>
                <span class="accordion-header__icon">▼</span>
              </div>
              <div class="accordion-content">
                <p style="color: var(--primary-light); margin-bottom: var(--spacing-sm);">${ability.description}</p>
                <p style="font-size: 0.875rem; color: var(--text-secondary);"><strong>關鍵內涵：</strong>${ability.keyContent}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <!-- 表 6：自我評估量表 -->
      <div class="guide-section">
        <h3 class="guide-section__title">
          📊 ${guide.table6.title}
          <span class="guide-section__source">${guide.table6.source}</span>
        </h3>
        <div class="table-wrapper">
          <table class="guide-table">
            <thead>
              <tr>
                <th>能力類型</th>
                <th>證照累積</th>
                <th>課程時數</th>
              </tr>
            </thead>
            <tbody>
              ${guide.table6.items.map(item => `
                <tr>
                  <td>${item.type}</td>
                  <td>${item.certCount}</td>
                  <td>${item.hours}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
      
      <!-- 表 7：國內認證 -->
      <div class="guide-section">
        <h3 class="guide-section__title">
          🏅 ${guide.table7.title}
          <span class="guide-section__source">${guide.table7.source}</span>
        </h3>
        <div class="disclaimer">${guide.table7.disclaimer}</div>
        <div class="accordion">
          ${guide.table7.categories.map(cat => `
            <div class="accordion-item">
              <div class="accordion-header" onclick="app.toggleAccordion(this)">
                <span class="accordion-header__title">${cat.type}</span>
                <span class="accordion-header__icon">▼</span>
              </div>
              <div class="accordion-content">
                <ul class="unit-detail__list">
                  ${cat.certs.map(c => `<li>${c}</li>`).join('')}
                </ul>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <!-- 表 8：國際認證 -->
      <div class="guide-section">
        <h3 class="guide-section__title">
          🌍 ${guide.table8.title}
          <span class="guide-section__source">${guide.table8.source}</span>
        </h3>
        <div class="disclaimer">${guide.table8.disclaimer}</div>
        <div class="accordion">
          ${guide.table8.categories.map(cat => `
            <div class="accordion-item">
              <div class="accordion-header" onclick="app.toggleAccordion(this)">
                <span class="accordion-header__title">${cat.type}</span>
                <span class="accordion-header__icon">▼</span>
              </div>
              <div class="accordion-content">
                <ul class="unit-detail__list">
                  ${cat.certs.map(c => `<li>${c.includes('【QA 相關】') ? `<span class="tag tag--qa">QA</span> ${c.replace('【QA 相關】', '')}` : c}</li>`).join('')}
                </ul>
              </div>
            </div>
          `).join('')}
        </div>
        <p style="font-size: 0.75rem; color: var(--text-muted); margin-top: var(--spacing-sm);">${guide.table8.footnote}</p>
      </div>
      
      <!-- 職涯路徑 -->
      <div class="guide-section">
        <h3 class="guide-section__title">
          🚀 ${guide.careerPath.title}
          <span class="guide-section__source">${guide.careerPath.source}</span>
        </h3>
        
        <div class="accordion">
          <div class="accordion-item">
            <div class="accordion-header" onclick="app.toggleAccordion(this)">
              <span class="accordion-header__title">AI 應用人才角色定位（表 9）</span>
              <span class="accordion-header__icon">▼</span>
            </div>
            <div class="accordion-content">
              ${guide.careerPath.applicationRoles.roles.map(role => `
                <div class="card" style="margin-bottom: var(--spacing-sm);">
                  <div style="font-weight: 600; color: var(--primary-light); margin-bottom: var(--spacing-xs);">${role.type}</div>
                  <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: var(--spacing-xs);">${role.position}</p>
                  <p style="font-size: 0.75rem; color: var(--text-muted);">常見職稱：${role.titles}</p>
                </div>
              `).join('')}
            </div>
          </div>
          
          <div class="accordion-item">
            <div class="accordion-header" onclick="app.toggleAccordion(this)">
              <span class="accordion-header__title">職涯發展路徑（圖 4）</span>
              <span class="accordion-header__icon">▼</span>
            </div>
            <div class="accordion-content">
              <div class="card" style="margin-bottom: var(--spacing-sm); border-left: 3px solid var(--accent);">
                <div style="font-weight: 600; color: var(--accent); margin-bottom: var(--spacing-xs);">共通基礎</div>
                <p style="font-size: 0.875rem; color: var(--text-secondary);">${guide.careerPath.pathways.foundation}</p>
              </div>
              ${guide.careerPath.pathways.paths.map(path => `
                <div class="card" style="margin-bottom: var(--spacing-sm);">
                  <div style="font-weight: 600; color: var(--primary-light); margin-bottom: var(--spacing-xs);">${path.type}</div>
                  <p style="font-size: 0.875rem; color: var(--text-secondary);">${path.path}</p>
                  ${path.notes ? `<p style="font-size: 0.75rem; color: var(--text-muted); margin-top: var(--spacing-xs);">${path.notes}</p>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
          
          <div class="accordion-item">
            <div class="accordion-header" onclick="app.toggleAccordion(this)">
              <span class="accordion-header__title">金融業舉例（表 12、13）</span>
              <span class="accordion-header__icon">▼</span>
            </div>
            <div class="accordion-content">
              <div class="card" style="margin-bottom: var(--spacing-sm);">
                <div style="font-weight: 600; color: var(--primary-light); margin-bottom: var(--spacing-xs);">AI 應用人才</div>
                <p style="font-size: 0.875rem; color: var(--text-secondary);"><strong>應用情境：</strong>${guide.careerPath.fintechExample.application.scenarios}</p>
                <p style="font-size: 0.875rem; color: var(--text-secondary);"><strong>貢獻：</strong>${guide.careerPath.fintechExample.application.contribution}</p>
              </div>
              <div class="card">
                <div style="font-weight: 600; color: var(--primary-light); margin-bottom: var(--spacing-xs);">AI 開發人才</div>
                <p style="font-size: 0.875rem; color: var(--text-secondary);"><strong>應用情境：</strong>${guide.careerPath.fintechExample.development.scenarios}</p>
                <p style="font-size: 0.875rem; color: var(--text-secondary);"><strong>貢獻：</strong>${guide.careerPath.fintechExample.development.contribution}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 負責任意識 -->
      <div class="guide-section">
        <h3 class="guide-section__title">
          ⚖️ ${guide.responsibleAI.title}
          <span class="guide-section__source">${guide.responsibleAI.source}</span>
        </h3>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: var(--spacing-md);">${guide.responsibleAI.intro}</p>
        <div class="accordion">
          ${guide.responsibleAI.dimensions.map(dim => `
            <div class="accordion-item">
              <div class="accordion-header" onclick="app.toggleAccordion(this)">
                <span class="accordion-header__title">${dim.name}</span>
                <span class="accordion-header__icon">▼</span>
              </div>
              <div class="accordion-content">
                <ul class="unit-detail__list">
                  ${dim.content.map(c => `<li>${c}</li>`).join('')}
                </ul>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function toggleAccordion(header) {
    const item = header.parentElement;
    item.classList.toggle('open');
  }

  // ========== 能力自評頁面 ==========
  function getAssessmentMode() {
    const summary = state.assessments || {};
    if (!summary.round1) return 'round1_form';
    if (summary.round2) return 'completed';
    if (summary.round2Status === 'open') return 'round2_form';
    if (summary.round2Status === 'after_window') return 'round2_closed';
    return 'round1_locked';
  }

  function renderAssessmentPage() {
    const page = $('#page-assessment');
    const mode = getAssessmentMode();
    const summary = state.assessments || {};

    if (mode === 'round1_form' || mode === 'round2_form') {
      if (!state.draftRadarScores || state.draftRadarScores.length !== 12) {
        resetAssessmentDraft();
      }
    }

    page.innerHTML = `
      <h2 class="section-title">📊 能力自評</h2>
      ${renderAssessmentStatusNotice(mode, summary)}
      ${mode === 'round1_form' || mode === 'round2_form' ? renderAssessmentEditor(mode, summary) : ''}
      ${mode === 'round1_locked' || mode === 'round2_closed' || mode === 'completed' ? renderAssessmentReadonly(mode, summary) : ''}
    `;

    if (mode === 'round1_form' || mode === 'round2_form') {
      renderAbilityForm(true);
      renderDimensionForm(true);
      drawAbilityRadar(state.draftRadarScores.map(s => s || 0));
    } else {
      const latest = summary.round2 || summary.round1;
      if (latest) {
        drawAbilityRadar(latest.radarScores);
        if ($('#dimension-radar')) {
          drawDimensionRadar(latest.assessment5d);
        }
        if (summary.round1 && $('#ability-radar-round1')) {
          drawAbilityRadar(summary.round1.radarScores, 'ability-radar-round1');
        }
        if (summary.round2 && $('#ability-radar-round2')) {
          drawAbilityRadar(summary.round2.radarScores, 'ability-radar-round2');
        }
      }
    }
  }

  function renderAssessmentStatusNotice(mode, summary) {
    if (mode === 'round1_form') {
      return `
        <div class="assessment-notice assessment-notice--warn">
          請完整填寫 12 項能力自評與 5 大面向自評後，按下送出。送出後即鎖定存檔，無法再修改。
        </div>
      `;
    }
    if (mode === 'round1_locked') {
      return `
        <div class="assessment-notice">
          第 1 次自評已於 ${formatTaipeiDateTime(summary.round1.submittedAt)}（台北時間）送出並鎖定。
          第 2 次追蹤後測將於 <strong>2027/06/01 ～ 2027/07/31</strong> 開放，已送出的自評無法修改。
        </div>
      `;
    }
    if (mode === 'round2_form') {
      return `
        <div class="assessment-notice assessment-notice--warn">
          第 2 次追蹤後測開放中（2027/06/01 ～ 2027/07/31）。請重新完整填寫後送出；送出後不可修改。下方可對照第 1 次結果。
        </div>
      `;
    }
    if (mode === 'round2_closed') {
      return `
        <div class="assessment-notice">
          第 2 次自評開放期間（2027/06/01 ～ 2027/07/31）已結束。第 1 次自評維持唯讀存檔，無法再修改。
        </div>
      `;
    }
    return `
      <div class="assessment-notice assessment-notice--ok">
        兩次自評皆已送出並永久鎖定。以下為第 1 次與第 2 次的分數對照。
      </div>
    `;
  }

  function renderAssessmentEditor(mode, summary) {
    const round = mode === 'round2_form' ? 2 : 1;
    return `
      ${mode === 'round2_form' && summary.round1 ? `
        <div class="guide-section">
          <h3 class="guide-section__title">第 1 次自評（唯讀對照）</h3>
          <p class="assessment-meta">送出時間：${formatTaipeiDateTime(summary.round1.submittedAt)}（台北時間）</p>
          ${renderScoreSummary(summary.round1)}
        </div>
        <hr class="assessment-divider">
      ` : ''}
      <div class="guide-section">
        <h3 class="guide-section__title">
          🎯 指引 12 項能力自評
          <span class="guide-section__source">1-4 分制</span>
        </h3>
        <p class="assessment-help">請依目前實際能力逐項選擇，所有題目皆須填寫後才能送出。</p>
        <div class="radar-container">
          <canvas id="ability-radar" width="300" height="300"></canvas>
        </div>
        <div class="assessment-form" id="ability-form"></div>
      </div>
      <hr class="assessment-divider">
      <div class="guide-section">
        <h3 class="guide-section__title">
          📈 附表：個人 AI 能力評估（5 大面向）
          <span class="guide-section__source">1-5 分制</span>
        </h3>
        <p class="assessment-help">
          此評估旨在了解個人於各能力面向之現況程度，無標準答案，請依實際理解程度填答。
        </p>
        <div class="assessment-form" id="dimension-form"></div>
      </div>
      <div id="assessment-submit-error" class="form-error"></div>
      <div class="assessment-submit-bar">
        <button class="btn btn--primary btn--block" onclick="app.confirmSubmitAssessment(${round})">
          送出第 ${round} 次自評（送出後不可修改）
        </button>
      </div>
    `;
  }

  function renderAssessmentReadonly(mode, summary) {
    const round1 = summary.round1;
    const round2 = summary.round2;
    if (mode === 'completed') {
      return `
        <div class="assessment-compare-grid">
          <div class="guide-section">
            <h3 class="guide-section__title">第 1 次・首次加入前測</h3>
            <p class="assessment-meta">送出時間：${formatTaipeiDateTime(round1.submittedAt)}（台北時間）</p>
            <div class="radar-container"><canvas id="ability-radar-round1" width="280" height="280"></canvas></div>
            ${renderScoreSummary(round1)}
          </div>
          <div class="guide-section">
            <h3 class="guide-section__title">第 2 次・追蹤後測</h3>
            <p class="assessment-meta">送出時間：${formatTaipeiDateTime(round2.submittedAt)}（台北時間）</p>
            <div class="radar-container"><canvas id="ability-radar-round2" width="280" height="280"></canvas></div>
            ${renderScoreSummary(round2)}
          </div>
        </div>
        <div class="guide-section">
          <h3 class="guide-section__title">第 1 次 vs 第 2 次</h3>
          ${renderAssessmentCompareTable(round1, round2)}
        </div>
      `;
    }

    return `
      <div class="guide-section">
        <h3 class="guide-section__title">第 1 次・首次加入前測（已鎖定）</h3>
        <p class="assessment-meta">送出時間：${formatTaipeiDateTime(round1.submittedAt)}（台北時間）</p>
        <div class="radar-container">
          <canvas id="ability-radar" width="300" height="300"></canvas>
        </div>
        ${renderScoreSummary(round1)}
        <div id="dimension-result" style="margin-top: var(--spacing-lg);">
          <h4 style="color: var(--text-primary); margin-bottom: var(--spacing-md);">📊 5 大面向結果</h4>
          <div class="radar-container">
            <canvas id="dimension-radar" width="300" height="300"></canvas>
          </div>
        </div>
      </div>
    `;
  }

  function renderScoreSummary(record) {
    const radarAvg = averageOf(record.radarScores || []);
    const dimAvg = averageOf(DIM_KEYS.map(k => record.assessment5d?.[k] || 0));
    return `
      <div class="assessment-score-summary">
        <div>12 項平均：<strong>${radarAvg ?? '-'}</strong></div>
        <div>5 面向平均：<strong>${dimAvg ?? '-'}</strong></div>
      </div>
      <div class="assessment-readonly-list">
        ${GAME_DATA.ABILITIES.map((ability, i) => `
          <div class="assessment-readonly-item">
            <span>${ability.id}. ${ability.name}</span>
            <strong>${record.radarScores?.[i] ?? '-'}</strong>
          </div>
        `).join('')}
      </div>
      <div class="assessment-readonly-list">
        ${GAME_DATA.PERSONAL_DIMENSIONS.map(dim => `
          <div class="assessment-readonly-item">
            <span>${dim.name}</span>
            <strong>${record.assessment5d?.[dim.id] ?? '-'}</strong>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderAbilityForm(editable) {
    const container = $('#ability-form');
    if (!container) return;
    const scores = editable ? state.draftRadarScores : state.abilityScores;
    
    container.innerHTML = GAME_DATA.ABILITIES.map((ability, i) => `
      <div class="assessment-item">
        <div class="assessment-item__header">
          <div class="assessment-item__name">
            ${ability.focus ? '<span class="tag tag--primary">重點</span>' : ''}
            ${ability.id}. ${ability.name}
          </div>
        </div>
        <div class="rating-buttons">
          ${[1, 2, 3, 4].map(score => `
            <button class="rating-btn ${scores[i] === score ? 'selected' : ''}" 
                    ${editable ? `onclick="app.setAbilityScore(${i}, ${score})"` : 'disabled'}>
              <span class="rating-btn__score">${score}</span>
              ${GAME_DATA.SCORE_LABELS[score - 1]}
            </button>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  function setAbilityScore(index, score) {
    if (getAssessmentMode() !== 'round1_form' && getAssessmentMode() !== 'round2_form') return;
    state.draftRadarScores[index] = score;
    renderAbilityForm(true);
    drawAbilityRadar(state.draftRadarScores.map(s => s || 0));
  }

  function renderDimensionForm(editable) {
    const container = $('#dimension-form');
    if (!container) return;
    const scores = editable ? state.draftAssessment5d : state.dimensionScores;
    
    container.innerHTML = GAME_DATA.PERSONAL_DIMENSIONS.map(dim => `
      <div class="assessment-item">
        <div class="assessment-item__header">
          <div class="assessment-item__name">${dim.name}</div>
          <div class="assessment-item__desc">${dim.definition}</div>
          <div class="assessment-item__indicators">
            <strong>評估指標：</strong>${dim.indicators}
          </div>
        </div>
        <div class="rating-buttons">
          ${[1, 2, 3, 4, 5].map(score => `
            <button class="rating-btn ${scores[dim.id] === score ? 'selected' : ''}" 
                    ${editable ? `onclick="app.setDimensionScore('${dim.id}', ${score})"` : 'disabled'}>
              <span class="rating-btn__score">${score}</span>
              ${GAME_DATA.DIMENSION_LABELS[score - 1]}
            </button>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  function setDimensionScore(dimId, score) {
    if (getAssessmentMode() !== 'round1_form' && getAssessmentMode() !== 'round2_form') return;
    state.draftAssessment5d[dimId] = score;
    renderDimensionForm(true);
  }

  function isDraftComplete() {
    const radarDone = state.draftRadarScores.every(s => Number.isInteger(s) && s >= 1 && s <= 4);
    const dimDone = DIM_KEYS.every(k => Number.isInteger(state.draftAssessment5d[k]) && state.draftAssessment5d[k] >= 1 && state.draftAssessment5d[k] <= 5);
    return radarDone && dimDone;
  }

  function confirmSubmitAssessment(round) {
    const errorEl = $('#assessment-submit-error');
    if (errorEl) errorEl.textContent = '';

    if (!isDraftComplete()) {
      if (errorEl) errorEl.textContent = '請完成全部 12 項能力自評與 5 大面向自評後再送出。';
      return;
    }

    const existing = document.getElementById('assessment-confirm-modal');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'assessment-confirm-modal';
    overlay.innerHTML = `
      <div class="modal">
        <div class="modal__header">
          <h2 class="modal__title">確認送出第 ${round} 次自評</h2>
          <button class="modal__close" onclick="document.getElementById('assessment-confirm-modal').remove()">&times;</button>
        </div>
        <div class="modal__body">
          <p>送出後將立即鎖定存檔，無法再修改。確定要送出第 ${round} 次自評嗎？</p>
        </div>
        <div class="modal__footer">
          <button class="btn btn--secondary" onclick="document.getElementById('assessment-confirm-modal').remove()">取消</button>
          <button class="btn btn--primary" onclick="app.submitAssessment(${round})">確認送出</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  async function submitAssessment(round) {
    const modal = document.getElementById('assessment-confirm-modal');
    if (modal) modal.remove();

    const errorEl = $('#assessment-submit-error');
    try {
      const response = await fetch('/api/assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          round,
          radarScores: state.draftRadarScores,
          assessment5d: state.draftAssessment5d
        })
      });
      const data = await response.json();
      if (!response.ok) {
        if (errorEl) errorEl.textContent = data.error || '送出失敗';
        return;
      }

      applyAssessmentSummary(data);
      resetAssessmentDraft();
      renderOnboardingBanner();
      updateBottomTabs();
      renderTopNavRefreshLock();
      checkBadges();
      renderAssessmentPage();
      if (!state.requiresRound1) {
        switchTab('assessment');
      }
    } catch (e) {
      if (errorEl) errorEl.textContent = '網路錯誤，請稍後再試';
    }
  }

  function renderTopNavRefreshLock() {
    const link = $('.istqb-link');
    if (!link) return;
    link.classList.toggle('istqb-link--locked', !!state.requiresRound1);
  }

  function showDimensionResult() {
    const resultContainer = $('#dimension-result');
    if (!resultContainer) return;
    
    const allFilled = Object.values(state.dimensionScores).every(v => v > 0);
    if (!allFilled) {
      resultContainer.style.display = 'none';
      return;
    }
    
    resultContainer.style.display = 'block';
    drawDimensionRadar();
    
    const interpretation = $('#dimension-interpretation');
    if (!interpretation) return;
    interpretation.innerHTML = GAME_DATA.PERSONAL_DIMENSIONS.map(dim => {
      const score = state.dimensionScores[dim.id];
      let level, color;
      if (score >= 4) {
        level = '良好至深入理解，能獨立應用並延伸判斷';
        color = 'var(--secondary)';
      } else if (score >= 3) {
        level = '具基本理解，於部分情境下可應用，仍有精進空間';
        color = 'var(--accent)';
      } else {
        level = '理解有限或尚未建立完整概念，建議加強學習與練習';
        color = 'var(--danger)';
      }
      return `
        <div class="card" style="border-left: 3px solid ${color}; margin-bottom: var(--spacing-sm);">
          <div style="font-weight: 600; color: var(--text-primary);">${dim.name}：${score} 分</div>
          <p style="font-size: 0.875rem; color: ${color};">${level}</p>
        </div>
      `;
    }).join('');
  }

  // ========== 雷達圖繪製 ==========
  function drawAbilityRadar(scores, canvasId = 'ability-radar') {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const radarScores = Array.isArray(scores) ? scores : state.abilityScores;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 40;
    const numPoints = 12;
    const angleStep = (2 * Math.PI) / numPoints;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let level = 1; level <= 4; level++) {
      ctx.beginPath();
      for (let i = 0; i < numPoints; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = centerX + (radius * level / 4) * Math.cos(angle);
        const y = centerY + (radius * level / 4) * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
      ctx.stroke();
    }
    
    for (let i = 0; i < numPoints; i++) {
      const angle = i * angleStep - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle));
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
      ctx.stroke();
    }
    
    ctx.beginPath();
    radarScores.forEach((score, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const r = ((score || 0) / 4) * radius;
      const x = centerX + r * Math.cos(angle);
      const y = centerY + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(99, 102, 241, 0.3)';
    ctx.fill();
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.font = '10px sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'center';
    GAME_DATA.ABILITIES.forEach((ability, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const labelRadius = radius + 25;
      const x = centerX + labelRadius * Math.cos(angle);
      const y = centerY + labelRadius * Math.sin(angle);
      ctx.fillText(ability.short, x, y + 4);
    });
  }

  function drawDimensionRadar(dimensionScores) {
    const canvas = document.getElementById('dimension-radar');
    if (!canvas) return;
    const dims = dimensionScores || state.dimensionScores;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 50;
    const numPoints = 5;
    const angleStep = (2 * Math.PI) / numPoints;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let level = 1; level <= 5; level++) {
      ctx.beginPath();
      for (let i = 0; i < numPoints; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = centerX + (radius * level / 5) * Math.cos(angle);
        const y = centerY + (radius * level / 5) * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
      ctx.stroke();
    }
    
    for (let i = 0; i < numPoints; i++) {
      const angle = i * angleStep - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle));
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
      ctx.stroke();
    }
    
    const scores = GAME_DATA.PERSONAL_DIMENSIONS.map(d => dims[d.id] || 0);
    ctx.beginPath();
    scores.forEach((score, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const r = (score / 5) * radius;
      const x = centerX + r * Math.cos(angle);
      const y = centerY + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(16, 185, 129, 0.3)';
    ctx.fill();
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.font = '11px sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'center';
    GAME_DATA.PERSONAL_DIMENSIONS.forEach((dim, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const labelRadius = radius + 30;
      const x = centerX + labelRadius * Math.cos(angle);
      const y = centerY + labelRadius * Math.sin(angle);
      ctx.fillText(dim.name.substring(0, 6), x, y + 4);
    });
  }

  // ========== 事件監聽 ==========
  function setupEventListeners() {
    document.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('.tab-btn');
      if (tabBtn) {
        switchTab(tabBtn.dataset.tab);
      }
    });
  }

  // ========== 公開 API ==========
  window.app = {
    switchTab,
    openStage,
    backToStageMap,
    openUnit,
    completeUnit,
    backToStage,
    startQuiz,
    selectAnswer,
    nextQuestion,
    openCurriculumUnit,
    toggleAccordion,
    setAbilityScore,
    setDimensionScore,
    confirmSubmitAssessment,
    submitAssessment,
    guardIstqbLink,
    showMemberAssessmentModal,
    // v3: 團隊功能
    showAuthModal,
    switchAuthTab,
    handleLogin,
    handleRegister,
    handleLogout,
    filterDashboard,
    filterMembers,
    sortMembers,
    showAdminUserModal,
    saveAdminUserEdit,
    exportCSV
  };

  // ========== 啟動 ==========
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
