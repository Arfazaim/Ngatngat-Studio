// node shared/engine/render.js episodes/<nama> stills 1.2,23,45
// node shared/engine/render.js episodes/<nama> video        -> out/silent.mp4
const fs = require('fs'), path = require('path'), http = require('http'), { spawn } = require('child_process');
const repo = path.resolve(__dirname, '../..');
const find = dir => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() && !e.isSymbolicLink()) continue;
    const p = path.join(dir, e.name);
    if (e.name === 'kit' && fs.existsSync(path.join(p, 'node_modules/playwright'))) return path.join(p, 'node_modules');
    if (e.name !== 'node_modules') { try { const r = find(p); if (r) return r; } catch {} }
  }
};
const mods = find(path.join(repo, '.agents'));
if (!mods) { console.error('Belum setup: jalankan bash <pack claude-animation-skills>/kit/setup.sh'); process.exit(1); }
const { chromium } = require(path.join(mods, 'playwright'));
const [epArg, mode, times] = process.argv.slice(2);
const ep = path.resolve(epArg), build = path.join(ep, 'build'), out = path.join(ep, 'out');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.glb': 'model/gltf-binary' };
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const srv = http.createServer((q, r) => {
    const rel = decodeURIComponent(q.url.split('?')[0]).slice(1);
    const file = rel.startsWith('three/') ? path.join(mods, rel) : rel.startsWith('assets/') ? path.join(repo, 'shared', rel) : path.join(build, rel);
    if (!fs.existsSync(file)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }); r.end(fs.readFileSync(file));
  }).listen(0, '127.0.0.1');
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=gl-egl', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => { console.error(e.message); process.exit(1); });
  await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`);
  await p.waitForFunction('window.ready', null, { timeout: 120000 });
  if (mode === 'video') {
    const N = Math.round(await p.evaluate('window.DUR') * 30);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', path.join(out, 'silent.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((ok, no) => ff.on('close', c => c ? no(new Error('ffmpeg gagal ' + c)) : ok()));
    for (let f = 0; f < N; f++) {
      await p.evaluate(x => window.renderAt(x), f / 30);
      if (!ff.stdin.write(await p.screenshot({ type: 'png', timeout: 120000 }))) await new Promise(r => ff.stdin.once('drain', r));
      if (f % 100 === 0) console.log('frame', f, '/', N);
    }
    ff.stdin.end(); await done;
  } else for (const t of times.split(',').map(Number)) {
    await p.evaluate(x => window.renderAt(x), t);
    await p.screenshot({ path: path.join(out, `t${t}.png`), timeout: 120000 });
  }
  await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
