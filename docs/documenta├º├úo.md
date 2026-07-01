# Japanese N5 Premium — Documentação

Projeto 100% front-end (HTML/CSS/JS puro). Abra `index.html` para iniciar.

## Estrutura
- `data/` — todos os dados (kana, kanji, vocabulário, gramática, frases, conquistas)
- `js/` — módulos independentes (storage, xp, quiz, srs, kana, kanji, grammar, flashcards, dashboard, theme, audio, achievements, animation, router, app)
- `css/` — design system separado (variables, layout, components, animations, themes, responsive)

## Como adicionar conteúdo
- Novo kanji: adicionar objeto em `data/kanji_n5.js`
- Nova palavra: `data/vocabulary.js`
- Nova gramática: `data/grammar.js`

Progresso salvo em `localStorage` sob a chave `jp_n5_premium_v1`.
