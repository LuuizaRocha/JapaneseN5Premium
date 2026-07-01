window.KanjiPage = {
  render({containerId='kanji-root'}){
    const data = window.KANJI_N5 || [];
    const container = document.getElementById(containerId);
    if(!container) return;
    let query = '';
    function draw(){
      const q = query.trim().toLowerCase();
      const filtered = data.filter(k =>
        !q || k.char.includes(q) || k.meaning.toLowerCase().includes(q)
        || k.on.some(r=>r.toLowerCase().includes(q))
        || k.kun.some(r=>r.toLowerCase().includes(q))
      );
      container.innerHTML = `
        <div style="display:flex;gap:12px;margin-bottom:24px;flex-wrap:wrap">
          <input class="input" id="kanji-search" placeholder="Buscar por kanji, leitura ou significado..." value="${query}" style="max-width:400px">
          <span class="badge">${filtered.length} kanjis</span>
        </div>
        <div class="grid-cards stagger">
          ${filtered.map(k => `
            <div class="card kanji-card" data-char="${k.char}">
              <div class="kanji-char">${k.char}</div>
              <div class="kanji-meaning">${k.meaning}</div>
              <div class="kanji-readings">
                ${k.on.map(o=>`<span class="badge kanji-reading-on">音 ${o}</span>`).join('')}
                ${k.kun.map(o=>`<span class="badge kanji-reading-kun">訓 ${o}</span>`).join('')}
              </div>
              <div style="margin-top:12px;font-size:0.8rem;color:var(--text-muted)">${k.strokes} traços • radical ${k.radical}</div>
            </div>`).join('')}
        </div>
      `;
      const search = container.querySelector('#kanji-search');
      search.addEventListener('input', e => { query = e.target.value; draw(); search.focus(); });
      container.querySelectorAll('.kanji-card').forEach(c => c.addEventListener('click', ()=>{
        const s = Storage.get();
        const set = new Set(s.kanjiStudied||[]);
        set.add(c.dataset.char);
        Storage.set({kanjiStudied: [...set]});
        Sfx.click();
        Achievements.check();
        Toast.show(`Kanji ${c.dataset.char} marcado como estudado`, 'info', 1500);
      }));
    }
    draw();
  }
};
