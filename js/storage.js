// Persistência em LocalStorage
window.Storage = (() => {
  const KEY = 'jp_n5_premium_v1';
  const DEFAULT = {
    xp: 0,
    level: 1,
    streak: 0,
    lastStudyDate: null,
    daysStudied: [],
    totalAnswered: 0,
    totalCorrect: 0,
    perfectQuizzes: 0,
    categoryCorrect: {},
    kanjiStudied: [],
    vocabStudied: [],
    learnedKana: [],
    achievements: [],
    theme: 'dark',
    palette: 'default',
    sound: true,
    mascot: true,
    lastActivity: null,
    lastVisit: null,
    experience: null, // resposta do onboarding
    dailyMissions: null,
    dailyMissionsDate: null,
    firstVisit: true
  };
  function load(){
    try {
      const raw = localStorage.getItem(KEY);
      if(!raw) return {...DEFAULT};
      return {...DEFAULT, ...JSON.parse(raw)};
    } catch { return {...DEFAULT}; }
  }
  function save(state){
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch(e){ console.warn('Storage full', e); }
  }
  let state = load();
  return {
    get: () => state,
    set: (patch) => { state = {...state, ...patch}; save(state); return state; },
    update: (fn) => { state = fn(state) || state; save(state); return state; },
    reset: () => { state = {...DEFAULT}; save(state); return state; },
    _default: DEFAULT
  };
})();
