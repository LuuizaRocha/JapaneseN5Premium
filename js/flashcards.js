window.FlashcardsPage = {
  render({containerId='flash-root'}){
    const container = document.getElementById(containerId);
    if(!container) return;
    let deck = 'vocab'; // vocab | kanji | kana

    function build(){
      let items;
      if(deck === 'vocab') items = window.VOCABULARY.map(v => ({front:v.jp, hint:v.kana, back:v.pt, extra:v.romaji}));
      else if(deck === 'kanji') items = window.KANJI_N5.map(k => ({front:k.char, hint:`${k.strokes} traços`, back:k.meaning, extra:`音: ${k.on.join(', ')} • 訓: ${k.kun.join(', ')}`}));
      else items = [...window.HIRAGANA, ...window.KATAKANA].map(k => ({front:k.kana, hint:'', back:k.romaji, extra:''}));
      return Rand.shuffle(items);
    }

    let items = build(), idx = 0, flipped = false;

    function draw(){
      if(idx >= items.length){ idx = 0; items = build(); }
      const it = items[idx];
      container.innerHTML = `
        <div class="chip-group" style="justify-content:center">
          <button class="chip ${deck==='vocab'?'active':''}" data-d="vocab">Vocabulário</button>
          <button class="chip ${deck==='kanji'?'active':''}" data-d="kanji">Kanji</button>
          <button class="chip ${deck==='kana'?'active':''}" data-d="kana">Kana</button>
        </div>
        <div class="quiz-progress" style="max-width:500px;margin:0 auto 16px">
          <span class="badge">${idx+1} / ${items.length}</span>
          <div class="progress"><div class="progress-bar" style="width:${(idx/items.length)*100}%"></div></div>
        </div>
        <div class="flashcard-wrapper">
          <div class="flashcard ${flipped?'flipped':''}" id="flip">
            <div class="flashcard-face flashcard-front">
              <div class="flashcard-char jp">${it.front}</div>
              ${it.hint?`<div style="color:var(--text-muted)">${it.hint}</div>`:''}
              <div class="flashcard-hint">Clique para revelar</div>
            </div>
            <div class="flashcard-face flashcard-back">
              <div style="font-size:1.8rem;font-weight:600;margin-bottom:12px">${it.back}</div>
              ${it.extra?`<div style="opacity:0.8">${it.extra}</div>`:''}
              <div class="flashcard-hint" style="color:rgba(255,255,255,0.6)">Você lembrou?</div>
            </div>
          </div>
        </div>
        <div style="display:flex;gap:12px;justify-content:center;margin-top:24px;flex-wrap:wrap">
          <button class="btn btn-secondary" id="fc-hard">😓 Difícil</button>
          <button class="btn btn-secondary" id="fc-ok">🙂 Ok</button>
          <button class="btn btn-primary" id="fc-easy">😎 Fácil</button>
        </div>
      `;
      container.querySelectorAll('.chip').forEach(c => c.addEventListener('click', ()=>{ deck=c.dataset.d; idx=0; items=build(); flipped=false; draw(); }));
      const card = container.querySelector('#flip');
      card.addEventListener('click', ()=>{ flipped = !flipped; card.classList.toggle('flipped'); });
      const rate = (xp)=>{
        if(deck==='vocab'){
          const s = Storage.get();
          const set = new Set(s.vocabStudied||[]); set.add(it.front);
          Storage.set({vocabStudied: [...set]});
        }
        XPSystem.award(xp, 'flashcard');
        idx++; flipped=false; Sfx.click(); draw();
      };
      container.querySelector('#fc-hard').addEventListener('click', ()=>rate(2));
      container.querySelector('#fc-ok').addEventListener('click', ()=>rate(5));
      container.querySelector('#fc-easy').addEventListener('click', ()=>rate(8));
    }
    draw();
  }
};
