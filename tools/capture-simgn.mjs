// Graba la demo de SIMGN corriendo en local (backend :8000 + frontend).
// Uso: node tools/capture-simgn.mjs <url-frontend> <carpeta-salida>
import { chromium } from 'playwright';
import { record } from './lib/recorder.mjs';

const [base = 'http://localhost:3000', out = 'tmp-capture'] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome' });
const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const wait = (ms) => p.waitForTimeout(ms);
const go = async (label) => { await p.getByText(label, { exact: true }).first().click(); await wait(2600); };
const scroll = async (px) => { await p.mouse.move(900, 500); for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, px / 6); await wait(110); } await wait(900); };

await p.goto(`${base}/#/estadisticas`, { waitUntil: 'networkidle' });
await wait(2000);
const rec = await record(p, out);
await wait(1500);
await p.screenshot({ path: `${out}/estadisticas.png` });
await scroll(520);
await scroll(-520);
await go('Producción');
await p.screenshot({ path: `${out}/produccion.png` });
await scroll(450);
await go('Demanda');
await p.screenshot({ path: `${out}/demanda.png` });
await go('Regalías');
await p.screenshot({ path: `${out}/regalias.png` });
await go('Mapa Interactivo');
await wait(1200);
await p.screenshot({ path: `${out}/mapa.png` });
await p.mouse.move(820, 420); await wait(700); await p.mouse.move(900, 520); await wait(1200);
console.log(await rec.stop('simgn', 1280), 'frames');
await browser.close();
