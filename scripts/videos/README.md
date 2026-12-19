# Vídeos tutoriais para as ONGs ("DuGood na prática")

Vídeos curtos, com voz e legenda, no estilo de vídeo de produto: as telas **reais** do painel da ONG (o app rodando com
os dados fictícios dos prints, `../prints/dados.mjs`, nunca dados de verdade) numa janela de navegador, com zoom no
que importa, o cursor clicando, destaque e legenda, e abertura e fecho com a marca. Plano da série em `SERIE.md`.

## Como fazer um vídeo

1. App rodando com os dados fictícios (como nos prints): no repositório `dugood`,
   `VITE_SUPABASE_URL=http://supabase.exemplo VITE_SUPABASE_ANON_KEY=demo npx vite --port 5173`.
2. `pip install edge-tts` (a voz: Francisca, neural pt-BR da Microsoft) e `ffmpeg` instalados.
3. Roteiro em `roteiros/<id>.mjs` (veja o `01-primeiros-passos.mjs`): cenas de abertura, de tela (as tomadas: o que
   destacar, onde clicar, o zoom e a fala) e de fecho. Os momentos da ONG (nova, sem causa, causa enviada…) ficam em
   `cenarios.mjs`.
4. `npm run video:capturar -- <id>`: tira as tomadas e guarda onde fica cada destaque (`saida/<id>/`).
   `node scripts/videos/conferir.mjs scripts/videos/saida/<id>/ folha.png` mostra os destaques para conferir.
5. `npm run video:montar -- <id>` (`--rapido` para uma prévia em 15 quadros por segundo): gera a voz, os quadros do
   palco (`palco.html`, 1920 × 1080) e o MP4 em `saida/<id>/<id>.mp4`.

## Em inglês e espanhol

Cada episódio também sai em inglês e espanhol, com o painel no idioma (os dados fictícios ficam em português), a voz
(`en-US-AvaNeural`, `es-MX-DaliaNeural`) e a legenda. Código em `idioma.mjs`.

1. Tradução em `roteiros/en/<id>.mjs` e `roteiros/es/<id>.mjs`: na mesma ordem das cenas, só os textos (`fala`, `etapa`,
   `lista`, `proximo`, `serie`, `titulo`, `subtitulo`). Nomes de tela e botão na fala são os do app
   (`dugood/src/lib/translations.json`). Ao mudar uma fala em português, mude as duas traduções.
2. O que o roteiro procura na tela (destaque, clique, `antes`, `rolar`, seletores com `has-text` ou `placeholder^=`) é
   traduzido pelas traduções do app; se o texto traduzido não está na tela, vale o original (dado fictício). O que não
   bate vai em `textos` da tradução: um texto (`'Faltam 5 passos': '5 steps left'`), o que se digita, ou um alvo inteiro
   quando o texto traduzido aparece em dois lugares (`'Arrecadação': { seletor: 'text="Fundraising" >> nth=1' }`).
3. `npm run video:capturar -- <id> --idioma=en`: no fim lista o que não achou e os cliques que caíram no menu; confira
   com `conferir.mjs` (`saida/<id>-en/`).
4. `npm run video:montar -- <id> --idioma=en`: o MP4, a versão para a web (`<id>-web.mp4`, crf 28), a capa (`<id>.webp`,
   1280 × 720) e a duração (`duracao.txt`). No app: `public/tutoriais/en/<id>.mp4` e `.webp`, e a duração em
   `src/lib/tutorialDurations.json`.

## Regras

- Só o que o app faz de verdade (as mesmas regras do site e do Du das telas): ao mudar uma tela, refaça o vídeo dela.
- Fala curta e direta, uma ideia por tomada, com a boa prática junto do como fazer. Nunca prometa resultado.
- Taxa: a DuGood não cobra taxa da ONG; só a Stripe cobra a tarifa dela.
- Pronúncia: a voz lê "Stripe" e "DuGood" errado; `PRONUNCIA` em `narrar.py` troca só no que é falado (a legenda
  fica com a grafia certa). Palavra nova com pronúncia estranha entra ali (confira ouvindo).
- Cenários (`cenarios.mjs`): cada momento da ONG sobre os dados fictícios dos prints. As tomadas de uma cena seguem na
  mesma página: o `antes` de uma tomada continua de onde a anterior parou, e o que a tela grava fica guardado na cena.
