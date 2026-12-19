import { createRequire } from 'node:module';
import { prepararContexto } from '../prints/simulacao.mjs';
import { cenarios } from './cenarios.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const S = '/tmp/claude-0/s/881869428706/scratchpad/exp/';
const [perfil, cen, base, ...views] = process.argv.slice(2);
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const c = cenarios[cen]();
const falta = await prepararContexto(ctx, { perfil, gravar: true, ...c });
await c.rotas?.(ctx);
const p = await ctx.newPage();
p.on('pageerror', (e) => console.log('ERRO', e.message));
for (const v of views) {
  await p.goto(`http://127.0.0.1:5173/${base}?view=${v}`);
  await p.waitForTimeout(+(process.env.ESPERA||6000));
  await p.screenshot({ path: `${S}n-${perfil}-${v.replace(/[^\w.=&]/g, '_')}.png`, fullPage: true });
}
console.log([...falta].join(', '));
await b.close();
