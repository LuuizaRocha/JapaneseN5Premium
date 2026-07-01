window.DashboardPage = {
  render(){
    const s = Storage.get();
    const prog = XPSystem.progressInLevel(s.xp);
    const accuracy = s.totalAnswered ? Math.round((s.totalCorrect/s.totalAnswered)*100) : 0;

    // Estatísticas
    const stats = document.getElementById('dash-stats');
    if(stats){
      stats.innerHTML = `
        <div class="stat-card"><div class="stat-icon">⚡</div><div class="stat-value">${s.xp}</div><div class="stat-label">XP Total</div></div>
        <div class="stat-card"><div class="stat-icon">⭐</div><div class="stat-value">${s.level}</div><div class="stat-label">Nível</div></div>
        <div class="stat-card"><div class="stat-icon">🔥</div><div class="stat-value">${s.streak}</div><div class="stat-label">Sequência</div></div>
        <div class="stat-card"><div class="stat-icon">📅</div><div class="stat-value">${(s.daysStudied||[]).length}</div><div class="stat-label">Dias Estudados</div></div>
        <div class="stat-card"><div class="stat-icon">✓</div><div class="stat-value">${s.totalCorrect}</div><div class="stat-label">Acertos</div></div>
        <div class="stat-card"><div class="stat-icon">🎯</div><div class="stat-value">${accuracy}%</div><div class="stat-label">Precisão</div></div>
        <div class="stat-card"><div class="stat-icon">漢</div><div class="stat-value">${(s.kanjiStudied||[]).length}</div><div class="stat-label">Kanjis</div></div>
        <div class="stat-card"><div class="stat-icon">📚</div><div class="stat-value">${(s.vocabStudied||[]).length}</div><div class="stat-label">Palavras</div></div>
      `;
    }

    // Progresso do nível
    const lp = document.getElementById('dash-level');
    if(lp){
      lp.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px">
          <div><strong>Nível ${prog.level}</strong> <span style="color:var(--text-muted)">→ ${prog.level+1}</span></div>
          <div class="mono" style="color:var(--xp-color)">${prog.current} / ${prog.next} XP</div>
        </div>
        <div class="progress"><div class="progress-bar" style="width:${prog.pct}%"></div></div>
      `;
    }

    // Calendário
    const cal = document.getElementById('dash-calendar');
    if(cal){
      const now = new Date();
      const y = now.getFullYear(), m = now.getMonth();
      const first = new Date(y,m,1).getDay();
      const daysInMonth = new Date(y,m+1,0).getDate();
      const studied = new Set(s.daysStudied||[]);
      const headers = ['D','S','T','Q','Q','S','S'].map(h => `<div class="calendar-day-header">${h}</div>`).join('');
      let cells = '';
      for(let i=0;i<first;i++) cells += '<div></div>';
      for(let d=1;d<=daysInMonth;d++){
        const iso = `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
        const cls = ['calendar-day'];
        if(studied.has(iso)) cls.push('studied');
        if(d===now.getDate()) cls.push('today');
        cells += `<div class="${cls.join(' ')}" title="${iso}">${d}</div>`;
      }
      cal.innerHTML = `
        <div style="margin-bottom:12px;color:var(--text-secondary)">${now.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})}</div>
        <div class="calendar">${headers}${cells}</div>
      `;
    }

    // Conquistas
    const ach = document.getElementById('dash-achievements');
    if(ach){
      const list = Achievements.list();
      ach.innerHTML = list.map(a => `
        <div class="achievement ${a.unlocked?'':'locked'}">
          <div class="achievement-icon">${a.icon}</div>
          <div>
            <div class="achievement-title">${a.name}</div>
            <div class="achievement-desc">${a.desc}</div>
          </div>
        </div>`).join('');
    }
  }
};
