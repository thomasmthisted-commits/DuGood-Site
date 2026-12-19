// Os vídeos em inglês e espanhol: o mesmo roteiro, com as falas e os textos do palco de roteiros/<idioma>/<id>.mjs e o
// painel aberto no idioma (os textos que o roteiro procura na tela saem das traduções do próprio app).
// Uso: npm run video:capturar -- <id> --idioma=en, depois npm run video:montar -- <id> --idioma=en (saida/<id>-en/).
import { readFileSync, existsSync } from 'node:fs';

export const IDIOMAS = ['pt', 'en', 'es'];

export function idiomaDosArgs(argv = process.argv) {
  const a = argv.find((x) => x.startsWith('--idioma='));
  const idioma = a ? a.slice(9) : 'pt';
  if (!IDIOMAS.includes(idioma)) throw new Error(`Idioma desconhecido: ${idioma}`);
  return idioma;
}

// Pasta de saída de cada idioma (o português fica onde sempre esteve)
export const pastaDe = (id, idioma) => `saida/${id}${idioma === 'pt' ? '' : `-${idioma}`}/`;

// Textos fixos do palco (abertura e fecho)
export const ROTULOS = {
  pt: { episodio: 'Episódio', pronto: 'Pronto!', proximo: 'Próximo', url: 'dugood.com.br/painel' },
  en: { episodio: 'Episode', pronto: 'All set!', proximo: 'Next', url: 'dugood.com.br/panel' },
  es: { episodio: 'Episodio', pronto: '¡Listo!', proximo: 'Siguiente', url: 'dugood.com.br/panel' },
};

// O roteiro no idioma: a tradução (roteiros/<idioma>/<id>.mjs) traz, na mesma ordem das cenas, as falas, as etapas, a
// lista e o próximo do fecho, e em `textos` o que o roteiro procura na tela quando a tradução do app não basta.
export async function roteiroNoIdioma(id, idioma) {
  const base = (await import(`./roteiros/${id}.mjs`)).default;
  if (idioma === 'pt') return { ...base, textos: {} };
  const arq = new URL(`./roteiros/${idioma}/${id}.mjs`, import.meta.url);
  if (!existsSync(arq)) throw new Error(`Falta a tradução roteiros/${idioma}/${id}.mjs`);
  const tr = (await import(arq.href)).default;
  if (tr.cenas.length !== base.cenas.length) throw new Error(`${idioma}/${id}: ${tr.cenas.length} cenas, o roteiro tem ${base.cenas.length}`);
  const cenas = base.cenas.map((c, ci) => {
    const t = tr.cenas[ci];
    const out = { ...c };
    for (const k of ['fala', 'etapa', 'lista', 'proximo', 'endereco']) if (t[k] !== undefined) out[k] = t[k];
    if (c.tomadas) {
      if ((t.tomadas ?? []).length !== c.tomadas.length) throw new Error(`${idioma}/${id}: cena ${ci} com ${t.tomadas?.length} tomadas, o roteiro tem ${c.tomadas.length}`);
      out.tomadas = c.tomadas.map((tm, ti) => ({ ...tm, fala: t.tomadas[ti].fala }));
    }
    for (const k of ['fala']) if (c[k] && !out[k]) throw new Error(`${idioma}/${id}: cena ${ci} sem fala`);
    return out;
  });
  return { ...base, serie: tr.serie, titulo: tr.titulo, subtitulo: tr.subtitulo, cenas, textos: tr.textos ?? {} };
}

// Traduções das telas do app (chave = o texto em português)
let telas;
function traducoesDoApp() {
  if (telas) return telas;
  const app = new URL('../../../dugood/src/lib/', import.meta.url).pathname;
  telas = JSON.parse(readFileSync(app + 'translations.json', 'utf8'));
  // Chaves com partes variáveis ("Passo {{n0}} de {{n1}}") viram expressões
  telas.__modelos = Object.entries(telas)
    // só os modelos com texto fixo bastante (os quase só de partes variáveis trocam dados por engano)
    .filter(([k]) => k.includes('{{') && k.replace(/\{\{\w+\}\}/g, '').replace(/[^\p{L}]/gu, '').length >= 6)
    .map(([k, v]) => {
      const partes = k.split(/(\{\{\w+\}\})/);
      const re = new RegExp('^' + partes.map((p) => (p.startsWith('{{') ? '(.+?)' : p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('') + '$');
      const nomes = partes.filter((p) => p.startsWith('{{'));
      return { re, nomes, v };
    });
  return telas;
}

// Textos que o roteiro procura como pedaço de uma frase do app (a tradução da frase inteira não serve)
const COMUNS = {
  en: { 'Claude, ChatGPT, Gemini e outros': 'Claude, ChatGPT, Gemini and others', 'Outubro de 2026': 'October 2026' },
  es: { 'Claude, ChatGPT, Gemini e outros': 'Claude, ChatGPT, Gemini y otros', 'Outubro de 2026': 'octubre de 2026' },
};

// O texto que aparece na tela do app no idioma (o roteiro procura pelo texto em português)
export function textoNaTela(texto, idioma, proprios = {}) {
  if (idioma === 'pt' || typeof texto !== 'string') return texto;
  if (proprios[texto] !== undefined) return proprios[texto];
  if (COMUNS[idioma][texto] !== undefined) return COMUNS[idioma][texto];
  const t = traducoesDoApp();
  const i = idioma === 'en' ? 0 : 1;
  if (t[texto]?.[i]) return t[texto][i];
  for (const m of t.__modelos) {
    const r = texto.match(m.re);
    if (r && m.v[i]) return m.nomes.reduce((s, n, k) => s.replaceAll(n, r[k + 1]), m.v[i]);
  }
  return texto; // nomes e dados fictícios ficam como estão
}

// Seletores com texto em português: has-text('…') é traduzido; placeholder^='…' (começo do texto) vira o começo da
// tradução do texto inteiro que começa assim
export function seletorNaTela(seletor, idioma, proprios = {}) {
  if (idioma === 'pt') return seletor;
  const t = traducoesDoApp();
  const i = idioma === 'en' ? 0 : 1;
  return seletor
    .replace(/:has-text\('([^']+)'\)/g, (m, x) => `:has-text('${textoNaTela(x, idioma, proprios).replaceAll("'", "\\'")}')`)
    .replace(/\[([\w-]+)\^=["']([^"']+)["']\]/g, (m, attr, ini) => {
      if (proprios[ini]) return `[${attr}^='${proprios[ini]}']`;
      const chave = Object.keys(t).find((k) => k.startsWith(ini) && t[k]?.[i]);
      if (!chave) return m;
      const trad = t[chave][i].slice(0, ini.length + 8).replace(/\s+\S*$/, '').replaceAll("'", "\\'");
      return `[${attr}^='${trad}']`;
    });
}

// Copia um destaque, clique ou "antes" trocando os textos procurados
export function traduzirAlvo(alvo, idioma, proprios) {
  if (!alvo || typeof alvo !== 'object' || idioma === 'pt') return alvo;
  // `textos` pode trocar o alvo inteiro (ex.: { seletor } quando o texto traduzido aparece em dois lugares)
  const troca = typeof alvo.texto === 'string' && proprios?.[alvo.texto];
  if (troca && typeof troca === 'object') {
    const { texto, exato, ...resto } = alvo;
    return { ...resto, ...troca };
  }
  const out = { ...alvo };
  for (const k of ['texto', 'botao']) if (typeof out[k] === 'string') out[k] = textoNaTela(out[k], idioma, proprios);
  if (out.escolher) out.escolher = { ...out.escolher, opcao: textoNaTela(out.escolher.opcao, idioma, proprios) };
  // O que se digita (dados fictícios): a tradução do roteiro, em `textos`
  if (out.digitar) out.digitar = { seletor: seletorNaTela(out.digitar.seletor, idioma, proprios), texto: proprios[out.digitar.texto] ?? out.digitar.texto };
  if (typeof out.seletor === 'string') out.seletor = seletorNaTela(out.seletor, idioma, proprios);
  return out;
}
