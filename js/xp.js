// XP e níveis
window.XPSystem = {
  xpForLevel(level){ return level * 100; }, // linear simples
  totalXpForLevel(level){ let t=0; for(let i=1;i<level;i++) t += this.xpForLevel(i); return t; },
  levelFromXp(xp){
    let lv = 1, needed = 0;
    while(needed + this.xpForLevel(lv) <= xp){ needed += this.xpForLevel(lv); lv++; }
    return lv;
  },
  progressInLevel(xp){
    const lv = this.levelFromXp(xp);
    const base = this.totalXpForLevel(lv);
    const next = this.xpForLevel(lv);
    return {level: lv, current: xp-base, next, pct: ((xp-base)/next)*100};
  },
  award(amount, label){
    const s = Storage.get();
    const oldLevel = this.levelFromXp(s.xp);
    Storage.set({xp: s.xp + amount, level: this.levelFromXp(s.xp+amount)});
    const newLevel = Storage.get().level;
    Toast.show(`+${amount} XP${label?' • '+label:''}`, 'xp');
    if(newLevel > oldLevel){
      Toast.show(`🎉 Nível ${newLevel} alcançado!`, 'success');
      Effects.confetti();
    }
    Achievements.check();
  }
};
