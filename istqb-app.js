/**
 * ISTQB CT-GenAI v1.1 中英對照遊戲化學習專區 - 應用程式
 * 4-Tab 架構：衝刺計畫、課綱導讀、術語卡、題庫練習
 */

(function() {
  'use strict';

  const DATA = window.ISTQB_DATA;
  if (!DATA) {
    console.error('ISTQB_DATA not found');
    return;
  }

  // State Management
  const STATE_KEY = DATA.STORAGE_KEY;
  const DEFAULT_STATE = {
    version: 1,
    langMode: 'bilingual',
    xp: 0,
    combo: 0,
    bestCombo: 0,
    hearts: 3,
    examTimerOn: false,
    readUnits: [],
    answered: {},
    wrongBook: [],
    flashcards: {},
    sprintDays: {},
    badges: []
  };

  let state = loadState();
  let authState = {
    user: null,
    authChecked: false,
    requiresRound1: false,
    squadOptions: ['Fintech QA', 'Core QA', 'Growth QA', 'Platform QA']
  };

  function loadState() {
    try {
      const saved = localStorage.getItem(STATE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_STATE, ...parsed };
      }
    } catch (e) {
      console.error('Error loading state:', e);
    }
    return { ...DEFAULT_STATE };
  }

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Error saving state:', e);
    }
  }

  // UI Elements
  let currentTab = 'sprint';
  let currentFlashcardIndex = 0;
  let flashcardFilter = 'all';
  let filteredFlashcards = [];
  let quizState = null;
  let quizTimer = null;
  let openSprintDay = null;
  let readingReturnToDay = null;

  // Initialize
  async function init() {
    renderLoadingScreen();
    await checkAuthStatus();
    
    if (!authState.user) {
      renderLoginGate();
      return;
    }

    if (authState.requiresRound1) {
      renderRound1Gate();
      return;
    }
    
    // User is already logged in: restore full page structure before initializing
    restoreFullPageStructure();
    initializeFullApp();
  }

  function renderRound1Gate() {
    const container = document.querySelector('.istqb-body');
    container.innerHTML = `
      <div class="istqb-login-gate">
        <div class="istqb-login-gate__card">
          <div class="istqb-login-gate__header">
            <div class="istqb-login-gate__logo">
              <span class="istqb-login-gate__logo-icon">📝</span>
              <div>
                <div class="istqb-login-gate__logo-text">請先完成第 1 次能力自評</div>
                <div class="istqb-login-gate__logo-subtitle">ISTQB 專區尚未解鎖</div>
              </div>
            </div>
          </div>
          <div class="istqb-login-gate__notice">
            <span class="istqb-login-gate__notice-icon">ℹ️</span>
            <span>首次加入請先完成第 1 次能力自評表，送出後即鎖定存檔並解鎖所有學習與闖關功能，包含 ISTQB 專區。</span>
          </div>
          <div class="istqb-round1-gate__body">
            <p>您目前尚未送出第 1 次自評，因此無法進入 ISTQB 學習內容。</p>
            <a class="istqb-btn istqb-btn-primary istqb-btn-block" href="index.html">前往完成第 1 次自評</a>
          </div>
        </div>
      </div>
    `;
  }
  
  function initializeFullApp() {
    renderHeader();
    renderTabs();
    renderPanel(currentTab);
    bindEvents();
    updateStats();
    checkBadges();
  }
  
  function renderLoadingScreen() {
    const container = document.querySelector('.istqb-body');
    container.innerHTML = `
      <div class="istqb-auth-loading">
        <div class="istqb-auth-loading__spinner"></div>
        <div class="istqb-auth-loading__text">載入中...</div>
      </div>
    `;
  }
  
  async function checkAuthStatus() {
    try {
      const response = await fetch('/api/auth/me', { credentials: 'include' });
      const data = await response.json();
      
      authState.authChecked = true;
      
      if (data.user) {
        authState.user = data.user;
        authState.requiresRound1 = !!(data.requiresRound1 || data.assessments?.requiresRound1);
        authState.squadOptions = data.squadOptions || authState.squadOptions;
      } else {
        authState.user = null;
        authState.requiresRound1 = false;
        authState.squadOptions = data.squadOptions || authState.squadOptions;
      }
    } catch (e) {
      console.log('Auth check failed');
      authState.authChecked = true;
      authState.user = null;
    }
  }
  
  function renderLoginGate() {
    const container = document.querySelector('.istqb-body');
    container.innerHTML = `
      <div class="istqb-login-gate">
        <div class="istqb-login-gate__card">
          <div class="istqb-login-gate__header">
            <div class="istqb-login-gate__logo">
              <span class="istqb-login-gate__logo-icon">🎓</span>
              <div>
                <div class="istqb-login-gate__logo-text">ISTQB CT-GenAI v1.1</div>
                <div class="istqb-login-gate__logo-subtitle">中英對照遊戲化學習專區</div>
              </div>
            </div>
          </div>
          
          <div class="istqb-login-gate__notice">
            <span class="istqb-login-gate__notice-icon">ℹ️</span>
            <span>所有學習功能皆需登入後使用，以便同步您的學習進度至團隊帳戶。</span>
          </div>
          
          <div class="istqb-auth-tabs">
            <button class="istqb-auth-tab active" data-tab="login" onclick="istqbApp.switchAuthTab('login')">登入</button>
            <button class="istqb-auth-tab" data-tab="register" onclick="istqbApp.switchAuthTab('register')">首次加入</button>
          </div>
          
          <div id="istqb-auth-login" class="istqb-auth-form active">
            <div class="istqb-form-group">
              <label>Email</label>
              <input type="email" id="istqb-login-email" placeholder="your@email.com" autocomplete="email">
            </div>
            <div class="istqb-form-group">
              <label>PIN 碼</label>
              <input type="password" id="istqb-login-pin" placeholder="4-8 位數字" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="current-password">
            </div>
            <div id="istqb-login-error" class="istqb-form-error"></div>
            <button class="istqb-btn istqb-btn-primary istqb-btn-block" onclick="istqbApp.handleLogin()">登入</button>
          </div>
          
          <div id="istqb-auth-register" class="istqb-auth-form">
            <div class="istqb-form-group">
              <label>團隊邀請碼</label>
              <input type="text" id="istqb-register-invite" placeholder="請向團隊管理員索取邀請碼">
            </div>
            <div class="istqb-form-group">
              <label>姓名</label>
              <input type="text" id="istqb-register-name" placeholder="您的姓名" autocomplete="name">
            </div>
            <div class="istqb-form-group">
              <label>Email</label>
              <input type="email" id="istqb-register-email" placeholder="your@email.com" autocomplete="email">
            </div>
            <div class="istqb-form-group">
              <label>所屬小組</label>
              <select id="istqb-register-squad">
                ${authState.squadOptions.map(s => `<option value="${s}">${s}</option>`).join('')}
                <option value="__other__">其他（自訂）</option>
              </select>
              <input type="text" id="istqb-register-squad-custom" placeholder="輸入自訂小組名稱" style="display: none; margin-top: 0.5rem;">
            </div>
            <div class="istqb-form-group">
              <label>自設 PIN 碼（4-8 位數字）</label>
              <input type="password" id="istqb-register-pin" placeholder="請設定 4-8 位數字 PIN 碼" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="new-password">
            </div>
            <div id="istqb-register-error" class="istqb-form-error"></div>
            <button class="istqb-btn istqb-btn-primary istqb-btn-block" onclick="istqbApp.handleRegister()">加入團隊</button>
          </div>
          
          <div class="istqb-login-gate__link">
            <a href="index.html">← 前往 FinTech AI Guardian 專區</a>
          </div>
        </div>
      </div>
    `;
    
    const squadSelect = document.getElementById('istqb-register-squad');
    const squadCustom = document.getElementById('istqb-register-squad-custom');
    if (squadSelect && squadCustom) {
      squadSelect.addEventListener('change', () => {
        squadCustom.style.display = squadSelect.value === '__other__' ? 'block' : 'none';
      });
    }
  }
  
  function switchAuthTab(tab) {
    document.querySelectorAll('.istqb-auth-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    document.querySelectorAll('.istqb-auth-form').forEach(f => f.classList.toggle('active', f.id === `istqb-auth-${tab}`));
  }
  
  async function handleLogin() {
    const email = document.getElementById('istqb-login-email').value.trim();
    const pin = document.getElementById('istqb-login-pin').value;
    const errorEl = document.getElementById('istqb-login-error');
    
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
      
      authState.user = data.user;
      authState.requiresRound1 = !!(data.requiresRound1 || data.assessments?.requiresRound1);
      authState.squadOptions = data.squadOptions || authState.squadOptions;

      if (authState.requiresRound1) {
        renderRound1Gate();
        return;
      }
      
      restoreFullPageStructure();
      initializeFullApp();
      
    } catch (e) {
      errorEl.textContent = '網路錯誤，請稍後再試';
    }
  }
  
  async function handleRegister() {
    const inviteCode = document.getElementById('istqb-register-invite').value.trim();
    const name = document.getElementById('istqb-register-name').value.trim();
    const email = document.getElementById('istqb-register-email').value.trim();
    const squadSelect = document.getElementById('istqb-register-squad');
    const squadCustom = document.getElementById('istqb-register-squad-custom').value.trim();
    const squad = squadSelect.value === '__other__' ? squadCustom : squadSelect.value;
    const pin = document.getElementById('istqb-register-pin').value;
    const errorEl = document.getElementById('istqb-register-error');
    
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
      
      authState.user = data.user;
      authState.requiresRound1 = !!(data.requiresRound1 || data.assessments?.requiresRound1);
      authState.squadOptions = data.squadOptions || authState.squadOptions;

      if (authState.requiresRound1) {
        renderRound1Gate();
        return;
      }
      
      restoreFullPageStructure();
      initializeFullApp();
      
    } catch (e) {
      errorEl.textContent = '網路錯誤，請稍後再試';
    }
  }
  
  async function handleLogout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } catch (e) {}
    
    authState.user = null;
    authState.requiresRound1 = false;
    
    state = { ...DEFAULT_STATE };
    try {
      localStorage.removeItem(STATE_KEY);
    } catch (e) {}
    
    renderLoginGate();
  }
  
  function restoreFullPageStructure() {
    const container = document.querySelector('.istqb-body');
    container.innerHTML = `
      <header class="istqb-header" id="istqb-header"></header>
      <main class="istqb-container">
        <nav class="istqb-tabs" id="istqb-tabs"></nav>
        <section class="istqb-panel active" id="istqb-panel"></section>
      </main>
      <footer class="istqb-footer">
        <div class="istqb-container">
          <p>ISTQB CT-GenAI v1.1 中英對照遊戲化學習專區</p>
          <p style="margin-top:0.25rem;">依據官方英文版 CT-GenAI Syllabus v1.1（2026-04-27）製作</p>
          <p style="margin-top:0.5rem;"><a href="index.html" style="color:var(--istqb-primary-light);text-decoration:none;">← 回到 FinTech AI Guardian 專區</a></p>
        </div>
      </footer>
    `;
  }

  // Header
  function renderHeader() {
    const header = document.getElementById('istqb-header');
    if (!header) return;

    header.innerHTML = `
      <div class="istqb-container">
        <div class="istqb-header-inner">
          <div class="istqb-logo">
            <span class="istqb-logo-icon">🎓</span>
            <div>
              <div class="istqb-logo-text">ISTQB CT-GenAI</div>
              <div class="istqb-logo-subtitle">v1.1 中英對照遊戲化學習</div>
            </div>
          </div>
          <div class="istqb-stats" id="istqb-stats">
            <!-- Stats rendered by updateStats -->
          </div>
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <div class="istqb-lang-toggle" id="lang-toggle">
              <button class="istqb-lang-btn ${state.langMode === 'bilingual' ? 'active' : ''}" data-lang="bilingual">中英對照</button>
              <button class="istqb-lang-btn ${state.langMode === 'zh' ? 'active' : ''}" data-lang="zh">純繁中</button>
              <button class="istqb-lang-btn ${state.langMode === 'en' ? 'active' : ''}" data-lang="en">純英文</button>
            </div>
            <a href="index.html" class="istqb-switcher">← 回 FinTech 專區</a>
            <button class="istqb-auth-btn" onclick="istqbApp.showUserMenu()" title="${authState.user ? authState.user.name : ''}">
              ${authState.user ? `<span class="istqb-auth-btn__avatar">${authState.user.name.charAt(0)}</span>` : '登入'}
            </button>
          </div>
        </div>
      </div>
    `;
  }
  
  function showUserMenu() {
    if (!authState.user) {
      renderLoginGate();
      return;
    }
    
    const existing = document.getElementById('istqb-user-menu');
    if (existing) {
      existing.remove();
      return;
    }
    
    const menu = document.createElement('div');
    menu.className = 'istqb-user-menu';
    menu.id = 'istqb-user-menu';
    menu.innerHTML = `
      <div class="istqb-user-menu__info">
        <div class="istqb-user-menu__name">${authState.user.name}</div>
        <div class="istqb-user-menu__email">${authState.user.email}</div>
        <div class="istqb-user-menu__squad">${authState.user.squad}</div>
      </div>
      <button class="istqb-user-menu__logout" onclick="istqbApp.handleLogout()">登出</button>
    `;
    document.body.appendChild(menu);
    
    setTimeout(() => {
      document.addEventListener('click', closeUserMenuOnClickOutside);
    }, 100);
  }
  
  function closeUserMenuOnClickOutside(e) {
    const menu = document.getElementById('istqb-user-menu');
    const authBtn = document.querySelector('.istqb-auth-btn');
    if (menu && !menu.contains(e.target) && !authBtn.contains(e.target)) {
      menu.remove();
      document.removeEventListener('click', closeUserMenuOnClickOutside);
    }
  }

  function updateStats() {
    const stats = document.getElementById('istqb-stats');
    if (!stats) return;

    const hearts = [];
    for (let i = 0; i < 3; i++) {
      hearts.push(`<span class="heart ${i < state.hearts ? '' : 'empty'}">❤️</span>`);
    }

    stats.innerHTML = `
      <div class="istqb-stat istqb-stat-xp">
        <span>⭐</span>
        <span>XP: <strong>${state.xp}</strong></span>
      </div>
      <div class="istqb-stat istqb-stat-combo">
        <span>🔥</span>
        <span>連擊: <strong>${state.combo}</strong></span>
        ${state.bestCombo > 0 ? `<span style="font-size:0.7rem;color:var(--istqb-text-muted);">(最高 ${state.bestCombo})</span>` : ''}
      </div>
      <div class="istqb-stat istqb-stat-hearts">
        ${hearts.join('')}
      </div>
    `;
  }

  // Tabs
  function renderTabs() {
    const tabs = document.getElementById('istqb-tabs');
    if (!tabs) return;

    tabs.innerHTML = `
      <button class="istqb-tab ${currentTab === 'sprint' ? 'active' : ''}" data-tab="sprint">
        <span class="istqb-tab-icon">📅</span>8 天衝刺
      </button>
      <button class="istqb-tab ${currentTab === 'curriculum' ? 'active' : ''}" data-tab="curriculum">
        <span class="istqb-tab-icon">📖</span>課綱導讀
      </button>
      <button class="istqb-tab ${currentTab === 'flashcards' ? 'active' : ''}" data-tab="flashcards">
        <span class="istqb-tab-icon">🃏</span>術語卡
      </button>
      <button class="istqb-tab ${currentTab === 'quiz' ? 'active' : ''}" data-tab="quiz">
        <span class="istqb-tab-icon">📝</span>題庫練習
      </button>
      <button class="istqb-tab ${currentTab === 'badges' ? 'active' : ''}" data-tab="badges">
        <span class="istqb-tab-icon">🏅</span>徽章 (${state.badges.length}/${DATA.BADGES.length})
      </button>
    `;
  }

  function renderPanel(tab) {
    const panel = document.getElementById('istqb-panel');
    if (!panel) return;

    switch (tab) {
      case 'sprint':
        renderSprintPanel(panel);
        break;
      case 'curriculum':
        renderCurriculumPanel(panel);
        break;
      case 'flashcards':
        renderFlashcardsPanel(panel);
        break;
      case 'quiz':
        renderQuizPanel(panel);
        break;
      case 'badges':
        renderBadgesPanel(panel);
        break;
    }
  }

  function getSprintReadings() {
    return window.ISTQB_SPRINT_READINGS || { days: {}, sections: {}, extras: {} };
  }

  function getSectionsForSprintDay(day) {
    return DATA.SECTIONS.filter(section => Number(section.sprintDay) === Number(day));
  }

  function getDayReadingProgress(day) {
    const sections = getSectionsForSprintDay(day);
    const readCount = sections.filter(section => state.readUnits.includes(section.id)).length;
    return { readCount, total: sections.length };
  }

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Sprint Panel
  function renderSprintPanel(panel) {
    const html = `
      <div class="istqb-sprint-intro">
        <h2>8 天衝刺</h2>
        <p>點擊任一天的牌卡，即可列出當天教材並直接閱讀。勾選「標記完成」仍可獨立記錄當天進度。</p>
      </div>
      <div class="istqb-sprint-grid">
        ${DATA.SPRINT_DAYS.map((day) => {
          const completed = state.sprintDays[day.day] === true;
          const progress = getDayReadingProgress(day.day);
          return `
            <article
              class="istqb-sprint-card ${completed ? 'completed' : ''}"
              role="button"
              tabindex="0"
              data-day="${day.day}"
              aria-label="開啟 Day ${day.day} 當天教材"
            >
              <div class="istqb-sprint-day">
                <span class="istqb-sprint-day-num">Day ${day.day}</span>
                <span class="istqb-sprint-day-date">${day.date}</span>
              </div>
              <div class="istqb-sprint-scope">${getLangText(day.scope, day.scope)}</div>
              <div class="istqb-sprint-focus">${getLangText(day.focus, day.focus)}</div>
              <div class="istqb-sprint-meta">
                <span class="istqb-sprint-progress">已讀 ${progress.readCount}/${progress.total}</span>
                <span class="istqb-sprint-cta">查看當天教材 <span aria-hidden="true">→</span></span>
              </div>
              <label class="istqb-sprint-check">
                <input type="checkbox" data-day="${day.day}" ${completed ? 'checked' : ''} aria-label="標記 Day ${day.day} 完成">
                <span>${completed ? '已完成' : '標記完成'}</span>
              </label>
            </article>
          `;
        }).join('')}
      </div>
    `;
    panel.innerHTML = html;
  }

  function renderSprintMaterialItem(item) {
    const isRead = item.sectionId ? state.readUnits.includes(item.sectionId) : false;
    return `
      <button
        type="button"
        class="istqb-sprint-material ${isRead ? 'read' : ''}"
        ${item.sectionId ? `data-section="${item.sectionId}"` : ''}
        ${item.extraId ? `data-extra="${item.extraId}"` : ''}
      >
        <div class="istqb-sprint-material__meta">${escapeHtml(item.meta)}</div>
        <div class="istqb-sprint-material__title">${escapeHtml(item.title)}</div>
        <div class="istqb-sprint-material__hint">${isRead ? '已閱讀 · 再次開啟' : '點擊閱讀完整內容'}</div>
      </button>
    `;
  }

  function openSprintDayModal(day) {
    const dayNumber = Number(day);
    const dayInfo = DATA.SPRINT_DAYS.find(item => item.day === dayNumber);
    if (!dayInfo) return;

    closeSprintDayModal(true);
    openSprintDay = dayNumber;

    const readings = getSprintReadings();
    const guide = readings.days?.[dayNumber] || {};
    const sections = getSectionsForSprintDay(dayNumber);
    const extras = readings.extras?.[dayNumber] || [];
    const progress = getDayReadingProgress(dayNumber);

    const overlay = document.createElement('div');
    overlay.className = 'istqb-modal-overlay istqb-sprint-day-overlay';
    overlay.id = 'sprint-day-modal';
    overlay.innerHTML = `
      <div class="istqb-modal istqb-sprint-day-modal" role="dialog" aria-modal="true" aria-labelledby="sprint-day-title">
        <div class="istqb-modal-header">
          <div>
            <div class="istqb-modal-section-id">Day ${dayInfo.day} · ${escapeHtml(dayInfo.date)}</div>
            <div class="istqb-modal-title-zh" id="sprint-day-title">${escapeHtml(guide.title || dayInfo.scope)}</div>
            <div class="istqb-modal-title-en">${escapeHtml(dayInfo.scope)}</div>
          </div>
          <button class="istqb-modal-close" id="close-sprint-day-modal" aria-label="關閉當天教材">&times;</button>
        </div>
        <div class="istqb-modal-body">
          <p class="istqb-sprint-day-intro">${escapeHtml(guide.intro || dayInfo.focus)}</p>
          ${guide.objectives?.length ? `
            <div class="istqb-reading-block">
              <h3>本日學習目標</h3>
              <ul>${guide.objectives.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
            </div>
          ` : ''}
          <div class="istqb-sprint-day-progress">當天閱讀進度：${progress.readCount} / ${progress.total} 份教材</div>
          <div class="istqb-sprint-material-list">
            ${sections.map(section => renderSprintMaterialItem({
              sectionId: section.id,
              meta: `${section.id} · ${section.k} · ${section.lo}`,
              title: section.title_zh
            })).join('')}
            ${extras.map(extra => renderSprintMaterialItem({
              extraId: extra.id,
              meta: `${extra.k} · ${extra.lo}`,
              title: extra.title
            })).join('')}
          </div>
        </div>
        <div class="istqb-modal-footer">
          <div></div>
          <button class="istqb-btn istqb-btn-secondary" id="close-sprint-day-modal-2">關閉</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('active'));
  }

  function closeSprintDayModal(immediate = false) {
    const modal = document.getElementById('sprint-day-modal');
    openSprintDay = null;
    if (!modal) return;
    modal.classList.remove('active');
    if (immediate) {
      modal.remove();
    } else {
      setTimeout(() => modal.remove(), 300);
    }
  }

  function refreshSprintDayModal() {
    if (openSprintDay) {
      openSprintDayModal(openSprintDay);
    }
    if (currentTab === 'sprint') {
      renderPanel('sprint');
    }
  }

  function renderStructuredReading(reading) {
    if (!reading) return '';
    return `
      <div class="istqb-reading-block">
        <h3>學習目標</h3>
        <ul>${(reading.objectives || []).map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      </div>
      <div class="istqb-reading-block">
        <h3>核心概念</h3>
        <ul>${(reading.concepts || []).map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      </div>
      <div class="istqb-reading-block">
        <h3>實務案例／檢查重點</h3>
        <p class="istqb-reading-case-title">${escapeHtml(reading.caseTitle || '')}</p>
        <p>${escapeHtml(reading.caseBody || '')}</p>
        <ul>${(reading.checkpoints || []).map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      </div>
      <div class="istqb-reading-block">
        <h3>練習提示</h3>
        <p>${escapeHtml(reading.practice || '')}</p>
      </div>
    `;
  }

  // Curriculum Panel
  function renderCurriculumPanel(panel) {
    const html = `
      <div class="istqb-chapter-list">
        ${DATA.CHAPTERS.map(chapter => {
          const sections = DATA.SECTIONS.filter(s => s.chapter === chapter.id);
          const readCount = sections.filter(s => state.readUnits.includes(s.id)).length;
          const progress = sections.length > 0 ? Math.round((readCount / sections.length) * 100) : 0;
          
          return `
            <div class="istqb-chapter" data-chapter="${chapter.id}">
              <div class="istqb-chapter-header">
                <span class="istqb-chapter-num">${chapter.id}</span>
                <div class="istqb-chapter-info">
                  <div class="istqb-chapter-title-zh">${getLangText(chapter.title_zh, '')}</div>
                  <div class="istqb-chapter-title-en">${getLangText('', chapter.title_en)}</div>
                  <div class="istqb-chapter-meta">
                    <span>⏱ ${chapter.duration}</span>
                    <span>Day ${chapter.sprintDay}</span>
                    <span>${chapter.los.length} LO</span>
                  </div>
                </div>
                <div class="istqb-chapter-progress">${readCount}/${sections.length}</div>
                <span class="istqb-chapter-toggle">▼</span>
              </div>
              <div class="istqb-chapter-content">
                ${sections.map(section => {
                  const isRead = state.readUnits.includes(section.id);
                  return `
                    <div class="istqb-section ${isRead ? 'read' : ''}" data-section="${section.id}">
                      <div class="istqb-section-id">${section.id} · ${section.k} · Day ${section.sprintDay}</div>
                      <div class="istqb-section-title-zh">${getLangText(section.title_zh, '')}</div>
                      <div class="istqb-section-title-en">${getLangText('', section.title_en)}</div>
                      <div class="istqb-section-lo">${section.lo}</div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    panel.innerHTML = html;
  }

  // Reading Modal
  function openReadingModal(sectionId) {
    const section = DATA.SECTIONS.find(s => s.id === sectionId);
    if (!section) return;

    const existing = document.getElementById('reading-modal');
    if (existing) existing.remove();

    const chapter = DATA.CHAPTERS.find(c => c.id === section.chapter);
    const lo = chapter?.los.find(l => l.code === section.lo);
    const reading = getSprintReadings().sections?.[section.id];
    readingReturnToDay = openSprintDay;

    const overlay = document.createElement('div');
    overlay.className = 'istqb-modal-overlay istqb-reading-overlay';
    overlay.id = 'reading-modal';
    overlay.innerHTML = `
      <div class="istqb-modal" role="dialog" aria-modal="true" aria-labelledby="reading-modal-title">
        <div class="istqb-modal-header">
          <div>
            <div class="istqb-modal-section-id">${section.id} · ${section.k} · Day ${section.sprintDay}</div>
            <div class="istqb-modal-title-zh" id="reading-modal-title">${getLangText(section.title_zh, '')}</div>
            <div class="istqb-modal-title-en">${getLangText('', section.title_en)}</div>
          </div>
          <button class="istqb-modal-close" id="close-reading-modal" aria-label="關閉教材">&times;</button>
        </div>
        <div class="istqb-modal-body">
          ${state.langMode !== 'en' ? `<div class="istqb-modal-content-zh">${section.content_zh}</div>` : ''}
          ${state.langMode !== 'zh' ? `<div class="istqb-modal-content-en">${section.content_en}</div>` : ''}
          ${state.langMode !== 'en' ? renderStructuredReading(reading) : ''}
          ${lo ? `
            <div class="istqb-modal-lo">
              <div class="istqb-modal-lo-label">學習目標 Learning Objective</div>
              <div><span class="istqb-modal-lo-code">${lo.code} (${lo.k})</span></div>
              ${state.langMode !== 'en' ? `<div style="margin-top:0.5rem;">${lo.zh}</div>` : ''}
              ${state.langMode !== 'zh' ? `<div style="margin-top:0.25rem;color:var(--istqb-text-en);font-size:0.9rem;">${lo.en}</div>` : ''}
            </div>
          ` : ''}
        </div>
        <div class="istqb-modal-footer">
          <div>
            ${state.readUnits.includes(section.id) ? '<span style="color:var(--istqb-success);">✓ 已標記為閱讀完成</span>' : ''}
          </div>
          <div style="display:flex;gap:0.5rem;">
            <button class="istqb-btn istqb-btn-secondary" id="close-reading-modal-2">關閉</button>
            ${!state.readUnits.includes(section.id) ? `
              <button class="istqb-btn istqb-btn-primary" id="mark-read-btn" data-section="${section.id}">
                ✓ 標記為已閱讀 (+${DATA.XP_READING_COMPLETE} XP)
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('active'));
  }

  function openExtraReading(extraId) {
    const extras = Object.values(getSprintReadings().extras || {}).flat();
    const extra = extras.find(item => item.id === extraId);
    if (!extra) return;

    const existing = document.getElementById('reading-modal');
    if (existing) existing.remove();
    readingReturnToDay = openSprintDay;

    const overlay = document.createElement('div');
    overlay.className = 'istqb-modal-overlay istqb-reading-overlay';
    overlay.id = 'reading-modal';
    overlay.innerHTML = `
      <div class="istqb-modal" role="dialog" aria-modal="true" aria-labelledby="reading-modal-title">
        <div class="istqb-modal-header">
          <div>
            <div class="istqb-modal-section-id">${escapeHtml(extra.k)} · ${escapeHtml(extra.lo)}</div>
            <div class="istqb-modal-title-zh" id="reading-modal-title">${escapeHtml(extra.title)}</div>
          </div>
          <button class="istqb-modal-close" id="close-reading-modal" aria-label="關閉教材">&times;</button>
        </div>
        <div class="istqb-modal-body">
          <div class="istqb-modal-content-zh">${escapeHtml(extra.summary || '')}</div>
          ${renderStructuredReading(extra)}
        </div>
        <div class="istqb-modal-footer">
          <div></div>
          <div style="display:flex;gap:0.5rem;">
            <button class="istqb-btn istqb-btn-secondary" id="close-reading-modal-2">關閉</button>
            ${extra.openQuiz ? '<button class="istqb-btn istqb-btn-primary" id="sprint-start-review-quiz">前往題庫練習</button>' : ''}
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('active'));
  }

  function closeReadingModal() {
    const modal = document.getElementById('reading-modal');
    if (modal) {
      modal.classList.remove('active');
      setTimeout(() => modal.remove(), 300);
    }
    if (readingReturnToDay) {
      const day = readingReturnToDay;
      readingReturnToDay = null;
      openSprintDay = day;
      const dayModal = document.getElementById('sprint-day-modal');
      if (dayModal) {
        dayModal.remove();
        openSprintDayModal(day);
      }
    }
  }

  // Flashcards Panel
  function renderFlashcardsPanel(panel) {
    updateFilteredFlashcards();
    const knownCount = Object.values(state.flashcards).filter(v => v === 'known').length;
    
    const html = `
      <div class="istqb-flashcard-controls">
        <div class="istqb-flashcard-filter">
          <button class="istqb-filter-btn ${flashcardFilter === 'all' ? 'active' : ''}" data-filter="all">全部 (${DATA.FLASHCARDS.length})</button>
          ${DATA.CHAPTERS.map(c => {
            const count = DATA.FLASHCARDS.filter(f => f.chapter === c.id).length;
            return count > 0 ? `<button class="istqb-filter-btn ${flashcardFilter === 'ch' + c.id ? 'active' : ''}" data-filter="ch${c.id}">Ch${c.id} (${count})</button>` : '';
          }).join('')}
          <button class="istqb-filter-btn ${flashcardFilter === 'unknown' ? 'active' : ''}" data-filter="unknown">未熟記</button>
        </div>
        <div class="istqb-flashcard-progress">
          已熟記: ${knownCount}/${DATA.FLASHCARDS.length}
        </div>
      </div>
      <div class="istqb-flashcard-stage" id="flashcard-stage">
        ${renderFlashcard()}
      </div>
      <div class="istqb-flashcard-nav">
        <button class="istqb-flashcard-nav-btn" id="fc-prev" ${currentFlashcardIndex === 0 ? 'disabled' : ''}>◀</button>
        <span style="color:var(--istqb-text-muted);">${currentFlashcardIndex + 1} / ${filteredFlashcards.length}</span>
        <button class="istqb-flashcard-nav-btn" id="fc-next" ${currentFlashcardIndex >= filteredFlashcards.length - 1 ? 'disabled' : ''}>▶</button>
      </div>
      <div class="istqb-flashcard-actions" style="justify-content:center;margin-top:1rem;">
        <button class="istqb-btn istqb-btn-danger istqb-flashcard-action" id="fc-unknown">❌ 再複習</button>
        <button class="istqb-btn istqb-btn-accent istqb-flashcard-action" id="fc-known">✓ 已熟記 (+${DATA.XP_FLASHCARD_KNOWN} XP)</button>
      </div>
    `;
    panel.innerHTML = html;
  }

  function updateFilteredFlashcards() {
    if (flashcardFilter === 'all') {
      filteredFlashcards = [...DATA.FLASHCARDS];
    } else if (flashcardFilter === 'unknown') {
      filteredFlashcards = DATA.FLASHCARDS.filter(f => state.flashcards[f.id] !== 'known');
    } else if (flashcardFilter.startsWith('ch')) {
      const chNum = parseInt(flashcardFilter.replace('ch', ''));
      filteredFlashcards = DATA.FLASHCARDS.filter(f => f.chapter === chNum);
    } else {
      filteredFlashcards = [...DATA.FLASHCARDS];
    }
    
    if (currentFlashcardIndex >= filteredFlashcards.length) {
      currentFlashcardIndex = Math.max(0, filteredFlashcards.length - 1);
    }
  }

  function renderFlashcard() {
    if (filteredFlashcards.length === 0) {
      return '<div style="text-align:center;color:var(--istqb-text-muted);padding:2rem;">沒有符合條件的術語卡</div>';
    }

    const card = filteredFlashcards[currentFlashcardIndex];
    if (!card) return '';

    const isKnown = state.flashcards[card.id] === 'known';

    return `
      <div class="istqb-flashcard" id="flashcard">
        <div class="istqb-flashcard-face istqb-flashcard-front">
          <div class="istqb-flashcard-chapter">Chapter ${card.chapter} ${isKnown ? '✓ 已熟記' : ''}</div>
          <div class="istqb-flashcard-term-en">${card.term_en}</div>
          <div class="istqb-flashcard-term-zh">${getLangText(card.term_zh, '')}</div>
          <div class="istqb-flashcard-hint">點擊翻轉查看定義</div>
        </div>
        <div class="istqb-flashcard-face istqb-flashcard-back">
          ${state.langMode !== 'en' ? `<div class="istqb-flashcard-def-zh">${card.def_zh}</div>` : ''}
          ${state.langMode !== 'zh' ? `<div class="istqb-flashcard-def-en">${card.def_en}</div>` : ''}
          ${card.tip ? `<div class="istqb-flashcard-tip">💡 ${card.tip}</div>` : ''}
        </div>
      </div>
    `;
  }

  // Quiz Panel
  function renderQuizPanel(panel) {
    if (quizState && quizState.inProgress) {
      renderQuizQuestion(panel);
    } else if (quizState && quizState.finished) {
      renderQuizResult(panel);
    } else {
      renderQuizSetup(panel);
    }
  }

  function renderQuizSetup(panel) {
    const wrongCount = state.wrongBook.length;
    
    const html = `
      <div class="istqb-quiz-setup">
        <div class="istqb-quiz-setup-title">📝 題庫練習設定</div>
        <div class="istqb-quiz-options">
          <div class="istqb-quiz-option">
            <label>題目範圍：</label>
            <select id="quiz-scope">
              <option value="all">全部 28 題</option>
              ${DATA.CHAPTERS.map(c => {
                const count = DATA.QUESTIONS.filter(q => q.chapter === c.id).length;
                return `<option value="ch${c.id}">第 ${c.id} 章 (${count} 題)</option>`;
              }).join('')}
              ${wrongCount > 0 ? `<option value="wrong">錯題本 (${wrongCount} 題)</option>` : ''}
            </select>
          </div>
          <div class="istqb-quiz-option">
            <label>題數：</label>
            <select id="quiz-count">
              <option value="5">5 題</option>
              <option value="10">10 題</option>
              <option value="20">20 題</option>
              <option value="all">全部</option>
            </select>
          </div>
          <div class="istqb-quiz-option">
            <input type="checkbox" id="quiz-timer" ${state.examTimerOn ? 'checked' : ''}>
            <label for="quiz-timer">啟用考試計時（1 分鐘/題）</label>
          </div>
          <div class="istqb-quiz-option">
            <input type="checkbox" id="quiz-shuffle" checked>
            <label for="quiz-shuffle">隨機打亂題目順序</label>
          </div>
        </div>
        <button class="istqb-btn istqb-btn-primary istqb-quiz-start-btn" id="start-quiz">開始練習</button>
      </div>
    `;
    panel.innerHTML = html;
  }

  function startQuiz() {
    const scope = document.getElementById('quiz-scope').value;
    const countVal = document.getElementById('quiz-count').value;
    const timerOn = document.getElementById('quiz-timer').checked;
    const shuffle = document.getElementById('quiz-shuffle').checked;

    state.examTimerOn = timerOn;
    saveState();

    let questions = [];
    if (scope === 'all') {
      questions = [...DATA.QUESTIONS];
    } else if (scope === 'wrong') {
      questions = DATA.QUESTIONS.filter(q => state.wrongBook.includes(q.id));
    } else if (scope.startsWith('ch')) {
      const chNum = parseInt(scope.replace('ch', ''));
      questions = DATA.QUESTIONS.filter(q => q.chapter === chNum);
    }

    if (shuffle) {
      questions = shuffleArray(questions);
    }

    const count = countVal === 'all' ? questions.length : parseInt(countVal);
    questions = questions.slice(0, Math.min(count, questions.length));

    if (questions.length === 0) {
      showToast('沒有符合條件的題目', 'error');
      return;
    }

    quizState = {
      inProgress: true,
      finished: false,
      questions: questions,
      currentIndex: 0,
      answers: {},
      correct: 0,
      wrong: 0,
      timerOn: timerOn,
      timePerQuestion: 60,
      timeRemaining: timerOn ? 60 : 0,
      selectedOption: null,
      showExplain: false
    };

    state.hearts = 3;
    saveState();
    updateStats();

    if (timerOn) {
      startQuizTimer();
    }

    renderPanel('quiz');
  }

  function startQuizTimer() {
    if (quizTimer) clearInterval(quizTimer);
    quizState.timeRemaining = quizState.timePerQuestion;
    
    quizTimer = setInterval(() => {
      quizState.timeRemaining--;
      updateTimerDisplay();
      
      if (quizState.timeRemaining <= 0) {
        handleTimeout();
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const timerEl = document.getElementById('quiz-timer-display');
    if (timerEl && quizState.timerOn) {
      const mins = Math.floor(quizState.timeRemaining / 60);
      const secs = quizState.timeRemaining % 60;
      timerEl.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
      timerEl.classList.toggle('warning', quizState.timeRemaining <= 10);
    }
  }

  function handleTimeout() {
    if (quizTimer) clearInterval(quizTimer);
    
    if (!quizState.showExplain) {
      quizState.selectedOption = -1;
      quizState.showExplain = true;
      quizState.wrong++;
      state.combo = 0;
      state.hearts = Math.max(0, state.hearts - 1);
      
      const q = quizState.questions[quizState.currentIndex];
      if (!state.wrongBook.includes(q.id)) {
        state.wrongBook.push(q.id);
      }
      
      saveState();
      updateStats();
      renderPanel('quiz');
    }
  }

  function renderQuizQuestion(panel) {
    const q = quizState.questions[quizState.currentIndex];
    if (!q) return;

    const labels = ['A', 'B', 'C', 'D'];

    const html = `
      <div class="istqb-quiz-question">
        <div class="istqb-quiz-header">
          <div class="istqb-quiz-progress">題目 ${quizState.currentIndex + 1} / ${quizState.questions.length}</div>
          ${quizState.timerOn ? `<div class="istqb-quiz-timer" id="quiz-timer-display">${Math.floor(quizState.timeRemaining / 60)}:${(quizState.timeRemaining % 60).toString().padStart(2, '0')}</div>` : ''}
          <div class="istqb-quiz-chapter-tag">第 ${q.chapter} 章 · ${q.lo} · ${q.tag}</div>
        </div>
        <div class="istqb-quiz-prompt">
          ${state.langMode !== 'en' ? `<div class="istqb-quiz-prompt-zh">${q.prompt_zh}</div>` : ''}
          ${state.langMode !== 'zh' ? `<div class="istqb-quiz-prompt-en">${q.prompt_en}</div>` : ''}
        </div>
        <div class="istqb-quiz-choices">
          ${q.options_zh.map((opt_zh, i) => {
            const opt_en = q.options_en[i];
            let classes = 'istqb-quiz-choice';
            if (quizState.showExplain) {
              classes += ' disabled';
              if (i === q.answer) classes += ' correct';
              else if (i === quizState.selectedOption) classes += ' incorrect';
            } else if (quizState.selectedOption === i) {
              classes += ' selected';
            }
            return `
              <div class="${classes}" data-option="${i}">
                <div class="istqb-quiz-choice-label">${labels[i]}</div>
                <div class="istqb-quiz-choice-text">
                  ${state.langMode !== 'en' ? `<div class="istqb-quiz-choice-zh">${opt_zh}</div>` : ''}
                  ${state.langMode !== 'zh' ? `<div class="istqb-quiz-choice-en">${opt_en}</div>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="istqb-quiz-explain ${quizState.showExplain ? 'visible' : ''}">
          <div class="istqb-quiz-explain-label">📚 解析</div>
          ${state.langMode !== 'en' ? `<div class="istqb-quiz-explain-zh">${q.explain_zh}</div>` : ''}
          ${state.langMode !== 'zh' ? `<div class="istqb-quiz-explain-en">${q.explain_en}</div>` : ''}
        </div>
        <div class="istqb-quiz-actions">
          <button class="istqb-btn istqb-btn-secondary" id="quit-quiz">放棄練習</button>
          ${!quizState.showExplain ? `
            <button class="istqb-btn istqb-btn-primary" id="submit-answer" ${quizState.selectedOption === null ? 'disabled' : ''}>
              確認作答
            </button>
          ` : `
            <button class="istqb-btn istqb-btn-primary" id="next-question">
              ${quizState.currentIndex < quizState.questions.length - 1 ? '下一題 →' : '查看結果'}
            </button>
          `}
        </div>
      </div>
    `;
    panel.innerHTML = html;
  }

  function selectOption(optionIndex) {
    if (quizState.showExplain) return;
    quizState.selectedOption = optionIndex;
    renderPanel('quiz');
  }

  function submitAnswer() {
    if (quizState.selectedOption === null) return;
    if (quizTimer) clearInterval(quizTimer);

    const q = quizState.questions[quizState.currentIndex];
    const isCorrect = quizState.selectedOption === q.answer;

    quizState.showExplain = true;
    quizState.answers[q.id] = quizState.selectedOption;

    if (isCorrect) {
      quizState.correct++;
      state.combo++;
      if (state.combo > state.bestCombo) {
        state.bestCombo = state.combo;
      }
      
      let xpGain = DATA.XP_QUIZ_CORRECT;
      if (state.combo >= DATA.COMBO_THRESHOLD) {
        xpGain += DATA.XP_COMBO_BONUS;
        showToast(`+${xpGain} XP (含連擊獎勵!)`, 'xp');
      } else {
        showToast(`+${xpGain} XP`, 'xp');
      }
      state.xp += xpGain;

      const wrongIdx = state.wrongBook.indexOf(q.id);
      if (wrongIdx > -1) {
        state.wrongBook.splice(wrongIdx, 1);
      }
    } else {
      quizState.wrong++;
      state.combo = 0;
      state.hearts = Math.max(0, state.hearts - 1);
      
      if (!state.wrongBook.includes(q.id)) {
        state.wrongBook.push(q.id);
      }
      
      showToast('答錯了，繼續加油！', 'error');
    }

    state.answered[q.id] = quizState.selectedOption;
    saveState();
    updateStats();
    checkBadges();
    renderPanel('quiz');
  }

  function nextQuestion() {
    if (quizState.currentIndex < quizState.questions.length - 1) {
      quizState.currentIndex++;
      quizState.selectedOption = null;
      quizState.showExplain = false;
      
      if (quizState.timerOn) {
        startQuizTimer();
      }
      
      renderPanel('quiz');
    } else {
      quizState.inProgress = false;
      quizState.finished = true;
      if (quizTimer) clearInterval(quizTimer);
      renderPanel('quiz');
    }
  }

  function renderQuizResult(panel) {
    const total = quizState.questions.length;
    const correct = quizState.correct;
    const percent = Math.round((correct / total) * 100);
    const passed = percent >= 70;

    const icon = passed ? '🎉' : '📚';
    const title = passed ? '恭喜通過！' : '再接再厲！';

    const html = `
      <div class="istqb-quiz-result">
        <div class="istqb-quiz-result-icon">${icon}</div>
        <div class="istqb-quiz-result-title">${title}</div>
        <div class="istqb-quiz-result-score">${correct} / ${total} (${percent}%)</div>
        <div class="istqb-quiz-result-stats">
          <div class="istqb-quiz-result-stat">
            <div class="istqb-quiz-result-stat-value" style="color:var(--istqb-success);">${correct}</div>
            <div class="istqb-quiz-result-stat-label">答對</div>
          </div>
          <div class="istqb-quiz-result-stat">
            <div class="istqb-quiz-result-stat-value" style="color:var(--istqb-danger);">${quizState.wrong}</div>
            <div class="istqb-quiz-result-stat-label">答錯</div>
          </div>
          <div class="istqb-quiz-result-stat">
            <div class="istqb-quiz-result-stat-value" style="color:var(--istqb-accent);">${state.bestCombo}</div>
            <div class="istqb-quiz-result-stat-label">最高連擊</div>
          </div>
        </div>
        <div class="istqb-quiz-result-actions">
          <button class="istqb-btn istqb-btn-secondary" id="back-to-setup">返回設定</button>
          <button class="istqb-btn istqb-btn-primary" id="retry-quiz">再練一次</button>
          ${state.wrongBook.length > 0 ? `<button class="istqb-btn istqb-btn-danger" id="practice-wrong">練習錯題 (${state.wrongBook.length})</button>` : ''}
        </div>
      </div>
    `;
    panel.innerHTML = html;
  }

  function quitQuiz() {
    if (quizTimer) clearInterval(quizTimer);
    quizState = null;
    renderPanel('quiz');
  }

  // Badges Panel
  function renderBadgesPanel(panel) {
    const html = `
      <div class="istqb-badge-grid">
        ${DATA.BADGES.map(badge => {
          const earned = state.badges.includes(badge.id);
          return `
            <div class="istqb-badge-card ${earned ? 'earned' : ''}">
              <div class="istqb-badge-emoji">${badge.emoji}</div>
              <div class="istqb-badge-name-zh">${getLangText(badge.name_zh, '')}</div>
              <div class="istqb-badge-name-en">${getLangText('', badge.name_en)}</div>
              <div class="istqb-badge-condition">
                ${state.langMode !== 'en' ? badge.condition_zh : ''}
                ${state.langMode === 'bilingual' ? '<br>' : ''}
                ${state.langMode !== 'zh' ? badge.condition_en : ''}
              </div>
              ${earned ? '<div style="margin-top:0.5rem;color:var(--istqb-success);font-size:0.8rem;">✓ 已獲得</div>' : ''}
            </div>
          `;
        }).join('')}
      </div>
      
      <div style="margin-top:2rem;">
        <h3 style="margin-bottom:1rem;color:var(--istqb-primary-light);">📕 錯題本 (${state.wrongBook.length})</h3>
        ${state.wrongBook.length === 0 ? `
          <div class="istqb-wrongbook-empty">
            <div style="font-size:2rem;margin-bottom:0.5rem;">🎉</div>
            <div>太棒了！目前沒有錯題</div>
          </div>
        ` : `
          <div class="istqb-wrongbook-list">
            ${state.wrongBook.map(qid => {
              const q = DATA.QUESTIONS.find(x => x.id === qid);
              if (!q) return '';
              return `
                <div class="istqb-wrongbook-item">
                  <div class="istqb-wrongbook-header">
                    <span class="istqb-wrongbook-id">${q.id} · 第 ${q.chapter} 章</span>
                    <button class="istqb-wrongbook-remove" data-qid="${q.id}">✕ 移除</button>
                  </div>
                  <div>${state.langMode !== 'en' ? q.prompt_zh : ''}</div>
                  ${state.langMode !== 'zh' ? `<div style="color:var(--istqb-text-en);font-size:0.9rem;margin-top:0.25rem;">${q.prompt_en}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;
    panel.innerHTML = html;
  }

  // Badge Checking
  function checkBadges() {
    let newBadge = false;

    DATA.BADGES.forEach(badge => {
      if (state.badges.includes(badge.id)) return;

      let earned = false;

      switch (badge.id) {
        case 'B1': {
          const ch1Sections = DATA.SECTIONS.filter(s => s.chapter === 1);
          earned = ch1Sections.every(s => state.readUnits.includes(s.id));
          break;
        }
        case 'B2': {
          const ch2Sections = DATA.SECTIONS.filter(s => s.chapter === 2);
          const allRead = ch2Sections.every(s => state.readUnits.includes(s.id));
          const ch2Qs = DATA.QUESTIONS.filter(q => q.chapter === 2);
          const ch2Answered = ch2Qs.filter(q => state.answered[q.id] !== undefined);
          const ch2Correct = ch2Qs.filter(q => state.answered[q.id] === q.answer);
          const accuracy = ch2Answered.length > 0 ? (ch2Correct.length / ch2Answered.length) : 0;
          earned = allRead && accuracy >= 0.7 && ch2Answered.length > 0;
          break;
        }
        case 'B3': {
          const ch3Sections = DATA.SECTIONS.filter(s => s.chapter === 3);
          const allRead = ch3Sections.every(s => state.readUnits.includes(s.id));
          const ch3Qs = DATA.QUESTIONS.filter(q => q.chapter === 3);
          const ch3Answered = ch3Qs.filter(q => state.answered[q.id] !== undefined);
          const ch3Correct = ch3Qs.filter(q => state.answered[q.id] === q.answer);
          const accuracy = ch3Answered.length > 0 ? (ch3Correct.length / ch3Answered.length) : 0;
          earned = allRead && accuracy >= 0.7 && ch3Answered.length > 0;
          break;
        }
        case 'B4': {
          const ch4Sections = DATA.SECTIONS.filter(s => s.chapter === 4);
          earned = ch4Sections.every(s => state.readUnits.includes(s.id));
          break;
        }
        case 'B5': {
          earned = DATA.FLASHCARDS.every(f => state.flashcards[f.id] === 'known');
          break;
        }
        case 'B6': {
          const allDaysComplete = DATA.SPRINT_DAYS.every(d => state.sprintDays[d.day] === true);
          const allQsAnswered = DATA.QUESTIONS.filter(q => state.answered[q.id] !== undefined);
          const allQsCorrect = DATA.QUESTIONS.filter(q => state.answered[q.id] === q.answer);
          const accuracy = allQsAnswered.length > 0 ? (allQsCorrect.length / allQsAnswered.length) : 0;
          earned = allDaysComplete && accuracy >= 0.7 && allQsAnswered.length >= 10;
          break;
        }
      }

      if (earned) {
        state.badges.push(badge.id);
        newBadge = true;
        showToast(`🏆 獲得徽章：${badge.name_zh}！`, 'success');
      }
    });

    if (newBadge) {
      saveState();
      renderTabs();
    }
  }

  // Event Binding
  function bindEvents() {
    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeydown);
    document.addEventListener('change', handleChange);
  }

  function handleChange(e) {
    const target = e.target;
    if (target.matches('.istqb-sprint-check input')) {
      const day = parseInt(target.dataset.day, 10);
      state.sprintDays[day] = target.checked;
      saveState();
      checkBadges();
      renderPanel('sprint');
    }
  }

  function handleKeydown(e) {
    if (e.key === 'Escape') {
      if (document.getElementById('reading-modal')) {
        closeReadingModal();
        return;
      }
      if (document.getElementById('sprint-day-modal')) {
        closeSprintDayModal();
      }
      return;
    }

    const card = e.target.closest?.('.istqb-sprint-card');
    if (!card) return;
    if (e.target.closest('.istqb-sprint-check')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openSprintDayModal(card.dataset.day);
    }
  }

  function handleClick(e) {
    const target = e.target;

    // Language toggle
    if (target.matches('.istqb-lang-btn')) {
      state.langMode = target.dataset.lang;
      saveState();
      renderHeader();
      renderPanel(currentTab);
      return;
    }

    // Tab switching
    if (target.matches('.istqb-tab')) {
      currentTab = target.dataset.tab;
      renderTabs();
      renderPanel(currentTab);
      return;
    }

    // Sprint checkbox area should not open the day card
    if (target.closest('.istqb-sprint-check')) {
      return;
    }

    // Sprint day card
    if (target.closest('.istqb-sprint-card')) {
      openSprintDayModal(target.closest('.istqb-sprint-card').dataset.day);
      return;
    }

    // Sprint day material
    if (target.closest('.istqb-sprint-material')) {
      const material = target.closest('.istqb-sprint-material');
      if (material.dataset.section) {
        openReadingModal(material.dataset.section);
      } else if (material.dataset.extra) {
        openExtraReading(material.dataset.extra);
      }
      return;
    }

    if (target.id === 'close-sprint-day-modal' || target.id === 'close-sprint-day-modal-2') {
      closeSprintDayModal();
      return;
    }

    if (target.id === 'sprint-start-review-quiz') {
      closeReadingModal();
      closeSprintDayModal(true);
      currentTab = 'quiz';
      renderTabs();
      renderPanel('quiz');
      return;
    }

    // Chapter toggle
    if (target.closest('.istqb-chapter-header')) {
      const chapter = target.closest('.istqb-chapter');
      if (chapter) {
        chapter.classList.toggle('expanded');
      }
      return;
    }

    // Section click
    if (target.closest('.istqb-section')) {
      const sectionEl = target.closest('.istqb-section');
      openReadingModal(sectionEl.dataset.section);
      return;
    }

    // Close reading modal
    if (target.id === 'close-reading-modal' || target.id === 'close-reading-modal-2') {
      closeReadingModal();
      return;
    }

    // Mark as read
    if (target.id === 'mark-read-btn') {
      const sectionId = target.dataset.section;
      if (!state.readUnits.includes(sectionId)) {
        state.readUnits.push(sectionId);
        state.xp += DATA.XP_READING_COMPLETE;
        saveState();
        updateStats();
        checkBadges();
        showToast(`+${DATA.XP_READING_COMPLETE} XP`, 'xp');
      }
      closeReadingModal();
      if (currentTab === 'curriculum') {
        renderPanel('curriculum');
      } else if (currentTab === 'sprint') {
        refreshSprintDayModal();
      }
      return;
    }

    // Flashcard filter
    if (target.matches('.istqb-filter-btn')) {
      flashcardFilter = target.dataset.filter;
      currentFlashcardIndex = 0;
      renderPanel('flashcards');
      return;
    }

    // Flashcard flip
    if (target.closest('#flashcard')) {
      const card = document.getElementById('flashcard');
      if (card) card.classList.toggle('flipped');
      return;
    }

    // Flashcard navigation
    if (target.id === 'fc-prev' && currentFlashcardIndex > 0) {
      currentFlashcardIndex--;
      renderPanel('flashcards');
      return;
    }
    if (target.id === 'fc-next' && currentFlashcardIndex < filteredFlashcards.length - 1) {
      currentFlashcardIndex++;
      renderPanel('flashcards');
      return;
    }

    // Flashcard known/unknown
    if (target.id === 'fc-known') {
      const card = filteredFlashcards[currentFlashcardIndex];
      if (card && state.flashcards[card.id] !== 'known') {
        state.flashcards[card.id] = 'known';
        state.xp += DATA.XP_FLASHCARD_KNOWN;
        saveState();
        updateStats();
        checkBadges();
        showToast(`+${DATA.XP_FLASHCARD_KNOWN} XP`, 'xp');
      }
      if (currentFlashcardIndex < filteredFlashcards.length - 1) {
        currentFlashcardIndex++;
      }
      renderPanel('flashcards');
      return;
    }
    if (target.id === 'fc-unknown') {
      const card = filteredFlashcards[currentFlashcardIndex];
      if (card) {
        state.flashcards[card.id] = 'unknown';
        saveState();
      }
      if (currentFlashcardIndex < filteredFlashcards.length - 1) {
        currentFlashcardIndex++;
      }
      renderPanel('flashcards');
      return;
    }

    // Quiz
    if (target.id === 'start-quiz') {
      startQuiz();
      return;
    }
    if (target.closest('.istqb-quiz-choice') && !target.closest('.istqb-quiz-choice').classList.contains('disabled')) {
      const optionIndex = parseInt(target.closest('.istqb-quiz-choice').dataset.option);
      selectOption(optionIndex);
      return;
    }
    if (target.id === 'submit-answer') {
      submitAnswer();
      return;
    }
    if (target.id === 'next-question') {
      nextQuestion();
      return;
    }
    if (target.id === 'quit-quiz') {
      quitQuiz();
      return;
    }
    if (target.id === 'back-to-setup') {
      quizState = null;
      renderPanel('quiz');
      return;
    }
    if (target.id === 'retry-quiz') {
      quizState = null;
      renderPanel('quiz');
      setTimeout(() => {
        const btn = document.getElementById('start-quiz');
        if (btn) btn.click();
      }, 100);
      return;
    }
    if (target.id === 'practice-wrong') {
      quizState = null;
      renderPanel('quiz');
      setTimeout(() => {
        const scope = document.getElementById('quiz-scope');
        if (scope) scope.value = 'wrong';
        const btn = document.getElementById('start-quiz');
        if (btn) btn.click();
      }, 100);
      return;
    }

    // Wrong book remove
    if (target.matches('.istqb-wrongbook-remove')) {
      const qid = target.dataset.qid;
      const idx = state.wrongBook.indexOf(qid);
      if (idx > -1) {
        state.wrongBook.splice(idx, 1);
        saveState();
        renderPanel('badges');
      }
      return;
    }

    // Click outside modal to close
    if (target.id === 'reading-modal') {
      closeReadingModal();
      return;
    }
    if (target.id === 'sprint-day-modal') {
      closeSprintDayModal();
      return;
    }
  }

  // Utilities
  function getLangText(zh, en) {
    switch (state.langMode) {
      case 'zh': return zh || '';
      case 'en': return en || '';
      default: return zh || en || '';
    }
  }

  function shuffleArray(arr) {
    const result = [...arr];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function showToast(message, type = 'success') {
    const existing = document.querySelector('.istqb-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `istqb-toast ${type}`;
    toast.innerHTML = `<span>${type === 'xp' ? '⭐' : type === 'success' ? '✓' : '!'}</span><span>${message}</span>`;
    document.body.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('visible'));
    setTimeout(() => {
      toast.classList.remove('visible');
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

  // Public API
  window.istqbApp = {
    switchAuthTab,
    handleLogin,
    handleRegister,
    handleLogout,
    showUserMenu
  };

  // Start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
