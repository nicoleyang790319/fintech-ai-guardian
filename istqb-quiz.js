/**
 * ISTQB quiz bank helpers: merge the original 28 questions with the
 * Wayground 254-item import, then filter and draw practice sessions.
 */
(function (root) {
  'use strict';

  const RANDOM_COUNTS = [10, 20, 40];

  function getOriginalQuestions() {
    return (root.ISTQB_DATA && Array.isArray(root.ISTQB_DATA.QUESTIONS))
      ? root.ISTQB_DATA.QUESTIONS
      : [];
  }

  function getWaygroundQuestions() {
    return Array.isArray(root.ISTQB_WAYGROUND_QUESTIONS)
      ? root.ISTQB_WAYGROUND_QUESTIONS
      : [];
  }

  function getAllQuestions() {
    return getOriginalQuestions().concat(getWaygroundQuestions());
  }

  function getQuestionById(id) {
    return getAllQuestions().find(q => q.id === id) || null;
  }

  function getKLevel(question) {
    if (!question) return '';
    if (question.kLevel) return question.kLevel;
    const match = String(question.tag || question.lo || '').match(/\bK[123]\b/);
    return match ? match[0] : '';
  }

  function getLearningObjective(question) {
    if (!question) return '';
    return question.lo || '';
  }

  function getNotes(question, langMode) {
    if (!question) return [];
    const zh = Array.isArray(question.notes_zh) ? question.notes_zh : [];
    const en = Array.isArray(question.notes_en) ? question.notes_en : [];
    if (langMode === 'en') return en.length ? en : zh;
    if (langMode === 'zh') return zh.length ? zh : en;
    if (zh.length && en.length) {
      return zh.map((note, index) => ({ zh: note, en: en[index] || '' }));
    }
    return zh.length ? zh : en;
  }

  function normalizeChapter(chapter) {
    if (chapter === undefined || chapter === null || chapter === '' || chapter === 'all') return 'all';
    const value = String(chapter).replace(/^ch/i, '');
    const num = Number(value);
    return Number.isInteger(num) && num >= 1 && num <= 5 ? num : 'all';
  }

  function normalizeKLevel(kLevel) {
    if (!kLevel || kLevel === 'all') return 'all';
    const value = String(kLevel).toUpperCase();
    return ['K1', 'K2', 'K3'].includes(value) ? value : 'all';
  }

  function filterQuestions(options = {}) {
    const chapter = normalizeChapter(options.chapter);
    const kLevel = normalizeKLevel(options.kLevel);
    const source = options.source || 'all';
    const ids = Array.isArray(options.ids) ? options.ids : null;

    return getAllQuestions().filter(question => {
      if (ids && !ids.includes(question.id)) return false;
      if (source === 'original' && String(question.id).startsWith('WG-')) return false;
      if (source === 'wayground' && !String(question.id).startsWith('WG-')) return false;
      if (chapter !== 'all' && question.chapter !== chapter) return false;
      if (kLevel !== 'all' && getKLevel(question) !== kLevel) return false;
      return true;
    });
  }

  function countByChapter(options = {}) {
    const counts = { all: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    filterQuestions({ ...options, chapter: 'all' }).forEach(question => {
      counts.all += 1;
      if (counts[question.chapter] !== undefined) counts[question.chapter] += 1;
    });
    return counts;
  }

  function countByKLevel(options = {}) {
    const counts = { all: 0, K1: 0, K2: 0, K3: 0 };
    filterQuestions({ ...options, kLevel: 'all' }).forEach(question => {
      counts.all += 1;
      const level = getKLevel(question);
      if (counts[level] !== undefined) counts[level] += 1;
    });
    return counts;
  }

  function shuffleArray(items, randomFn) {
    const random = typeof randomFn === 'function' ? randomFn : Math.random;
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function buildSession(options = {}) {
    const mode = options.mode || 'random10';
    const pool = filterQuestions({
      chapter: options.chapter,
      kLevel: options.kLevel,
      source: options.scope === 'wrong' ? 'all' : (options.source || 'all'),
      ids: options.scope === 'wrong' ? (options.wrongIds || []) : options.ids
    });

    let questions = pool.slice();
    const wantsShuffle = mode === 'shuffle' || mode === 'random10' || mode === 'random20' || mode === 'random40' || options.shuffle === true;
    if (wantsShuffle && mode !== 'sequential') {
      questions = shuffleArray(questions, options.randomFn);
    }

    let count = questions.length;
    if (mode === 'random10') count = 10;
    else if (mode === 'random20') count = 20;
    else if (mode === 'random40') count = 40;
    else if (typeof options.count === 'number') count = options.count;
    else if (options.count && options.count !== 'all') count = parseInt(options.count, 10) || questions.length;

    if (!Number.isFinite(count) || count < 1) count = questions.length;
    questions = questions.slice(0, Math.min(count, questions.length));

    return {
      questions,
      poolSize: pool.length,
      mode,
      chapter: normalizeChapter(options.chapter),
      kLevel: normalizeKLevel(options.kLevel)
    };
  }

  function isAnswerVisible(quizState) {
    return !!(quizState && quizState.showExplain);
  }

  root.ISTQB_QUIZ = {
    RANDOM_COUNTS,
    getOriginalQuestions,
    getWaygroundQuestions,
    getAllQuestions,
    getQuestionById,
    getKLevel,
    getLearningObjective,
    getNotes,
    filterQuestions,
    countByChapter,
    countByKLevel,
    shuffleArray,
    buildSession,
    isAnswerVisible
  };
})(typeof window !== 'undefined' ? window : globalThis);
