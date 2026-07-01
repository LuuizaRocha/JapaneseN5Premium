// Sons gerados via WebAudio (sem arquivos externos)
window.Sfx = (() => {
  let ctx = null;
  function ensure(){
    if(!Storage.get().sound) return null;
    if(!ctx){ try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
    return ctx;
  }
  function tone(freq, dur=0.15, type='sine', gain=0.15){
    const c = ensure(); if(!c) return;
    const o = c.createOscillator(); const g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
    o.connect(g); g.connect(c.destination);
    o.start(); o.stop(c.currentTime + dur);
  }
  return {
    correct(){ tone(880, 0.12,'sine'); setTimeout(()=>tone(1320,0.15,'sine'), 90); },
    wrong(){ tone(200, 0.25,'sawtooth', 0.12); },
    click(){ tone(600, 0.05,'square', 0.08); },
    levelUp(){ [523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,0.2,'triangle'), i*100)); },
    achievement(){ [784,988,1319].forEach((f,i)=>setTimeout(()=>tone(f,0.18,'sine'), i*80)); }
  };
})();
