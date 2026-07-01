window.ThemeManager = {
  themes: ['dark','light','sakura','neon','matcha','bamboo','traditional'],
  apply(t){
    document.documentElement.setAttribute('data-theme', t);
    Storage.set({theme: t});
  },
  init(){ this.apply(Storage.get().theme || 'dark'); }
};
