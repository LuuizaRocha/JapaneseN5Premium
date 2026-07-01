// Página de kana (Hiragana/Katakana/Kana combinado)
window.KanaPage = {
  render({kind, containerId='kana-grid-root'}){
    const data = kind === 'hiragana' ? window.HIRAGANA
               : kind === 'katakana' ? window.KATAKANA
               : [...window.HIRAGANA, ...window.KATAKANA];
    const container = document.getElementById(containerId);
    if(!container) return;
    // grupos
    const groups = [...new Set(data.map(x=>x.group))];
    let currentGroup = 'all';

    function draw(){
      const learned = new Set(Storage.get().learnedKana||[]);
      const filtered = currentGroup === 'all' ? data : data.filter(x=>x.group===currentGroup);
      container.innerHTML = `
        <div class="chip-group">
          <button class="chip ${currentGroup==='all'?'active':''}" data-g="all">Todos</button>
          ${groups.map(g => `<button class="chip ${currentGroup===g?'active':''}" data-g="${g}">${g}</button>`).join('')}
        </div>
        <div class="kana-grid stagger">
          ${filtered.map(k => `
            <div class="kana-tile ${learned.has(k.kana)?'learned':''}" data-kana="${k.kana}" data-romaji="${k.romaji}">
              <div class="kana-tile-char">${k.kana}</div>
              <div class="kana-tile-romaji">${k.romaji}</div>
            </div>`).join('')}
        </div>
      `;
      container.querySelectorAll('.chip').forEach(c => c.addEventListener('click', ()=>{ currentGroup = c.dataset.g; draw(); }));
      container.querySelectorAll('.kana-tile').forEach(t => t.addEventListener('click', ()=>{
        const set = new Set(Storage.get().learnedKana||[]);
        if(set.has(t.dataset.kana)) set.delete(t.dataset.kana); else set.add(t.dataset.kana);
        Storage.set({learnedKana: [...set]});
        Sfx.click();
        draw();
      }));
    }
    draw();
  }
};
