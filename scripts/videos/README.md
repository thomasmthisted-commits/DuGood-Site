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

## Regras

- Só o que o app faz de verdade (as mesmas regras do site e do Du das telas): ao mudar uma tela, refaça o vídeo dela.
- Fala curta e direta, uma ideia por tomada, com a boa prática junto do como fazer. Nunca prometa resultado.
- Taxa: a DuGood não cobra taxa da ONG; só a Stripe cobra a tarifa dela.
- Pronúncia: a voz lê "Stripe" e "DuGood" errado; `PRONUNCIA` em `narrar.py` troca só no que é falado (a legenda
  fica com a grafia certa). Palavra nova com pronúncia estranha entra ali (confira ouvindo).
- Cenários (`cenarios.mjs`): cada momento da ONG sobre os dados fictícios dos prints. As tomadas de uma cena seguem na
  mesma página: o `antes` de uma tomada continua de onde a anterior parou, e o que a tela grava fica guardado na cena.
