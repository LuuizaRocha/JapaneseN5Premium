// Gramática N5
window.GRAMMAR = [
  {id:1, structure:'～です', name:'Cópula です', level:'N5', category:'básico',
   explanation:'É o equivalente formal do verbo "ser/estar" no presente. Usado ao final de frases afirmativas.',
   examples:[
     {jp:'私は学生です。',kana:'わたしはがくせいです。',pt:'Eu sou estudante.'},
     {jp:'これは本です。',kana:'これはほんです。',pt:'Isto é um livro.'}
   ], notes:'Forma negativa: じゃありません / ではありません.'},
  {id:2, structure:'～は～です', name:'Partícula は (tópico)', level:'N5', category:'partículas',
   explanation:'A partícula は (lida "wa") marca o tópico da frase — aquilo sobre o que se está falando.',
   examples:[
     {jp:'私は日本人です。',kana:'わたしはにほんじんです。',pt:'Eu sou japonês.'},
     {jp:'田中さんは先生です。',kana:'たなかさんはせんせいです。',pt:'O Sr. Tanaka é professor.'}
   ], notes:'Escreve-se com は mas pronuncia-se "wa" quando usada como partícula.'},
  {id:3, structure:'～が～', name:'Partícula が (sujeito)', level:'N5', category:'partículas',
   explanation:'Marca o sujeito gramatical. Introduz nova informação ou dá ênfase.',
   examples:[
     {jp:'猫がいます。',kana:'ねこがいます。',pt:'Há um gato.'},
     {jp:'誰が来ましたか。',kana:'だれがきましたか。',pt:'Quem veio?'}
   ], notes:'Diferença vs は: が introduz novidade; は marca tópico já conhecido.'},
  {id:4, structure:'～を～', name:'Partícula を (objeto)', level:'N5', category:'partículas',
   explanation:'Marca o objeto direto de um verbo transitivo.',
   examples:[
     {jp:'水を飲みます。',kana:'みずをのみます。',pt:'Bebo água.'},
     {jp:'本を読みます。',kana:'ほんをよみます。',pt:'Leio um livro.'}
   ], notes:'Pronunciada "o", quase idêntica a お.'},
  {id:5, structure:'～に～', name:'Partícula に (destino/tempo)', level:'N5', category:'partículas',
   explanation:'Indica destino, ponto no tempo, ou existência em um lugar.',
   examples:[
     {jp:'学校に行きます。',kana:'がっこうにいきます。',pt:'Vou à escola.'},
     {jp:'七時に起きます。',kana:'しちじにおきます。',pt:'Acordo às sete horas.'}
   ], notes:''},
  {id:6, structure:'～で～', name:'Partícula で (lugar de ação)', level:'N5', category:'partículas',
   explanation:'Indica o lugar onde uma ação ocorre, ou o meio pelo qual algo é feito.',
   examples:[
     {jp:'図書館で勉強します。',kana:'としょかんでべんきょうします。',pt:'Estudo na biblioteca.'},
     {jp:'バスで行きます。',kana:'バスでいきます。',pt:'Vou de ônibus.'}
   ], notes:''},
  {id:7, structure:'～ます / ～ません', name:'Forma polida de verbos', level:'N5', category:'verbos',
   explanation:'A forma ます é a forma polida no presente/futuro afirmativo. ません é a negativa.',
   examples:[
     {jp:'食べます。',kana:'たべます。',pt:'Como / Vou comer.'},
     {jp:'食べません。',kana:'たべません。',pt:'Não como.'}
   ], notes:'Passado: ました / ませんでした.'},
  {id:8, structure:'～か', name:'Partícula か (pergunta)', level:'N5', category:'partículas',
   explanation:'Adicionada ao final da frase transforma-a em pergunta.',
   examples:[
     {jp:'学生ですか。',kana:'がくせいですか。',pt:'Você é estudante?'}
   ], notes:'Não é necessário ponto de interrogação.'},
  {id:9, structure:'～も', name:'Partícula も (também)', level:'N5', category:'partículas',
   explanation:'Substitui は ou が e significa "também".',
   examples:[
     {jp:'私も学生です。',kana:'わたしもがくせいです。',pt:'Eu também sou estudante.'}
   ], notes:''},
  {id:10, structure:'～の～', name:'Partícula の (posse)', level:'N5', category:'partículas',
   explanation:'Liga dois substantivos indicando posse ou associação (do, da).',
   examples:[
     {jp:'私の本',kana:'わたしのほん',pt:'meu livro'},
     {jp:'日本語の先生',kana:'にほんごのせんせい',pt:'professor de japonês'}
   ], notes:''},
  {id:11, structure:'これ／それ／あれ', name:'Demonstrativos', level:'N5', category:'pronomes',
   explanation:'これ = isto (perto de mim), それ = isso (perto de você), あれ = aquilo (longe de ambos).',
   examples:[
     {jp:'これは何ですか。',kana:'これはなんですか。',pt:'O que é isto?'},
     {jp:'それは私のです。',kana:'それはわたしのです。',pt:'Isso é meu.'}
   ], notes:''},
  {id:12, structure:'～ましょう', name:'Sugestão / convite', level:'N5', category:'verbos',
   explanation:'Sufixo ましょう indica sugestão: "vamos ...".',
   examples:[
     {jp:'食べましょう。',kana:'たべましょう。',pt:'Vamos comer.'}
   ], notes:'～ませんか soa como um convite mais gentil.'},
  {id:13, structure:'～たい', name:'Desejo (querer fazer)', level:'N5', category:'verbos',
   explanation:'Anexa-se à raiz do verbo (forma ます sem ます) para expressar desejo.',
   examples:[
     {jp:'水を飲みたいです。',kana:'みずをのみたいです。',pt:'Quero beber água.'}
   ], notes:'Conjuga como adjetivo-i.'},
  {id:14, structure:'い-adjetivo', name:'Adjetivos-い', level:'N5', category:'adjetivos',
   explanation:'Terminam em い. Modificam substantivos diretamente. Conjugam-se removendo o い final.',
   examples:[
     {jp:'大きい犬',kana:'おおきいいぬ',pt:'cachorro grande'},
     {jp:'寒くないです。',kana:'さむくないです。',pt:'Não está frio.'}
   ], notes:''},
  {id:15, structure:'な-adjetivo', name:'Adjetivos-な', level:'N5', category:'adjetivos',
   explanation:'Precisam de な para modificar substantivos. Comportam-se como substantivos com です.',
   examples:[
     {jp:'きれいな花',kana:'きれいなはな',pt:'flor bonita'},
     {jp:'静かじゃありません。',kana:'しずかじゃありません。',pt:'Não é silencioso.'}
   ], notes:''}
];
