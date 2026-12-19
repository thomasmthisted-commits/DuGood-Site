// Tira as tomadas de um roteiro no app de verdade, com os dados fictícios (cenarios.mjs), e guarda onde fica cada
// destaque e cada clique. Uso: node scripts/videos/capturar.mjs 01-primeiros-passos
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { prepararContexto } from '../prints/simulacao.mjs';
import { cenarios } from './cenarios.mjs';
import { gerarCameras } from '../prints/camera.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const APP = process.env.APP_URL ?? 'http://127.0.0.1:5173';
export const TELA = { width: 1440, height: 900 };
const id = process.argv[2];
const roteiro = (await import(`./roteiros/${id}.mjs`)).default;
const SAIDA = new URL(`./saida/${id}/`, import.meta.url).pathname;
const perfil = roteiro.perfil ?? 'ong';
mkdirSync(SAIDA, { recursive: true });

const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--lang=pt-BR'] });
// "camera" na cena: um QR code fictício parado na frente da câmera simulada (beneficio ou ingresso, ../prints/camera.mjs)
const comCamera = {};
async function navegador(camera) {
  if (!camera) return b;
  if (!comCamera[camera]) {
    await gerarCameras();
    const video = new URL(`../prints/camera/${camera}.mjpeg`, import.meta.url).pathname;
    comCamera[camera] = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined,
      args: ['--lang=pt-BR', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-video-capture=${video}`] });
  }
  return comCamera[camera];
}

// Acha o elemento de um destaque (ou de um clique) e devolve a caixa dele na tela, em pixels da tela do app
async function caixa(p, d) {
  if (!d) return null;
  // "area": um retângulo fixo na tela do app, quando não há um elemento só para destacar
  if (d.area) return d.area;
  let loc;
  if (d.botao) loc = p.getByRole('button', { name: d.botao }).first();
  else if (d.texto) loc = (d.seletor ? p.locator(d.seletor).filter({ hasText: d.texto }) : p.getByText(d.texto, { exact: d.exato ?? false })).first();
  else loc = p.locator(d.seletor).nth(d.nth ?? 0);
  return loc.evaluate((el, { caixa: subirAteCartao, subir = 0 }) => {
    let alvo = el;
    // "caixa": sobe até o cartão em volta (o primeiro com cantos arredondados e borda ou fundo)
    if (subirAteCartao) {
      let x = el;
      while (x && x !== document.body) {
        const s = getComputedStyle(x);
        if (parseFloat(s.borderTopLeftRadius) >= 8 && (parseFloat(s.borderTopWidth) > 0 || s.boxShadow !== 'none' || s.backgroundColor !== 'rgba(0, 0, 0, 0)')) break;
        x = x.parentElement;
      }
      alvo = x && x !== document.body ? x : el;
    }
    for (let i = 0; i < subir; i++) alvo = alvo.parentElement ?? alvo;
    const r = alvo.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height };
  }, d);
}

const tomadas = [];
for (const [ci, cena] of roteiro.cenas.entries()) {
  if (cena.tipo !== 'tela') continue;
  const tela = cena.tela === 'celular' ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: TELA, deviceScaleFactor: 2 };
  const ctx = await (await navegador(cena.camera)).newContext({ ...tela, locale: 'pt-BR', timezoneId: 'America/Sao_Paulo', permissions: cena.camera ? ['camera'] : [] });
  // O Du da página só aparece na primeira visita: nos vídeos ele fica guardado (tela mais limpa)
  await ctx.addInitScript(() => {
    const get = Storage.prototype.getItem;
    Storage.prototype.getItem = function (k) { return String(k).startsWith('dugood:du-dica:') ? '0' : get.call(this, k); };
  });
  const cenario = cenarios[cena.cenario]();
  const faltando = await prepararContexto(ctx, { perfil: cena.perfil ?? perfil, gravar: true, ...cenario });
  // Rotas próprias do cenário (ex.: a ONG de exemplo no piloto dos agentes)
  await cenario.rotas?.(ctx);
  const p = await ctx.newPage();
  await p.goto(`${APP}${cena.url}&access_token=demo`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(6000);
  for (const [ti, t] of cena.tomadas.entries()) {
    // "antes": cliques antes da tomada (abrir uma aba, um bloco), por texto, botão ou seletor
    for (const a of t.antes ?? []) {
      if (a.digitar) await p.locator(a.digitar.seletor).first().fill(a.digitar.texto);
      else if (a.escolher) await p.locator(a.escolher.seletor).first().selectOption({ label: a.escolher.opcao });
      else if (a.botao) await p.getByRole('button', { name: a.botao }).first().click();
      else if (a.texto) await p.getByText(a.texto, { exact: a.exato ?? false }).locator('visible=true').first().click();
      else await p.locator(a.seletor).nth(a.nth ?? 0).click();
      await p.waitForTimeout(a.esperar ?? 1500);
    }
    if (t.rolar) {
      await p.getByText(t.rolar.texto, { exact: t.rolar.exato ?? true }).first().evaluate((el, [folga, espaco]) => {
        el.scrollIntoView({ block: 'start' });
        let pai = el.parentElement;
        while (pai && (pai.scrollHeight <= pai.clientHeight || !/(auto|scroll)/.test(getComputedStyle(pai).overflowY))) pai = pai.parentElement;
        const rolo = pai ?? document.scrollingElement;
        // Espaço no fim da página, para o que está lá embaixo também subir até o topo
        if (espaco && !rolo.querySelector(':scope > .video-folga')) rolo.insertAdjacentHTML('beforeend', '<div class="video-folga" style="height:700px"></div>');
        el.scrollIntoView({ block: 'start' });
        rolo.scrollBy(0, -folga);
      }, [t.rolar.folga ?? 24, t.rolar.espaco ?? true]);
      await p.waitForTimeout(800);
    }
    // Endereço do app local aparece como o do site (links de campanha, fichas…)
    await p.evaluate(() => {
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) if (n.nodeValue.includes('127.0.0.1:5173')) n.nodeValue = n.nodeValue.replaceAll('http://127.0.0.1:5173', 'https://dugood.com.br');
      document.querySelectorAll('input, textarea').forEach((el) => { if (el.value?.includes('127.0.0.1:5173')) el.value = el.value.replaceAll('http://127.0.0.1:5173', 'https://dugood.com.br'); });
    });
    const arquivo = `cena${ci}-${ti}.png`;
    await p.screenshot({ path: SAIDA + arquivo });
    const destaque = await caixa(p, t.destaque);
    const clique = t.clique ? (t.clique === true ? destaque : await caixa(p, t.clique)) : null;
    tomadas.push({ cena: ci, tomada: ti, arquivo, destaque, clique });
    console.log(arquivo, JSON.stringify(destaque), clique ? 'clique' : '');
  }
  if (faltando.size) console.log('  faltando:', [...faltando].join(' | ').slice(0, 300));
  await ctx.close();
}
writeFileSync(SAIDA + 'tomadas.json', JSON.stringify({ tela: TELA, tomadas }, null, 2));
for (const x of Object.values(comCamera)) await x.close();
await b.close();
