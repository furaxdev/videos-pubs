// usage : node render.js stills 0.5 2.5 ...  |  node render.js  (rend short.mp4 sans voix → video-muette.mp4)
const { chromium } = require('playwright'), { spawn } = require('child_process'), path = require('path'); const FPS = 30;
(async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => { console.error('ERR', e.message); process.exit(1); }); p.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()); });
  await p.goto('file://' + path.join(__dirname, 'index.html')); await p.evaluate(() => window.ready);
  if (process.argv[2] === 'stills') { for (const t of process.argv.slice(3)) { await p.evaluate(t => renderFrame(t), +t); await p.locator('#c').screenshot({ path: `/tmp/ms-${t}.png` }); } await b.close(); return; }
  const total = Math.ceil(await p.evaluate(() => window.DURATION) * FPS), out = path.join(__dirname, 'video-muette.mp4');
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-movflags', '+faststart', out], { stdio: ['pipe', 'ignore', 'inherit'] });
  for (let f = 0; f < total; f++) { const d = await p.evaluate(t => { renderFrame(t); return document.getElementById('c').toDataURL('image/jpeg', .94); }, f / FPS); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); if (f % 60 === 0) console.log('frame', f, '/', total); }
  ff.stdin.end(); await b.close(); ff.on('close', c => console.log(c === 0 ? 'OK ' + out : 'ffmpeg erreur')); })();
