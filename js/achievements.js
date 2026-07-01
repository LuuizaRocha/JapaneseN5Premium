window.Achievements = {
  check(){
    const s = Storage.get();
    const owned = new Set(s.achievements || []);
    (window.ACHIEVEMENTS||[]).forEach(a => {
      if(!owned.has(a.id) && a.check(s)){
        owned.add(a.id);
        Storage.set({achievements: [...owned]});
        Toast.show(`🏆 Conquista: ${a.name}`,'success');
        Sfx.achievement();
        Effects.confetti();
      }
    });
  },
  list(){
    const s = Storage.get();
    const owned = new Set(s.achievements||[]);
    return (window.ACHIEVEMENTS||[]).map(a => ({...a, unlocked: owned.has(a.id)}));
  }
};
