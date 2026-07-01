// Efeitos visuais globais
window.Effects = {
  petals(n=8, container=document.body){
    for(let i=0;i<n;i++){
      const p = document.createElement('span');
      p.className = 'petal';
      p.textContent = '🌸';
      p.style.left = Math.random()*100 + 'vw';
      p.style.animationDuration = (8+Math.random()*8) + 's';
      p.style.animationDelay = (Math.random()*4) + 's';
      p.style.fontSize = (12+Math.random()*18) + 'px';
      container.appendChild(p);
    }
  },
  confetti(n=40){
    const colors = ['#C9A227','#B33A3A','#7A1F2B','#4CAF50','#2196F3','#FFD700'];
    for(let i=0;i<n;i++){
      const c = document.createElement('span');
      c.className = 'confetti';
      c.style.left = (Math.random()*100)+'vw';
      c.style.top = '-10px';
      c.style.width = c.style.height = (6+Math.random()*8)+'px';
      c.style.background = colors[Math.floor(Math.random()*colors.length)];
      c.style.borderRadius = Math.random()>0.5 ? '50%' : '2px';
      c.style.animationDuration = (1+Math.random()*1.5)+'s';
      c.style.animationDelay = (Math.random()*0.3)+'s';
      document.body.appendChild(c);
      setTimeout(()=>c.remove(), 3000);
    }
  }
};

window.Toast = {
  container: null,
  ensure(){
    if(this.container) return this.container;
    const c = document.createElement('div');
    c.className = 'toast-container';
    document.body.appendChild(c);
    this.container = c; return c;
  },
  show(text, type='info', duration=3000){
    const c = this.ensure();
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.textContent = text;
    c.appendChild(t);
    setTimeout(()=>{ t.style.animation='fadeIn 200ms reverse'; setTimeout(()=>t.remove(), 200); }, duration);
  }
};
