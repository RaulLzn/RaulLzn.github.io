// Graba la mini demo de Pliego desde su web pública.
// Uso: node tools/capture-pliego.mjs <carpeta-salida>
import { chromium } from 'playwright';

const out = process.argv[2] ?? 'tmp-capture';
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome' });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const p = await ctx.newPage();
const wait = (ms) => p.waitForTimeout(ms);

// Graba con el screencast de Chrome (CDP): un JPG por frame con su marca de tiempo.
import fs from 'node:fs';
fs.mkdirSync(`${out}/frames`, { recursive: true });
const cdp = await ctx.newCDPSession(p);
const frames = [];
cdp.on('Page.screencastFrame', async ({ data, metadata, sessionId }) => {
  const f = `${out}/frames/${String(frames.length).padStart(5, '0')}.jpg`;
  fs.writeFileSync(f, Buffer.from(data, 'base64'));
  frames.push({ f, t: metadata.timestamp });
  await cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
});
const startRec = () => cdp.send('Page.startScreencast', { format: 'jpeg', quality: 88, everyNthFrame: 1 });

await p.goto('https://raullzn.github.io/pliego/', { waitUntil: 'networkidle' });
await p.getByText('Bienvenido.md').first().click();
await wait(900);
await p.getByRole('button', { name: 'Omitir' }).click().catch(() => {});
await wait(900);
await startRec();
await wait(1200);
await p.screenshot({ path: `${out}/pliego-lectura.png` });

// Modo edición y escribir algo
await p.getByRole('button', { name: 'Edición' }).first().click();
await wait(800);
const editor = p.locator('[contenteditable="true"]').first();
await editor.click();
await p.keyboard.press('Control+End');
await p.keyboard.press('Enter');
await p.keyboard.press('Enter');
await p.keyboard.type('Nota rápida: todo se guarda en local y funciona sin conexión.', { delay: 32 });
await wait(900);
await p.getByRole('button', { name: 'Lectura' }).first().click();
await wait(1200);
await p.getByRole('button', { name: 'Índice' }).first().click().catch(() => {});
await wait(1400);
await p.screenshot({ path: `${out}/pliego-indice.png` });
await p.getByRole('button', { name: 'Configuración' }).first().click().catch(() => {});
await wait(900);
await p.getByRole('button', { name: 'Coral' }).first().click().catch(() => {});
await wait(700);
await p.getByRole('button', { name: 'Serif' }).first().click().catch(() => {});
await wait(1500);
await p.screenshot({ path: `${out}/pliego-ajustes.png` });

await cdp.send('Page.stopScreencast');
// Lista de concat para ffmpeg con la duración real de cada frame
const lines = frames.map((fr, i) => `file '${fr.f}'\nduration ${((frames[i + 1]?.t ?? fr.t + 0.5) - fr.t).toFixed(3)}`);
fs.writeFileSync(`${out}/frames.txt`, lines.join('\n') + `\nfile '${frames.at(-1).f}'\n`);
console.log(`${frames.length} frames`);
await ctx.close();
await browser.close();
