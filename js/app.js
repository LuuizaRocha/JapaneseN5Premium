// App entry — inicialização global e regras diárias
window.App = {
  init(){
    ThemeManager.init();
    this.updateNavbar();
    this.trackDailyVisit();
    this.mountMascot();
    this.rotateBackgroundPetals();
    Router.init();
    // esconder splash se existir
    setTimeout(()=>{
      const sp = document.querySelector('.splash');
      if(sp && !Storage.get().firstVisit) sp.classList.add('hide');
    }, 100);
  },
  updateNavbar(){
    const s = Storage.get();
    const xpEl = document.querySelector('[data-xp]'); if(xpEl) xpEl.textContent = `${s.xp} XP`;
    const lvEl = document.querySelector('[data-level]'); if(lvEl) lvEl.textContent = `Nv ${s.level}`;
  },
  trackDailyVisit(){
    const s = Storage.get();
    const today = new Date().toISOString().slice(0,10);
    if(s.lastStudyDate !== today){
      const yesterday = new Date(Date.now()-86400000).toISOString().slice(0,10);
      const newStreak = s.lastStudyDate === yesterday ? s.streak + 1 : (s.lastStudyDate ? 1 : 1);
      const days = new Set(s.daysStudied||[]); days.add(today);
      Storage.set({
        lastStudyDate: today,
        streak: newStreak,
        daysStudied: [...days],
        dailyMissionsDate: s.dailyMissionsDate === today ? s.dailyMissionsDate : null,
        dailyMissions: s.dailyMissionsDate === today ? s.dailyMissions : null
      });
    }
    this.ensureDailyMissions();
    Achievements.check();
  },
  ensureDailyMissions(){
    const s = Storage.get();
    const today = new Date().toISOString().slice(0,10);
    if(s.dailyMissionsDate === today && s.dailyMissions) return;
    const pool = [
      {id:'m1', text:'Acerte 20 questões', target:20, type:'answered', xp:50},
      {id:'m2', text:'Revise 15 flashcards', target:15, type:'flashcards', xp:40},
      {id:'m3', text:'Estude 5 kanjis diferentes', target:5, type:'kanji', xp:60},
      {id:'m4', text:'Ganhe 100 XP hoje', target:100, type:'xp', xp:30},
      {id:'m5', text:'Complete um quiz de Hiragana', target:1, type:'quiz_hiragana', xp:40}
    ];
    Storage.set({dailyMissions: Rand.shuffle(pool).slice(0,3), dailyMissionsDate: today});
  },
  mountMascot(){
    if(!Storage.get().mascot) return;
    if(document.querySelector('.mascot-fab')) return;
    const fab = document.createElement('button');
    fab.className = 'mascot-fab';
    fab.title = 'Falar com o mascote';
    fab.innerHTML = `<svg viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="55" r="35" fill="#fff"/>
      <circle cx="38" cy="52" r="4" fill="#2a2a2a"/>
      <circle cx="62" cy="52" r="4" fill="#2a2a2a"/>
      <path d="M40 68 Q50 76 60 68" stroke="#2a2a2a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="32" cy="60" r="3" fill="#ffb7c5"/>
      <circle cx="68" cy="60" r="3" fill="#ffb7c5"/>
      <path d="M35 25 Q50 15 65 25 L60 35 L40 35 Z" fill="#7A1F2B"/>
    </svg>`;
    document.body.appendChild(fab);
    fab.addEventListener('click', ()=> this.showMascotBubble());
  },
  showMascotBubble(){
    const existing = document.querySelector('.mascot-bubble');
    if(existing){ existing.remove(); return; }
    const s = Storage.get();
    const phrase = Rand.pick(window.PHRASES || ['Continue estudando!']);
    const curio = Rand.pick(window.CURIOSITIES || []);
    const b = document.createElement('div');
    b.className = 'mascot-bubble';
    b.innerHTML = `
      <button class="mascot-bubble-close">×</button>
      <div style="font-weight:600;margin-bottom:6px;color:var(--accent)">Ganba! 🎌</div>
      <div style="font-size:0.9rem;margin-bottom:12px">${phrase}</div>
      ${curio ? `<div style="font-size:0.8rem;color:var(--text-secondary);padding-top:10px;border-top:1px solid var(--glass-border)"><strong>${curio.title}:</strong> ${curio.text}</div>`:''}
    `;
    document.body.appendChild(b);
    b.querySelector('.mascot-bubble-close').addEventListener('click', ()=>b.remove());
  },
  rotateBackgroundPetals(){
    // pétalas discretas
    if(document.body.dataset.petals) return;
    document.body.dataset.petals = '1';
    Effects.petals(5);
  }
};

document.addEventListener('DOMContentLoaded', ()=> App.init());
