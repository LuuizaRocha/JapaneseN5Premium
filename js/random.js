// Aleatoriedade real (sem repetição em sessão)
window.Rand = {
  pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; },
  shuffle(arr){
    const a = [...arr];
    for(let i=a.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [a[i],a[j]] = [a[j],a[i]];
    }
    return a;
  },
  // gerador que nunca repete na sessão
  nonRepeating(arr){
    let pool = [];
    return () => {
      if(!pool.length) pool = this.shuffle(arr);
      return pool.pop();
    };
  }
};
