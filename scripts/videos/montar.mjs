// Monta o vídeo de um roteiro: falas → narração (narrar.py) → quadros do palco (palco.html) → MP4 com a voz.
// Antes: capturar.mjs (as tomadas). Uso: node scripts/videos/montar.mjs 01-primeiros-passos [--rapido]
import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import sharp from 'sharp';
import { idiomaDosArgs, pastaDe, roteiroNoIdioma, ROTULOS } from './idioma.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const id = process.argv[2];
const rapido = process.argv.includes('--rapido'); // prévia: 15 quadros por segundo
const FPS = rapido ? 15 : 30;
const aqui = new URL('.', import.meta.url).pathname;
const idioma = idiomaDosArgs();
const pasta = `${aqui}${pastaDe(id, idioma)}`;
const roteiro = await roteiroNoIdioma(id, idioma);
const rotulos = ROTULOS[idioma];
const { tomadas } = JSON.parse(readFileSync(pasta + 'tomadas.json', 'utf8'));

// 1. Falas → narração
const falas = {};
roteiro.cenas.forEach((c, ci) => {
  if (c.fala) falas[`c${ci}`] = c.fala;
  (c.tomadas ?? []).forEach((t, ti) => { falas[`c${ci}-${ti}`] = t.fala; });
});
writeFileSync(pasta + 'falas.json', JSON.stringify(falas, null, 2));
execFileSync('python3', [`${aqui}narrar.py`, pastaDe(id, idioma), idioma], { stdio: 'inherit' });
const voz = JSON.parse(readFileSync(pasta + 'narracao.json', 'utf8'));

// Legenda em pedaços de até ~62 caracteres: uma frase por vez e, se for longa, dividida em partes do mesmo tamanho
// (de preferência na vírgula), para nunca sobrar uma palavra sozinha
function partes(texto) {
  const frases = texto.match(/[^.!?:]+[.!?:]?/g).map((f) => f.trim()).filter(Boolean);
  const out = [];
  for (const f of frases) {
    const n = Math.ceil(f.length / 62);
    if (n === 1) { out.push(f); continue; }
    const palavras = f.split(' ');
    let atual = '';
    let resto = n;
    let usado = 0; // o que desta frase já foi para a legenda
    for (const [i, p] of palavras.entries()) {
      atual = (atual + ' ' + p).trim();
      const alvo = (f.length - usado) / resto;
      const falta = palavras.slice(i + 1).join(' ');
      if (resto > 1 && falta && (atual.length >= alvo || (p.endsWith(',') && atual.length >= alvo * 0.6))) {
        out.push(atual); usado += atual.length + 1; atual = ''; resto -= 1;
      }
    }
    if (atual) out.push(atual);
  }
  return out.map((texto) => ({ texto, peso: texto.length }));
}

// 2. Linha do tempo: cada fala começa depois de um respiro; as cenas se cruzam em 0,6 s
const ANTES = 0.5, DEPOIS = 0.45;
let t = 0;
const segmentos = [];
const file = (p) => `file://${p}`;
roteiro.cenas.forEach((c, ci) => {
  const s = { tipo: c.tipo, inicio: t, falas: [], etapa: c.etapa, tela: c.tela ?? 'computador', url: c.endereco ?? rotulos.url, lista: c.lista, proximo: c.proximo };
  const fala = (chave, ini) => {
    const v = voz[chave];
    const ps = partes(v.texto);
    s.falas.push({ chave, inicio: ini, duracao: v.duracao, partes: ps, total: ps.reduce((a, p) => a + p.peso, 0) });
    return v.duracao;
  };
  if (c.tipo === 'tela') {
    let l = 0;
    s.tomadas = c.tomadas.map((tm, ti) => {
      const cap = tomadas.find((x) => x.cena === ci && x.tomada === ti);
      const pre = ti === 0 ? 1.3 : 0.4; // a primeira tomada espera a câmera chegar
      const dur = pre + fala(`c${ci}-${ti}`, t + l + pre) + DEPOIS + (tm.clique ? 0.4 : 0);
      const o = { ini: l, fim: l + dur, img: file(pasta + cap.arquivo), destaque: cap.destaque, clique: cap.clique, zoom: tm.zoom ?? 1 };
      l += dur;
      return o;
    });
    s.duracao = l;
  } else {
    const pre = c.tipo === 'abertura' ? 1.2 : 1.0;
    s.duracao = pre + fala(`c${ci}`, t + pre) + (c.tipo === 'fecho' ? 2.2 : 0.8);
  }
  segmentos.push(s);
  t += s.duracao;
});
const total = t + 0.3;
const fontes = new URL('../../node_modules/@fontsource/', import.meta.url).pathname;
const app = new URL('../../../dugood/public/', import.meta.url).pathname;
// Logo branco do app sem a margem transparente
const logoBranco = pasta + 'logo-branco.png';
await sharp(app + 'img/logo-dugood.webp').trim().png().toFile(logoBranco);
const DADOS = {
  rotulos, serie: roteiro.serie, episodio: roteiro.episodio, titulo: roteiro.titulo, subtitulo: roteiro.subtitulo, segmentos,
  img: { logo: file(app + 'img/logo-dugood-verde.webp'), logoBranco: file(logoBranco), ondas: file(new URL('../../src/assets/onda-verde.png', import.meta.url).pathname), duAbertura: file(app + 'mascotes/du-em-pe.webp'), duFecho: file(app + 'mascotes/du-comemorando.webp') },
};
const html = readFileSync(aqui + 'palco.html', 'utf8').replaceAll('FONTES/', file(fontes));
writeFileSync(pasta + 'palco.html', html.replace('<script>', `<script>window.DADOS = ${JSON.stringify(DADOS)};</script>\n<script>`));
console.log(`duração ${total.toFixed(1)} s, ${Math.ceil(total * FPS)} quadros`);

// --ver=4,60: só os quadros desses segundos (em saida/<id>/ver-<s>.png), para conferir sem montar tudo
const ver = process.argv.find((a) => a.startsWith('--ver='));
if (ver) {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto(file(pasta + 'palco.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(800);
  for (const s of ver.slice(6).split(',')) {
    await p.evaluate((x) => window.renderAt(x), Number(s));
    await p.screenshot({ path: `${pasta}ver-${s}.png` });
  }
  await b.close();
  process.exit(0);
}

// 3. Quadros: vários navegadores em paralelo, cada um com um trecho
const quadros = `${pasta}quadros/`;
rmSync(quadros, { recursive: true, force: true });
mkdirSync(quadros);
const n = Math.ceil(total * FPS), PARTES = 4;
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--allow-file-access-from-files'] });
await Promise.all(Array.from({ length: PARTES }, async (_, k) => {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto(file(pasta + 'palco.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  for (let f = k; f < n; f += PARTES) {
    await p.evaluate((x) => window.renderAt(x), f / FPS);
    await p.screenshot({ path: `${quadros}${String(f).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 });
    if (f % 300 === k) console.log(`quadro ${f}/${n}`);
  }
}));
await b.close();

// 4. Voz: cada fala no seu tempo, numa faixa só
const entradas = [], filtros = [];
segmentos.flatMap((s) => s.falas).forEach((f, i) => {
  entradas.push('-i', pasta + voz[f.chave].arquivo);
  filtros.push(`[${i}:a]adelay=${Math.round(f.inicio * 1000)}:all=1[a${i}]`);
});
const k = entradas.length / 2;
execFileSync('ffmpeg', ['-y', '-v', 'error', ...entradas, '-filter_complex',
  `${filtros.join(';')};${Array.from({ length: k }, (_, i) => `[a${i}]`).join('')}amix=inputs=${k}:normalize=0,apad,atrim=0:${total.toFixed(2)},loudnorm=I=-16:TP=-1.5[v]`,
  '-map', '[v]', '-ar', '48000', pasta + 'voz.wav']);

// 5. Vídeo final
const final = `${pasta}${id}${rapido ? '-previa' : ''}.mp4`;
// Capa (a abertura parada, 1280 × 720, como as do app)
{
  const b2 = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--allow-file-access-from-files'] });
  const p2 = await b2.newPage({ viewport: { width: 1920, height: 1080 } });
  await p2.goto(file(pasta + 'palco.html'));
  await p2.evaluate(() => document.fonts.ready);
  await p2.waitForTimeout(800);
  await p2.evaluate((x) => { window.renderAt(x); document.querySelector('.legenda').style.display = 'none'; }, segmentos[0].falas[0].inicio + 1.5);
  await sharp(await p2.screenshot()).resize(1280, 720).webp({ quality: 82 }).toFile(`${pasta}${id}.webp`);
  await b2.close();
}
execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(FPS), '-i', `${quadros}%05d.jpg`, '-i', pasta + 'voz.wav',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', final]);
execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', final, '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-pix_fmt', 'yuv420p',
  '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', `${pasta}${id}-web.mp4`]);
writeFileSync(`${pasta}duracao.txt`, String(Math.round(total)));
console.log('pronto:', final, `(web: ${id}-web.mp4, ${Math.round(total)} s)`);
