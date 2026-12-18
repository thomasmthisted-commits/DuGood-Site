// Prints dos painéis do app DuGood com dados fictícios (nenhum dado real de doador, ONG ou loja).
//
// Roda o app de verdade (repositório dugood, `npx vite` com VITE_SUPABASE_URL=http://supabase.exemplo)
// e responde às chamadas do Supabase no navegador com os dados de dados.mjs. Os scanners leem um QR Code fictício por uma câmera
// simulada. Veja o README desta pasta.
//
// Uso: npm run prints               (todos os prints de trabalhos.json)
//      npm run prints -- lojista-   (só os que começam com "lojista-")
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import * as D from './dados.mjs';
import { prepararContexto } from './simulacao.mjs';
import { gerarCameras } from './camera.mjs';
import { emailIngresso } from './email.mjs';
const require = createRequire(process.env.PLAYWRIGHT_DIR ?? import.meta.url);
const { chromium } = require('playwright');

const APP = process.env.APP_URL ?? 'http://127.0.0.1:5173';
const SAIDA = process.env.SAIDA ?? new URL('../../src/assets/prints/', import.meta.url).pathname;

const filtro = process.argv[2] ?? '';
const jobs = JSON.parse(readFileSync(new URL('./trabalhos.json', import.meta.url))).filter((j) => j.nome.startsWith(filtro));
await gerarCameras();
// Navegador em português: datas e números dos campos no formato brasileiro
const navegador = {
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: ['--lang=pt-BR'],
  env: { ...process.env, LANG: 'pt_BR.UTF-8', LANGUAGE: 'pt_BR' },
};
const semCamera = await chromium.launch(navegador);

for (const job of jobs) {
  // Com "camera": a câmera do navegador mostra o vídeo do QR Code fictício e o scanner lê de verdade
  const video = new URL(`./camera/${job.camera}.mjpeg`, import.meta.url).pathname;
  const b = job.camera
    ? await chromium.launch({
        ...navegador,
        args: [...navegador.args, '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-video-capture=${video}`],
      })
    : semCamera;
  // "tela": "celular" tira o print no tamanho de um celular (moldura de telefone no site); sem ela, a tela do painel
  const tela = job.tela === 'celular'
    ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
    : { viewport: { width: 1200, height: 800 }, deviceScaleFactor: 1.4 };
  const ctx = await b.newContext({
    permissions: job.camera ? ['camera'] : [],
    ...tela,
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
  });
  const faltando = await prepararContexto(ctx, { perfil: job.perfil });

  const p = await ctx.newPage();
  const erros = [];
  p.on('pageerror', (e) => erros.push(String(e).slice(0, 200)));
  // "email": o e-mail do ingresso como o participante recebe (email.mjs), sem abrir o app
  if (job.email) await p.setContent(await emailIngresso(D.causas[2], { nome: 'Julia Martins', codigo: 'TICKET-DEMO-15' }), { waitUntil: 'networkidle' });
  else await p.goto(`${APP}${job.url}${job.url.includes('?') ? '&' : '?'}access_token=demo`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  for (const passo of job.passos ?? []) {
    if (passo.clicar) await p.getByText(passo.clicar, { exact: passo.exato ?? false }).first().click();
    if (passo.botao) await p.getByRole('button', { name: new RegExp(passo.botao, 'i') }).first().click();
    if (passo.seletor) await p.locator(passo.seletor).first().click();
    if (passo.rolar) await p.mouse.wheel(0, passo.rolar);
    if (passo.ver) {
      await p.getByText(passo.ver, { exact: true }).first().evaluate((el, folga) => {
        el.scrollIntoView({ block: 'start' });
        // o painel rola dentro de um contêiner: devolve a folga para o título não colar no topo
        let pai = el.parentElement;
        while (pai && pai.scrollHeight <= pai.clientHeight) pai = pai.parentElement;
        (pai ?? document.scrollingElement).scrollBy(0, -folga);
      }, passo.folga ?? 24);
    }
    if (passo.verSeletor) {
      await p.locator(passo.verSeletor).first().evaluate((el, folga) => {
        el.scrollIntoView({ block: 'start' });
        let pai = el.parentElement;
        while (pai && pai.scrollHeight <= pai.clientHeight) pai = pai.parentElement;
        (pai ?? document.scrollingElement).scrollBy(0, -folga);
      }, passo.folga ?? 24);
    }
    if (passo.digitar) await p.locator(passo.digitar.seletor).first().fill(passo.digitar.texto);
    // "trocar": troca um texto na tela (ex.: o endereço local do app pelo da DuGood nos links mostrados)
    if (passo.trocar) {
      await p.evaluate(([de, para]) => {
        for (const i of document.querySelectorAll('input, textarea')) if (i.value.includes(de)) i.value = i.value.split(de).join(para);
        const andar = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (andar.nextNode()) if (andar.currentNode.nodeValue.includes(de)) andar.currentNode.nodeValue = andar.currentNode.nodeValue.split(de).join(para);
      }, [passo.trocar.de, passo.trocar.para]);
    }
    await p.waitForTimeout(passo.esperar ?? 1200);
  }
  if (job.pdf) {
    // "pdf": baixa o PDF gerado pelo botão e guarda uma página como imagem (precisa do pdftoppm, do poppler)
    const [download] = await Promise.all([
      p.waitForEvent('download', { timeout: 60000 }),
      p.getByRole('button', { name: new RegExp(job.pdf.botao, 'i') }).first().click(),
    ]);
    const arquivo = join(mkdtempSync(join(tmpdir(), 'prints-')), 'relatorio.pdf');
    await download.saveAs(arquivo);
    const pagina = String(job.pdf.pagina ?? 1);
    const png = arquivo.replace(/\.pdf$/, '');
    execFileSync('pdftoppm', ['-png', '-r', String(job.pdf.dpi ?? 160), '-f', pagina, '-l', pagina, '-singlefile', arquivo, png]);
    // "altura": fração da página que entra no print, de cima para baixo (1 = a página inteira)
    const imagem = sharp(`${png}.png`);
    const { width, height } = await imagem.metadata();
    await imagem.extract({ left: 0, top: 0, width, height: Math.round(height * (job.pdf.altura ?? 1)) }).toFile(`${SAIDA}${job.nome}.png`);
  } else {
    await p.screenshot({ path: `${SAIDA}${job.nome}.png` });
  }
  console.log(job.nome, '| faltando:', [...faltando], '| erros:', erros);
  await ctx.close();
  if (job.camera) await b.close();
}
await semCamera.close();
