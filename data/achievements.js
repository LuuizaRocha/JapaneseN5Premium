window.ACHIEVEMENTS = [
  {id:'first_step', icon:'🌱', name:'Primeiro Passo', desc:'Complete seu primeiro exercício.', check:s=>s.totalAnswered>=1},
  {id:'first_hiragana', icon:'あ', name:'Descobrindo o Hiragana', desc:'Acerte 10 questões de Hiragana.', check:s=>(s.categoryCorrect?.hiragana||0)>=10},
  {id:'first_katakana', icon:'ア', name:'Descobrindo o Katakana', desc:'Acerte 10 questões de Katakana.', check:s=>(s.categoryCorrect?.katakana||0)>=10},
  {id:'hundred', icon:'💯', name:'Cem Acertos', desc:'Acerte 100 questões no total.', check:s=>s.totalCorrect>=100},
  {id:'streak_3', icon:'🔥', name:'Três Dias Seguidos', desc:'Mantenha uma sequência de 3 dias.', check:s=>s.streak>=3},
  {id:'streak_7', icon:'🔥', name:'Uma Semana Firme', desc:'Mantenha uma sequência de 7 dias.', check:s=>s.streak>=7},
  {id:'streak_30', icon:'🏆', name:'Mestre da Consistência', desc:'Sequência de 30 dias.', check:s=>s.streak>=30},
  {id:'level_5', icon:'⭐', name:'Nível 5', desc:'Alcance o nível 5.', check:s=>s.level>=5},
  {id:'level_10', icon:'🌟', name:'Nível 10', desc:'Alcance o nível 10.', check:s=>s.level>=10},
  {id:'kanji_master', icon:'漢', name:'Aprendiz de Kanji', desc:'Estude 20 kanjis diferentes.', check:s=>(s.kanjiStudied||[]).length>=20},
  {id:'vocab_50', icon:'📚', name:'Colecionador de Palavras', desc:'Estude 50 palavras.', check:s=>(s.vocabStudied||[]).length>=50},
  {id:'perfect', icon:'✨', name:'Perfeição', desc:'Complete um quiz com 100% de acerto.', check:s=>s.perfectQuizzes>=1}
];
