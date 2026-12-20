(function () {
  const D = window.GAME_DATA;
  const LETTERS = ["A", "B", "C", "D"];
  const app = document.getElementById("app");

  const defaultState = () => ({
    xp: 0,
    combo: 0,
    maxCombo: 0,
    hearts: D.HEARTS_PER_STAGE,
    badges: [],
    clearedStages: [],
    currentStage: 1,
    currentQuestion: 0,
    screen: "home",
    tab: "map",
    cheatCollapsed: false,
    solved: {},
    awarded: {},
    selfScores: D.NICOLE_SCORES.slice(),
    usingNicolePreset: true,
    growth: Array(12).fill(0),
    lit: Array(12).fill(false),
    started: false,
    overlay: null,
    selected: null,
    locked: false,
    confirmReset: false,
  });

  let state = loadState();
  let toastTimer = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(D.STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        overlay: null,
        selected: null,
        locked: false,
        confirmReset: false,
      });
    } catch (err) {
      console.warn("存檔讀取失敗，改用新進度", err);
      return defaultState();
    }
  }

  function saveState() {
    const persist = {
      xp: state.xp,
      combo: state.combo,
      maxCombo: state.maxCombo,
      hearts: state.hearts,
      badges: state.badges,
      clearedStages: state.clearedStages,
      currentStage: state.currentStage,
      currentQuestion: state.currentQuestion,
      screen: state.screen,
      tab: state.tab,
      cheatCollapsed: state.cheatCollapsed,
      solved: state.solved,
      awarded: state.awarded,
      selfScores: state.selfScores,
      usingNicolePreset: state.usingNicolePreset,
      growth: state.growth,
      lit: state.lit,
      started: state.started,
    };
    localStorage.setItem(D.STORAGE_KEY, JSON.stringify(persist));
  }

  function levelInfo(xp) {
    let current = D.LEVELS[0];
    for (const item of D.LEVELS) {
      if (xp >= item.minXp) current = item;
    }
    const next = D.LEVELS.find((item) => item.lv === current.lv + 1);
    const floor = current.minXp;
    const ceil = next ? next.minXp : current.minXp + 400;
    const pct = Math.max(0, Math.min(100, ((xp - floor) / (ceil - floor)) * 100));
    return { current, next, pct };
  }

  function stageById(id) {
    return D.STAGES.find((s) => s.id === id);
  }

  function isUnlocked(stageId) {
    if (stageId === 1) return true;
    return state.clearedStages.includes(stageId - 1);
  }

  function displayScores() {
    return state.selfScores.map((score, i) => Math.min(4, score + (state.growth[i] || 0)));
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function footer() {
    return `<footer class="footer">來源標註：數位發展部數位產業署（ADI）《AI 產業人才認定指引 115v4.0》與附表《AI 產業人才賦能範本教材》。授權：CC-BY ADI、AIF。</footer>`;
  }

  function hud(showHearts) {
    const info = levelInfo(state.xp);
    const hearts = [0, 1, 2]
      .map((i) => `<span class="heart ${i < state.hearts ? "" : "lost"}" aria-hidden="true">❤️</span>`)
      .join("");
    return `
      <div class="hud">
        <div class="hud-main">
          <div class="hud-row">
            <span class="lv-pill">Lv.${info.current.lv} ${info.current.title}</span>
            <span class="combo-pill ${state.combo >= 2 ? "hot" : ""}">Combo ${state.combo}</span>
          </div>
          <div class="hud-row" style="margin-top:6px">
            <span>${state.xp} XP</span>
            <span class="muted">${info.next ? "下一級 " + info.next.minXp + " XP" : "已達最高等級"}</span>
          </div>
          <div class="xp-track" aria-hidden="true"><div class="xp-fill" style="width:${info.pct}%"></div></div>
        </div>
        <div class="hearts" aria-label="剩餘愛心 ${state.hearts} 顆">${showHearts ? hearts : "🛡️"}</div>
      </div>
    `;
  }

  function nav(active) {
    return `
      <nav class="nav" aria-label="主要導覽">
        <button type="button" data-tab="map" class="${active === "map" ? "active" : ""}">關卡</button>
        <button type="button" data-tab="abilities" class="${active === "abilities" ? "active" : ""}">能力</button>
        <button type="button" data-tab="save" class="${active === "save" ? "active" : ""}">存檔</button>
      </nav>
    `;
  }

  function radarSvg(scores) {
    const n = scores.length;
    const cx = 160;
    const cy = 158;
    const r = 92;
    const rings = [0.25, 0.5, 0.75, 1];
    const angle = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
    const pt = (i, ratio) => {
      const a = angle(i);
      return [cx + Math.cos(a) * r * ratio, cy + Math.sin(a) * r * ratio];
    };
    const ringPolys = rings
      .map((ratio) => {
        const pts = scores.map((_, i) => pt(i, ratio).join(",")).join(" ");
        return `<polygon points="${pts}" fill="none" stroke="rgba(147,168,192,0.28)" />`;
      })
      .join("");
    const axes = scores
      .map((_, i) => {
        const [x, y] = pt(i, 1);
        return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(147,168,192,0.22)" />`;
      })
      .join("");
    const valuePts = scores.map((s, i) => pt(i, Math.max(0.06, s / 4)).join(",")).join(" ");
    const labels = D.ABILITIES.map((ab, i) => {
      const [x, y] = pt(i, 1.28);
      return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" fill="#93a8c0" font-size="9">${ab.short}</text>`;
    }).join("");
    return `
      <svg viewBox="0 0 320 320" role="img" aria-label="十二項能力雷達圖">
        ${ringPolys}${axes}
        <polygon points="${valuePts}" fill="rgba(62,224,197,0.28)" stroke="#3ee0c5" stroke-width="2" />
        ${labels}
      </svg>
    `;
  }

  function abilityList(scores) {
    return D.ABILITIES.map((ab, i) => {
      const score = scores[i];
      const pct = (score / 4) * 100;
      const lit = state.lit[i];
      return `
        <div class="ability-row">
          <div class="ability-name">
            ${ab.id}. ${escapeHtml(ab.name)}
            ${ab.focus ? '<span class="focus-tag">重點補強</span>' : ""}
            ${lit ? '<span class="lit-tag">通關點亮</span>' : ""}
          </div>
          <strong>${score}/4</strong>
          <div class="bar ${lit ? "lit" : ""}"><span style="width:${pct}%"></span></div>
        </div>
      `;
    }).join("");
  }

  function renderHome() {
    const cleared = state.clearedStages.length;
    return `
      <section class="screen">
        <div class="brand">
          <div class="shield" aria-hidden="true">
            <svg viewBox="0 0 64 64"><path d="M32 8l20 8v14c0 13-8.4 22.4-20 26C20.4 52.4 12 43 12 30V16l20-8z" fill="#12324d" stroke="#3ee0c5" stroke-width="3"/><path d="M24 32l6 6 12-14" fill="none" stroke="#f0c14a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h1>Fintech AI 守護者</h1>
          <p class="subtitle">4 關通關挑戰｜系統上線前，先把 AI 風險守住。</p>
          <div class="role-chip">角色：AI 品質指揮官（Fintech QA Lead）</div>
        </div>
        <div class="card">
          <h2>任務簡報</h2>
          <p class="muted">妳將帶隊闖過教材 Part 1～4。每關先看 30 秒速讀攻略卡，再處理實務情境危機。答對累積 XP 與連擊，答錯會扣愛心並跳出翻車復盤卡，不會卡關。</p>
        </div>
        <div class="stack" style="margin-top:14px">
          <button class="btn btn-primary" data-action="start">${state.started ? "繼續任務" : "開始守護任務"}</button>
          <button class="btn btn-ghost" data-action="open-abilities">查看 12 項能力雷達</button>
        </div>
        <p class="muted" style="margin-top:12px">目前進度：${cleared} / 4 關通關｜${state.xp} XP｜徽章 ${state.badges.length} 枚</p>
        ${footer()}
      </section>
    `;
  }

  function renderMap() {
    const cards = D.STAGES.map((stage) => {
      const unlocked = isUnlocked(stage.id);
      const cleared = state.clearedStages.includes(stage.id);
      return `
        <button type="button" class="stage-card ${unlocked ? "" : "locked"}" data-stage="${stage.id}" ${unlocked ? "" : "disabled"}>
          <div class="stage-icon">${cleared ? stage.badgeEmoji : unlocked ? "⚔️" : "🔒"}</div>
          <div>
            <div class="muted">${stage.part}｜${stage.abilityType}</div>
            <h3>第 ${stage.id} 關　${escapeHtml(stage.title)}</h3>
            <div class="badge-mini">${cleared ? "已獲得：" + stage.badge : "通關徽章：" + stage.badge}</div>
          </div>
          <div>${cleared ? "✅" : unlocked ? "▶" : ""}</div>
        </button>
      `;
    }).join("");
    const allClear = state.clearedStages.length === 4;
    return `
      <section class="screen">
        ${hud(false)}
        <div class="card">
          <h2>四關防線地圖</h2>
          <p class="muted">依序突破護欄、資料、指令與合規。過關會頒發專屬防禦徽章，並點亮對應能力。</p>
        </div>
        <div class="stack" style="margin-top:12px">${cards}</div>
        ${allClear ? '<button class="btn btn-gold" style="margin-top:12px" data-action="victory">查看通關成果</button>' : ""}
        ${nav("map")}
        ${footer()}
      </section>
    `;
  }

  function renderBriefing() {
    const stage = stageById(state.currentStage);
    const items = stage.cheat.map((line) => `<li>${escapeHtml(line)}</li>`).join("");
    return `
      <section class="screen">
        ${hud(true)}
        <div class="card">
          <div class="cheat-head">
            <div>
              <div class="muted">${stage.part}｜30 秒速讀攻略卡</div>
              <h2>${escapeHtml(stage.title)}</h2>
            </div>
            <button type="button" class="cheat-toggle" data-action="toggle-cheat">${state.cheatCollapsed ? "展開" : "收合"}</button>
          </div>
          <p class="muted">先快速滑看白話重點，再進入危機任務。攻略卡不會直接給出題目答案。</p>
          <ul class="cheat-list ${state.cheatCollapsed ? "collapsed" : ""}">${items}</ul>
        </div>
        <div class="stack" style="margin-top:14px">
          <button class="btn btn-primary" data-action="enter-quiz">進入危機任務（${stage.questions.length} 題）</button>
          <button class="btn btn-ghost" data-action="back-map">返回關卡地圖</button>
        </div>
        ${footer()}
      </section>
    `;
  }

  function renderQuiz() {
    const stage = stageById(state.currentStage);
    const q = stage.questions[state.currentQuestion];
    const options = q.options
      .map((opt, i) => {
        let cls = "option";
        if (state.locked && state.selected === i) cls += " correct";
        if (state.overlay && state.overlay.type === "wrong" && state.selected === i) cls += " wrong";
        return `
          <button type="button" class="${cls}" data-option="${i}" ${state.locked ? "disabled" : ""}>
            <span class="letter">${LETTERS[i]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `;
      })
      .join("");
    return `
      <section class="screen">
        ${hud(true)}
        <div class="card">
          <div class="q-meta">
            <span>任務 ${q.id}｜${escapeHtml(q.tag)}</span>
            <span>${state.currentQuestion + 1} / ${stage.questions.length}</span>
          </div>
          <p class="q-prompt">${escapeHtml(q.prompt)}</p>
          <div class="options">${options}</div>
        </div>
        <button class="btn btn-ghost" style="margin-top:12px" data-action="back-briefing">回看攻略卡</button>
        ${footer()}
      </section>
    `;
  }

  function renderAbilities() {
    const scores = displayScores();
    return `
      <section class="screen">
        ${hud(false)}
        <div class="card">
          <h2>個人 12 項能力</h2>
          <p class="muted">${
            state.usingNicolePreset
              ? "已預載 Nicole 的 115v4.0 自評落點。標示「重點補強」的項目建議優先加強；通關後會點亮對應能力成長。"
              : "目前顯示你自己的自評分數。通關後仍會點亮對應能力成長。"
          }</p>
          <div class="radar-wrap">${radarSvg(scores)}</div>
        </div>
        <div class="card" style="margin-top:12px">${abilityList(scores)}</div>
        <div class="stack" style="margin-top:12px">
          <button class="btn btn-primary" data-action="reassess">重新自評</button>
          <button class="btn btn-ghost" data-action="restore-nicole">還原 Nicole 預載分數</button>
        </div>
        ${nav("abilities")}
        ${footer()}
      </section>
    `;
  }

  function renderReassess() {
    const rows = D.ABILITIES.map((ab, i) => {
      const picks = [0, 1, 2, 3, 4]
        .map(
          (n) =>
            `<button type="button" data-score-index="${i}" data-score="${n}" class="${state.selfScores[i] === n ? "picked" : ""}">${n}</button>`
        )
        .join("");
      return `
        <div class="card">
          <div class="ability-name">${ab.id}. ${escapeHtml(ab.name)}${ab.focus ? '<span class="focus-tag">重點補強</span>' : ""}</div>
          <p class="muted">${D.SCORE_LABELS[state.selfScores[i]]}｜目前 ${state.selfScores[i]} / 4</p>
          <div class="score-pick">${picks}</div>
        </div>
      `;
    }).join("");
    return `
      <section class="screen">
        ${hud(false)}
        <div class="card">
          <h2>重新自評</h2>
          <p class="muted">請依 115v4.0 的 12 項能力，為自己打 0～4 分。滿分 4 分。點選後會自動存檔。</p>
        </div>
        <div class="stack" style="margin-top:12px">${rows}</div>
        <button class="btn btn-primary" style="margin-top:12px" data-action="finish-reassess">完成自評並查看雷達圖</button>
        ${footer()}
      </section>
    `;
  }

  function renderSave() {
    return `
      <section class="screen">
        ${hud(false)}
        <div class="card">
          <h2>自動存檔</h2>
          <p class="muted">進度會寫入這台裝置的 localStorage，包含 XP、等級、徽章、作答進度與自評分數。關掉頁面後再回來也能繼續。</p>
          <div class="stack" style="margin-top:12px">
            <div class="hud-row"><span>等級</span><strong>Lv.${levelInfo(state.xp).current.lv}</strong></div>
            <div class="hud-row"><span>經驗值</span><strong>${state.xp} XP</strong></div>
            <div class="hud-row"><span>最高連擊</span><strong>${state.maxCombo}</strong></div>
            <div class="hud-row"><span>徽章</span><strong>${state.badges.length} / 4</strong></div>
            <div class="hud-row"><span>已通關</span><strong>${state.clearedStages.length} / 4</strong></div>
          </div>
        </div>
        <div class="stack" style="margin-top:12px">
          <button class="btn btn-primary" data-action="start">繼續目前進度</button>
          <button class="btn btn-danger" data-action="ask-reset">一鍵重置／重玩</button>
        </div>
        ${nav("save")}
        ${footer()}
      </section>
    `;
  }

  function renderStageClear() {
    const stage = stageById(state.currentStage);
    const grown = stage.growth
      .map((id) => D.ABILITIES[id - 1].name)
      .join("、");
    return `
      <section class="screen">
        ${hud(false)}
        <div class="card badge-hero">
          <div class="medal">${stage.badgeEmoji}</div>
          <h2>過關！獲得徽章</h2>
          <p class="subtitle">🏅 ${escapeHtml(stage.badge)}</p>
          <p class="muted" style="margin-top:8px">第 ${stage.id} 關「${escapeHtml(stage.title)}」防線已守住。對應能力已點亮：${escapeHtml(grown)}</p>
        </div>
        <div class="stack" style="margin-top:14px">
          ${
            stage.id < 4
              ? `<button class="btn btn-primary" data-action="next-stage">前往第 ${stage.id + 1} 關</button>`
              : `<button class="btn btn-gold" data-action="victory">完成 4 關通關</button>`
          }
          <button class="btn btn-ghost" data-action="back-map">返回關卡地圖</button>
        </div>
        ${footer()}
      </section>
    `;
  }

  function renderVictory() {
    const badges = D.STAGES.map((s) => `<div class="card"><strong>${s.badgeEmoji} ${s.badge}</strong><p class="muted">${s.part}｜${s.title}</p></div>`).join("");
    return `
      <section class="screen">
        ${hud(false)}
        <div class="brand">
          <div class="shield">🏆</div>
          <h1>4 關通關成功</h1>
          <p class="subtitle">AI 品質指揮官已完成上線前守護。最終等級 Lv.${levelInfo(state.xp).current.lv}｜${state.xp} XP</p>
        </div>
        <div class="stack">${badges}</div>
        <div class="card" style="margin-top:12px">
          <h2>能力成長雷達</h2>
          <div class="radar-wrap">${radarSvg(displayScores())}</div>
        </div>
        <div class="stack" style="margin-top:12px">
          <button class="btn btn-primary" data-action="open-abilities">查看完整能力進度</button>
          <button class="btn btn-ghost" data-action="back-map">返回地圖</button>
        </div>
        ${footer()}
      </section>
    `;
  }

  function overlayHtml() {
    const o = state.overlay;
    if (!o) return "";
    if (o.type === "correct") {
      return `
        <div class="overlay">
          <div class="sheet success">
            <h2>判斷正確！防線穩住了</h2>
            <div class="xp-burst">
              <span class="base">+${o.base} XP</span>
              ${o.comboBonus ? `<span class="combo">Combo +${o.comboBonus} XP</span>` : ""}
            </div>
            <p class="muted">${escapeHtml(o.explain)}</p>
            <button class="btn btn-primary" style="margin-top:14px" data-action="after-correct">${o.last ? "領取過關徽章" : "下一題"}</button>
          </div>
        </div>
      `;
    }
    if (o.type === "wrong") {
      return `
        <div class="overlay">
          <div class="sheet fail">
            <h2>翻車復盤卡</h2>
            <p class="muted">這題還沒守住，已扣除 1 顆愛心。先看解析，再重選繼續，不會直接卡死。</p>
            <p style="margin-top:10px;line-height:1.7">${escapeHtml(o.explain)}</p>
            ${
              state.hearts <= 0
                ? `<button class="btn btn-gold" style="margin-top:14px" data-action="repair">緊急修復</button>`
                : `<button class="btn btn-primary" style="margin-top:14px" data-action="retry">重選繼續</button>`
            }
          </div>
        </div>
      `;
    }
    if (o.type === "repair") {
      const stage = stageById(state.currentStage);
      const items = stage.cheat.map((line) => `<li>${escapeHtml(line)}</li>`).join("");
      return `
        <div class="overlay">
          <div class="sheet">
            <h2>緊急修復完成</h2>
            <p class="muted">愛心已補滿。先看本關重點復盤，再回去把危機任務守住。</p>
            <ul class="cheat-list">${items}</ul>
            <button class="btn btn-primary" style="margin-top:14px" data-action="after-repair">補血完成，繼續作答</button>
          </div>
        </div>
      `;
    }
    if (o.type === "reset") {
      return `
        <div class="overlay">
          <div class="sheet fail">
            <h2>確定要重置嗎？</h2>
            <p class="muted">這會清除 XP、徽章、作答進度。自評分數也會回到 Nicole 的預載落點。</p>
            <div class="stack" style="margin-top:14px">
              <button class="btn btn-danger" data-action="do-reset">確認重置並重玩</button>
              <button class="btn btn-ghost" data-action="cancel-reset">先不要</button>
            </div>
          </div>
        </div>
      `;
    }
    return "";
  }

  function render() {
    let html = "";
    if (state.screen === "home") html = renderHome();
    else if (state.screen === "map") html = renderMap();
    else if (state.screen === "briefing") html = renderBriefing();
    else if (state.screen === "quiz") html = renderQuiz();
    else if (state.screen === "abilities") html = renderAbilities();
    else if (state.screen === "reassess") html = renderReassess();
    else if (state.screen === "save") html = renderSave();
    else if (state.screen === "stageClear") html = renderStageClear();
    else if (state.screen === "victory") html = renderVictory();
    else html = renderHome();
    app.innerHTML = html + overlayHtml();
    bind();
  }

  function showToast(text) {
    const old = app.querySelector(".toast");
    if (old) old.remove();
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = text;
    app.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.remove(), 1200);
  }

  function burstConfetti() {
    const wrap = document.createElement("div");
    wrap.className = "confetti";
    const colors = ["#3ee0c5", "#f0c14a", "#ff6b7a", "#7aa2ff"];
    for (let i = 0; i < 18; i += 1) {
      const bit = document.createElement("i");
      bit.style.left = Math.random() * 100 + "%";
      bit.style.background = colors[i % colors.length];
      bit.style.animationDelay = Math.random() * 0.2 + "s";
      wrap.appendChild(bit);
    }
    app.appendChild(wrap);
    setTimeout(() => wrap.remove(), 1200);
  }

  function go(screen, tab) {
    state.screen = screen;
    if (tab) state.tab = tab;
    state.overlay = null;
    state.selected = null;
    state.locked = false;
    saveState();
    render();
  }

  function startOrContinue() {
    state.started = true;
    if (state.clearedStages.length === 4) {
      go("victory", "map");
      return;
    }
    const resumeScreens = ["quiz", "briefing", "stageClear", "map"];
    if (resumeScreens.includes(state.screen) && state.started) {
      render();
      return;
    }
    go("map", "map");
  }

  function openStage(id) {
    if (!isUnlocked(id)) return;
    state.currentStage = id;
    const stage = stageById(id);
    const firstUnsolved = stage.questions.findIndex((q) => !state.solved[q.id]);
    if (state.clearedStages.includes(id)) {
      stage.questions.forEach((q) => {
        delete state.solved[q.id];
      });
      state.currentQuestion = 0;
    } else {
      state.currentQuestion = firstUnsolved === -1 ? 0 : firstUnsolved;
    }
    state.hearts = D.HEARTS_PER_STAGE;
    state.started = true;
    go("briefing", "map");
  }

  function currentQuestion() {
    return stageById(state.currentStage).questions[state.currentQuestion];
  }

  function answer(index) {
    if (state.locked || state.overlay) return;
    const q = currentQuestion();
    const stage = stageById(state.currentStage);
    state.selected = index;
    if (index === q.answer) {
      state.locked = true;
      let base = 0;
      let comboBonus = 0;
      if (!state.awarded[q.id]) {
        state.combo += 1;
        state.maxCombo = Math.max(state.maxCombo, state.combo);
        base = D.XP_CORRECT;
        if (state.combo >= 2) comboBonus = D.XP_COMBO;
        state.xp += base + comboBonus;
        state.awarded[q.id] = true;
      }
      state.solved[q.id] = true;
      const last = state.currentQuestion >= stage.questions.length - 1;
      state.overlay = {
        type: "correct",
        base: base || 0,
        comboBonus,
        explain: q.explain,
        last,
      };
      saveState();
      render();
      burstConfetti();
      showToast(comboBonus ? "連擊成功！" : "守住了！");
      return;
    }

    state.combo = 0;
    state.hearts = Math.max(0, state.hearts - 1);
    state.overlay = { type: "wrong", explain: q.explain };
    saveState();
    render();
    const hearts = app.querySelectorAll(".heart");
    if (hearts[state.hearts]) hearts[state.hearts].classList.add("hit");
  }

  function afterCorrect() {
    const stage = stageById(state.currentStage);
    const last = state.currentQuestion >= stage.questions.length - 1;
    state.overlay = null;
    state.selected = null;
    state.locked = false;
    if (!last) {
      state.currentQuestion += 1;
      saveState();
      render();
      return;
    }
    clearStage(stage);
  }

  function clearStage(stage) {
    if (!state.clearedStages.includes(stage.id)) {
      state.clearedStages.push(stage.id);
      if (!state.badges.includes(stage.badge)) state.badges.push(stage.badge);
      stage.growth.forEach((abilityId) => {
        const idx = abilityId - 1;
        state.growth[idx] = (state.growth[idx] || 0) + 1;
        state.lit[idx] = true;
      });
    }
    go("stageClear", "map");
    burstConfetti();
  }

  function bind() {
    app.querySelectorAll("[data-action]").forEach((el) => {
      el.addEventListener("click", () => handleAction(el.getAttribute("data-action")));
    });
    app.querySelectorAll("[data-tab]").forEach((el) => {
      el.addEventListener("click", () => {
        const tab = el.getAttribute("data-tab");
        go(tab, tab);
      });
    });
    app.querySelectorAll("[data-stage]").forEach((el) => {
      el.addEventListener("click", () => openStage(Number(el.getAttribute("data-stage"))));
    });
    app.querySelectorAll("[data-option]").forEach((el) => {
      el.addEventListener("click", () => answer(Number(el.getAttribute("data-option"))));
    });
    app.querySelectorAll("[data-score]").forEach((el) => {
      el.addEventListener("click", () => {
        const i = Number(el.getAttribute("data-score-index"));
        const n = Number(el.getAttribute("data-score"));
        state.selfScores[i] = n;
        state.usingNicolePreset = false;
        saveState();
        render();
      });
    });
  }

  function handleAction(action) {
    if (action === "start") startOrContinue();
    else if (action === "open-abilities") go("abilities", "abilities");
    else if (action === "toggle-cheat") {
      state.cheatCollapsed = !state.cheatCollapsed;
      saveState();
      render();
    } else if (action === "enter-quiz") go("quiz", "map");
    else if (action === "back-map") go("map", "map");
    else if (action === "back-briefing") go("briefing", "map");
    else if (action === "after-correct") afterCorrect();
    else if (action === "retry") {
      state.overlay = null;
      state.selected = null;
      render();
    } else if (action === "repair") {
      state.hearts = D.HEARTS_PER_STAGE;
      state.overlay = { type: "repair" };
      saveState();
      render();
    } else if (action === "after-repair") {
      state.overlay = null;
      state.selected = null;
      saveState();
      render();
    } else if (action === "reassess") go("reassess", "abilities");
    else if (action === "finish-reassess") go("abilities", "abilities");
    else if (action === "restore-nicole") {
      state.selfScores = D.NICOLE_SCORES.slice();
      state.usingNicolePreset = true;
      saveState();
      render();
    } else if (action === "ask-reset") {
      state.overlay = { type: "reset" };
      render();
    } else if (action === "cancel-reset") {
      state.overlay = null;
      render();
    } else if (action === "do-reset") {
      localStorage.removeItem(D.STORAGE_KEY);
      state = defaultState();
      saveState();
      render();
    } else if (action === "next-stage") {
      openStage(state.currentStage + 1);
    } else if (action === "victory") go("victory", "map");
  }

  render();
})();
