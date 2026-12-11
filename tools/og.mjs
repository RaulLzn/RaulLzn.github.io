// Genera public/og.png (1200x630) a partir del hero del sitio en marcha.
// Uso: node tools/og.mjs [url]
import { chromium } from 'playwright';
const url = process.argv[2] ?? 'http://localhost:4321/';
const b = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
await p.goto(url, { waitUntil: 'networkidle' });
await p.addStyleTag({ content: '.nav{display:none}.hero{padding-top:56px}.stats{display:none}astro-dev-toolbar{display:none!important}.reveal{opacity:1!important;transform:none!important}' });
await p.waitForTimeout(800);
await p.screenshot({ path: 'public/og.png' });
await b.close();
