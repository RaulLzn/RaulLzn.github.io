// Graba una página con el screencast de Chrome (CDP) y deja frames + lista concat para ffmpeg.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

export async function record(page, out) {
  fs.mkdirSync(`${out}/frames`, { recursive: true });
  const cdp = await page.context().newCDPSession(page);
  const frames = [];
  cdp.on('Page.screencastFrame', async ({ data, metadata, sessionId }) => {
    const f = `${out}/frames/${String(frames.length).padStart(5, '0')}.jpg`;
    fs.writeFileSync(f, Buffer.from(data, 'base64'));
    frames.push({ f, t: metadata.timestamp });
    await cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 88 });
  return {
    /** Detiene la grabación y codifica `${out}/${name}.mp4`. */
    async stop(name, width = 1280) {
      await cdp.send('Page.stopScreencast');
      const lines = frames.map((fr, i) => `file '${fr.f}'\nduration ${((frames[i + 1]?.t ?? fr.t + 0.5) - fr.t).toFixed(3)}`);
      fs.writeFileSync(`${out}/frames.txt`, `${lines.join('\n')}\nfile '${frames.at(-1).f}'\n`);
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', `${out}/frames.txt`,
        '-vf', `fps=30,scale=${width}:-2,format=yuv420p`, '-c:v', 'libx264', '-crf', '26', '-preset', 'slow',
        '-movflags', '+faststart', '-an', `${out}/${name}.mp4`]);
      return frames.length;
    },
  };
}
