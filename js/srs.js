// SRS simplificado tipo Anki para flashcards
window.SRS = {
  intervals: [1, 3, 7, 14, 30, 60], // dias
  next(box, correct){
    if(!correct) return {box:0, dueIn:1};
    const nb = Math.min(box+1, this.intervals.length-1);
    return {box: nb, dueIn: this.intervals[nb]};
  }
};
