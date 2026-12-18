# Prints dos painéis com dados fictícios

Os prints dos painéis (ONG, lojista e organizador) e do celular são tirados do **app DuGood de verdade**, rodando no computador, com as chamadas ao Supabase respondidas por dados fictícios (`dados.mjs`): Instituto Exemplo, Café Exemplo, Assessoria Corre Junto e doadores inventados. Assim o site mostra as telas reais sem expor nenhum dado de doador, ONG ou loja.

Os scanners de QR Code leem um QR fictício por uma câmera simulada do Chromium (`camera.mjs`), então os prints mostram a leitura como no uso real.

## Como refazer

1. No repositório `dugood` (o app, ao lado desta pasta; outro lugar vai em `APP_DIR`): `npm install` e `VITE_SUPABASE_URL=http://supabase.exemplo VITE_SUPABASE_ANON_KEY=demo npx vite --port 5173`. O app roda sobre o Supabase, e o script responde ao banco, às funções e ao login com os dados fictícios (a sessão de quem está logado também é fictícia).
2. Aqui: `npm install` e `npx playwright install chromium` (uma vez).
3. `npm run prints` (todos) ou `npm run prints -- lojista-` (só os do lojista).

Os arquivos saem direto em `src/assets/prints/`. O navegador fica parado em 27/10/2026 (`hoje`, em `dados.mjs`), para os gráficos e o extrato saírem sempre iguais. O print do relatório mensal (`ong-relatorio-pdf`) baixa o PDF gerado pelo próprio app e recorta a página com o `pdftoppm` (pacote `poppler-utils`). Variáveis opcionais: `APP_URL` (endereço do app), `CHROMIUM_PATH` (Chromium já instalado) e `PLAYWRIGHT_DIR` (onde está o pacote `playwright`, se não for o deste projeto).

Para mudar o que aparece num print, edite `dados.mjs` (a simulação do Supabase, que os vídeos tutoriais de `scripts/videos/` também usam, fica em `simulacao.mjs`); para mudar quais prints e em que tela, edite `trabalhos.json` (a tela vai em `?view=` na URL, como no menu do painel; `passos` clica em textos e botões; `camera` liga a câmera simulada; `pdf` baixa o PDF de um botão e guarda uma página, ou só a parte de cima dela com `altura`). Se uma tela nova do app chamar uma função ou entidade que ainda não está nos dados, o script avisa em "faltando".

Opções de cada trabalho em `trabalhos.json`, além de `passos`, `camera` e `pdf`: `"tela": "celular"` tira o print no tamanho de um celular (390 × 844, para a moldura de telefone do site) e `"email": true` mostra o e-mail do ingresso como o participante recebe (`email.mjs`, o mesmo HTML do app, com a capa fictícia de `imagens/`). Passos: `clicar` (texto), `botao` (nome do botão), `seletor` (seletor do Playwright, ex.: `[role=tab]:has-text('Configurações')`), `rolar` (pixels), `ver` (rola até um texto, que fica no topo; `folga` em pixels), `verSeletor` (o mesmo, por seletor), `digitar` (`{ seletor, texto }`) e `trocar` (`{ de, para }`: troca um texto na tela, como o endereço local do app pelo `https://dugood.com.br` nos links). Imagens fictícias que o app carrega por https (como a capa do e-mail do evento) ficam em `imagens/` e são servidas em `https://imagens.exemplo/`.
