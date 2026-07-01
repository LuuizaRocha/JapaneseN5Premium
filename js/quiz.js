// Motor de quiz genérico
window.Quiz = {
  // items: [{prompt, answer, choices?}] — se choices vazio, gera 3 distratores a partir do pool
  create({items, pool, category, xpPerCorrect=10, onDone}){
    const container = document.getElementById('quiz-root');
    if(!container) return;
    const shuffled = Rand.shuffle(items);
    let idx = 0, correct = 0, wrong = 0;
    let answered = false;

    function render(){
      if(idx >= shuffled.length){ finish(); return; }
      const q = shuffled[idx];
      let choices = q.choices;
      if(!choices){
        const distractors = Rand.shuffle(pool.filter(x => x.answer !== q.answer)).slice(0,3).map(x=>x.answer);
        choices = Rand.shuffle([q.answer, ...distractors]);
      }
      answered = false;
      container.innerHTML = `
        <div class="quiz-progress">
          <span class="badge">${idx+1} / ${shuffled.length}</span>
          <div class="progress"><div class="progress-bar" style="width:${(idx/shuffled.length)*100}%"></div></div>
          <span class="badge badge-success">✓ ${correct}</span>
          <span class="badge" style="background:rgba(229,57,53,0.2);color:#ff8080">✗ ${wrong}</span>
        </div>
        <div class="quiz-question anim-fadeinup">
          <div class="quiz-prompt jp">${q.prompt}</div>
          ${q.hint ? `<div class="quiz-hint">${q.hint}</div>`:''}
        </div>
        <div class="quiz-options">
          ${choices.map(c => `<button class="quiz-option" data-a="${c.replace(/"/g,'&quot;')}">${c}</button>`).join('')}
        </div>
        <div id="quiz-feedback"></div>
      `;
      container.querySelectorAll('.quiz-option').forEach(btn => {
        btn.addEventListener('click', () => choose(btn, q));
      });
    }

    function choose(btn, q){
      if(answered) return; answered = true;
      const chosen = btn.dataset.a;
      const s = Storage.get();
      const isCorrect = chosen === q.answer;
      Storage.set({
        totalAnswered: s.totalAnswered + 1,
        totalCorrect: s.totalCorrect + (isCorrect?1:0),
        categoryCorrect: {...(s.categoryCorrect||{}), [category]: (s.categoryCorrect?.[category]||0) + (isCorrect?1:0)}
      });
      container.querySelectorAll('.quiz-option').forEach(b => {
        b.disabled = true;
        if(b.dataset.a === q.answer) b.classList.add('correct');
        else if(b === btn) b.classList.add('wrong');
      });
      const fb = container.querySelector('#quiz-feedback');
      if(isCorrect){
        correct++;
        Sfx.correct();
        fb.innerHTML = `<div class="quiz-feedback correct">✓ Correto! ${q.explanation||''}</div>`;
        XPSystem.award(xpPerCorrect);
      } else {
        wrong++;
        Sfx.wrong();
        fb.innerHTML = `<div class="quiz-feedback wrong">✗ A resposta correta é <strong>${q.answer}</strong>. ${q.explanation||''}</div>`;
      }
      setTimeout(()=>{ idx++; render(); }, 1400);
    }

    function finish(){
      const pct = shuffled.length ? Math.round((correct/shuffled.length)*100) : 0;
      if(pct === 100 && shuffled.length >= 5){
        const s = Storage.get();
        Storage.set({perfectQuizzes: (s.perfectQuizzes||0)+1});
      }
      Achievements.check();
      Effects.confetti();
      container.innerHTML = `
        <div class="quiz-question anim-fadeinup">
          <div style="font-size:4rem">🎉</div>
          <h2 style="font-family:var(--font-title)">Sessão concluída!</h2>
          <p style="color:var(--text-secondary);margin:8px 0 20px">Você acertou <strong style="color:var(--accent)">${correct} de ${shuffled.length}</strong> (${pct}%).</p>
          <div class="grid-3" style="max-width:400px;margin:20px auto">
            <div class="stat-card"><div class="stat-value" style="color:var(--success)">${correct}</div><div class="stat-label">Acertos</div></div>
            <div class="stat-card"><div class="stat-value" style="color:var(--error)">${wrong}</div><div class="stat-label">Erros</div></div>
            <div class="stat-card"><div class="stat-value" style="color:var(--xp-color)">+${correct*xpPerCorrect}</div><div class="stat-label">XP</div></div>
          </div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:16px">
            <button class="btn btn-primary" onclick="location.reload()">Jogar novamente</button>
            <a class="btn btn-secondary" href="index.html">Voltar à Home</a>
          </div>
        </div>
      `;
      if(onDone) onDone({correct, wrong, total: shuffled.length});
    }

    render();
  }
};
