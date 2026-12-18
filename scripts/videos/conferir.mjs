// Folha de conferência das tomadas: cada print com o destaque (vermelho) e o clique (azul), para ajustar o roteiro.
// Uso: node scripts/videos/conferir.mjs scripts/videos/saida/<id>/ /caminho/folha.png
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
const dir = process.argv[2]; const out = process.argv[3];
const { tomadas } = JSON.parse(readFileSync(dir + 'tomadas.json'));
const tiles = [];
for (const t of tomadas) {
  const r = (b, c) => b ? `<rect x="${b.x*2}" y="${b.y*2}" width="${b.w*2}" height="${b.h*2}" fill="none" stroke="${c}" stroke-width="8"/>` : '';
  const { width, height } = await sharp(dir + t.arquivo).metadata();
  const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${r(t.destaque,'red')}${r(t.clique,'blue')}<text x="40" y="${height - 40}" font-size="90" fill="red">${t.arquivo}</text></svg>`;
  tiles.push(await sharp(await sharp(dir + t.arquivo).composite([{ input: Buffer.from(svg) }]).png().toBuffer()).resize(720, 450, { fit: 'contain', background: '#888' }).png().toBuffer());
}
const cols = 3, rows = Math.ceil(tiles.length / cols);
await sharp({ create: { width: 720 * cols, height: 450 * rows, channels: 3, background: '#888' } })
  .composite(tiles.map((input, i) => ({ input, left: (i % cols) * 720, top: Math.floor(i / cols) * 450 }))).png().toFile(out);
