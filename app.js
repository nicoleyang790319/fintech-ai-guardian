/**
 * Fintech AI 守護者 v2 - 主應用程式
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
    abilityScores: [...GAME_DATA.NICOLE_SCORES],
    dimensionScores: { tech: 0, problem: 0, integration: 0, data: 0, collab: 0 },
    answeredQuestions: {},
    stageAttempts: {}
  };

  // ========== DOM 快取 ==========
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  // ========== 初始化 ==========
  function init() {
    loadSaveData();
    renderTopNav();
    renderBottomTabs();
    renderAllPages();
    switchTab('challenge');
    setupEventListeners();
  }

  // ========== localStorage 管理 ==========
  function loadSaveData() {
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
        state.abilityScores = v1.abilityScores || [...GAME_DATA.NICOLE_SCORES];
        saveData();
        console.log('Migrated from v1 to v2');
      } catch (e) {
        console.error('Failed to migrate v1 data:', e);
      }
    }

    state.level = calculateLevel(state.xp);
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
    const nextLevel = GAME_DATA.LEVELS.find(l => l.level === state.level + 1);
    const progress = nextLevel ? ((state.xp - info.minXP) / (nextLevel.minXP - info.minXP) * 100) : 100;
    
    const nav = document.createElement('header');
    nav.className = 'top-nav';
    nav.innerHTML = `
      <div class="top-nav__logo">
        <span class="top-nav__logo-icon">🛡️</span>
        <span>AI 守護者</span>
      </div>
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
    `;
    const container = $('.app-container');
    container.prepend(nav);
  }

  function updateTopNav() {
    const xpDisplay = $('#xp-display');
    if (xpDisplay) xpDisplay.textContent = state.xp;
  }

  // ========== 渲染底部分頁 ==========
  function renderBottomTabs() {
    const tabs = document.createElement('nav');
    tabs.className = 'bottom-tabs';
    tabs.innerHTML = `
      <button class="tab-btn active" data-tab="challenge">
        <span class="tab-btn__icon">🏠</span>
        <span class="tab-btn__label">闖關</span>
      </button>
      <button class="tab-btn" data-tab="curriculum">
        <span class="tab-btn__icon">📖</span>
        <span class="tab-btn__label">課程</span>
      </button>
      <button class="tab-btn" data-tab="guide">
        <span class="tab-btn__icon">📚</span>
        <span class="tab-btn__label">寶典</span>
      </button>
      <button class="tab-btn" data-tab="assessment">
        <span class="tab-btn__icon">📊</span>
        <span class="tab-btn__label">自評</span>
      </button>
    `;
    const container = $('.app-container');
    container.appendChild(tabs);
  }

  // ========== 分頁切換 ==========
  function switchTab(tabId) {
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

  // ========== 闘關頁面 ==========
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
      <h2 class="section-title">🏠 闘關地圖</h2>
      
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
  function renderAssessmentPage() {
    const page = $('#page-assessment');
    
    page.innerHTML = `
      <h2 class="section-title">📊 能力自評</h2>
      
      <!-- 12 項能力雷達圖（1-4 分制）-->
      <div class="guide-section">
        <h3 class="guide-section__title">
          🎯 指引 12 項能力自評
          <span class="guide-section__source">1-4 分制</span>
        </h3>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: var(--spacing-md);">
          依指引表 2 的 12 項能力進行自評，預載 Nicole（QA Lead）的分數作為參考。
        </p>
        <div class="radar-container">
          <canvas id="ability-radar" width="300" height="300"></canvas>
        </div>
        <div class="assessment-form" id="ability-form"></div>
      </div>
      
      <!-- 分隔線 -->
      <hr style="border: none; border-top: 2px dashed var(--bg-hover); margin: var(--spacing-xl) 0;">
      
      <!-- 5 大面向自評（1-5 分制）-->
      <div class="guide-section">
        <h3 class="guide-section__title">
          📈 附表：個人 AI 能力評估（5 大面向）
          <span class="guide-section__source">1-5 分制</span>
        </h3>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: var(--spacing-md);">
          此評估旨在了解個人於各能力面向之現況程度，無標準答案，請依實際理解程度填答。
          <br><span style="color: var(--text-muted);">簡化版，完整題組請見附表「個人 AI 能力評估表單」</span>
        </p>
        <div class="assessment-form" id="dimension-form"></div>
        
        <div id="dimension-result" style="margin-top: var(--spacing-lg); display: none;">
          <h4 style="color: var(--text-primary); margin-bottom: var(--spacing-md);">📊 評估結果</h4>
          <div class="radar-container">
            <canvas id="dimension-radar" width="300" height="300"></canvas>
          </div>
          <div id="dimension-interpretation"></div>
        </div>
      </div>
    `;
    
    renderAbilityForm();
    renderDimensionForm();
    drawAbilityRadar();
    
    if (Object.values(state.dimensionScores).some(v => v > 0)) {
      showDimensionResult();
    }
  }

  function renderAbilityForm() {
    const container = $('#ability-form');
    if (!container) return;
    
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
            <button class="rating-btn ${state.abilityScores[i] === score ? 'selected' : ''}" 
                    onclick="app.setAbilityScore(${i}, ${score})">
              <span class="rating-btn__score">${score}</span>
              ${GAME_DATA.SCORE_LABELS[score - 1]}
            </button>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  function setAbilityScore(index, score) {
    state.abilityScores[index] = score;
    saveData();
    renderAbilityForm();
    drawAbilityRadar();
  }

  function renderDimensionForm() {
    const container = $('#dimension-form');
    if (!container) return;
    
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
            <button class="rating-btn ${state.dimensionScores[dim.id] === score ? 'selected' : ''}" 
                    onclick="app.setDimensionScore('${dim.id}', ${score})">
              <span class="rating-btn__score">${score}</span>
              ${GAME_DATA.DIMENSION_LABELS[score - 1]}
            </button>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  function setDimensionScore(dimId, score) {
    state.dimensionScores[dimId] = score;
    saveData();
    renderDimensionForm();
    showDimensionResult();
    checkBadges();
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
  function drawAbilityRadar() {
    const canvas = document.getElementById('ability-radar');
    if (!canvas) return;
    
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
    state.abilityScores.forEach((score, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const r = (score / 4) * radius;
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

  function drawDimensionRadar() {
    const canvas = document.getElementById('dimension-radar');
    if (!canvas) return;
    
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
    
    const scores = GAME_DATA.PERSONAL_DIMENSIONS.map(d => state.dimensionScores[d.id] || 0);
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
    setDimensionScore
  };

  // ========== 啟動 ==========
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
