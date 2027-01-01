// Pustaka komponen bersama: bahan (tekstur) dan benda. Set tinggal menyusun.
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function label(g, s, x, y, size, col) { g.font = `700 ${size}px Poppins`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); }
const flat = (w, d, mat, x, z, y = 0) => add(scene, new THREE.PlaneGeometry(w, d), mat, x, y, z, { r: [-Math.PI / 2, 0, 0], cast: false });
const speck = (base, rep, amt = .2) => paint(256, 256, (g) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); mottle(g, 256, 256, amt, 8, 8, 3); mottle(g, 256, 256, amt * .8, 40, 40, 4); }, { repeat: rep });
// ---------- tekstur rinci ----------
const garis = (g, x, y, x2, y2, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); };
const oval = (g, x, y, rx, ry, a, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); };
const rumputTex = paint(1024, 1024, (g) => { g.fillStyle = '#6a9a40'; g.fillRect(0, 0, 1024, 1024); mottle(g, 1024, 1024, .2, 7, 7, 3); for (let i = 0; i < 9000; i++) { const x = rr(0, 1024), y = rr(0, 1024); garis(g, x, y, x + rr(-6, 6), y - rr(6, 18), ['#4f7f30', '#83b552', '#9cc45e', '#5b8c38'][i % 4], 2); } }, { repeat: [34, 34] });
const tanahTex = paint(1024, 1024, (g) => { g.fillStyle = '#b98a5a'; g.fillRect(0, 0, 1024, 1024); mottle(g, 1024, 1024, .16, 5, 9, 31); mottle(g, 1024, 1024, .14, 60, 60, 32);
  for (const x of [290, 730]) { const G = g.createLinearGradient(x - 110, 0, x + 110, 0); [[0, 0], [.5, .3], [1, 0]].forEach(([o, a]) => G.addColorStop(o, `rgba(90,55,30,${a})`)); g.fillStyle = G; g.fillRect(x - 110, 0, 220, 1024); }
  for (let i = 0; i < 2600; i++) { const x = rr(0, 1024), y = rr(0, 1024), r = rr(1.5, i % 40 ? 5 : 13); oval(g, x + 2, y + 3, r, r * .7, 0, 'rgba(60,35,15,.45)'); oval(g, x, y, r, r * .7, 0, ['#d9b488', '#a07a55', '#c29a70', '#8b6a4c'][i % 4]); } }, { repeat: [1, 14] });
const daunTex = paint(512, 512, (g) => { g.fillStyle = '#b9b9b9'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 1500; i++) { const x = rr(0, 512), y = rr(0, 512), a = rr(0, 3.14), c = ['#8a8a8a', '#c8c8c8', '#e6e6e6', '#ffffff', '#a4a4a4'][i % 5]; oval(g, x + 3, y + 4, 13, 7, a, 'rgba(40,40,40,.45)'); oval(g, x, y, 13, 7, a, c); } }, { repeat: [2, 1] });
const temboktex = (c) => paint(512, 256, (g) => { g.fillStyle = c; g.fillRect(0, 0, 512, 256); mottle(g, 512, 256, .07, 6, 4, 41); mottle(g, 512, 256, .08, 120, 60, 42); fade(g, 0, 0, 0, 90, [[0, 'rgba(50,30,20,.42)'], [1, 'rgba(50,30,20,0)']], [0, 0, 512, 90]); fade(g, 0, 170, 0, 256, [[0, 'rgba(90,60,30,0)'], [1, 'rgba(90,60,30,.45)']], [0, 170, 512, 86]);
  for (let i = 0; i < 10; i++) { const x = rr(0, 512); fade(g, 0, 0, 0, 140, [[0, 'rgba(70,50,40,.2)'], [1, 'rgba(70,50,40,0)']], [x, 0, rr(3, 9), 140]); }
  for (let i = 0; i < 4; i++) { let x = rr(30, 480), y = rr(60, 220); for (let k = 0; k < 5; k++) { const x2 = x + rr(-14, 14), y2 = y + rr(4, 16); garis(g, x, y, x2, y2, 'rgba(60,40,35,.4)', 1.5); x = x2; y = y2; } } });
// ---------- lapisan detail ----------
// Pakai acak sendiri (bukan rr) supaya tata letak benda di episode lama tidak bergeser.
const acakDetail = (benih) => () => { benih = (benih + 0x6D2B79F5) | 0; let t = Math.imul(benih ^ (benih >>> 15), 1 | benih); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
function helai(g, x, y, p, l, a, c) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l, -p * .5, 0, -p); g.quadraticCurveTo(-l, -p * .5, 0, 0); g.fill(); g.restore(); }
function detailRumput(tex) {
  const g = tex.image.getContext('2d'), r = acakDetail(11), n = (a, b) => a + r() * (b - a);
  for (let i = 0; i < 1400; i++) {  // rumpun: bayangan dulu, lalu helai gelap ke terang
    const x = n(0, 1024), y = n(0, 1024); oval(g, x, y + 3, n(7, 15), n(3, 6), 0, 'rgba(20,45,10,.35)');
    for (let j = 0; j < 9; j++) helai(g, x + n(-9, 9), y + n(-2, 4), n(10, 26), n(2.5, 4), n(-.8, .8), ['#3c6a24', '#4f8230', '#67993a', '#86b64a', '#a8cc62'][Math.min(4, (j / 2) | 0)]);
  }
  for (let i = 0; i < 500; i++) { const x = n(0, 1024), y = n(0, 1024), c = ['#7fb248', '#5e9436'][i % 2]; for (let j = 0; j < 3; j++) oval(g, x + Math.cos(j * 2.1) * 4, y + Math.sin(j * 2.1) * 4, 4.5, 3.2, j * 2.1, c); }  // semanggi
  for (let i = 0; i < 700; i++) helai(g, n(0, 1024), n(0, 1024), n(8, 18), 2, n(-1.6, 1.6), ['#b8a35a', '#9a8a46'][i % 2]);  // rumput kering
}
function detailTanah(tex) {
  const c = tex.image, g = c.getContext('2d'), w = c.width, h = c.height, r = acakDetail(23), n = (a, b) => a + r() * (b - a), skala = w / 1024;
  for (let i = 0; i < 16000 * skala * skala; i++) { g.fillStyle = r() < .5 ? `rgba(60,35,15,${n(.12, .35)})` : `rgba(255,225,185,${n(.1, .3)})`; g.fillRect(n(0, w), n(0, h), 2, 2); }  // butiran
  for (let i = 0; i < 14; i++) { let x = n(0, w), y = n(0, h), a = n(0, 6.28); for (let j = 0; j < 9; j++) { const x2 = x + Math.cos(a) * 11 * skala, y2 = y + Math.sin(a) * 11 * skala; garis(g, x + 1, y + 2, x2 + 1, y2 + 2, 'rgba(255,220,180,.25)', 1.5); garis(g, x, y, x2, y2, 'rgba(55,30,12,.3)', 1.5 * skala + .5); x = x2; y = y2; a += n(-.8, .8); } }  // retakan
  for (let i = 0; i < 260 * skala; i++) { const x = n(0, w), y = n(0, h), s = n(4, i % 12 ? 10 : 22) * skala + 1, a = n(0, 3.14); oval(g, x + s * .35, y + s * .45, s, s * .7, a, 'rgba(45,25,10,.5)'); oval(g, x, y, s, s * .7, a, ['#a98b6a', '#8c7259', '#c4a27c', '#77604c'][i % 4]); oval(g, x - s * .3, y - s * .25, s * .45, s * .28, a, 'rgba(255,240,215,.45)'); }  // kerikil
  for (let i = 0; i < 90 * skala; i++) { const x = n(0, w), y = n(0, h), a = n(0, 6.28), p = n(14, 30) * skala + 4; helai(g, x + 2, y + 3, p, p * .42, a, 'rgba(45,25,10,.4)'); helai(g, x, y, p, p * .42, a, ['#a8772f', '#8a5a24', '#c29a3e', '#6f7d33'][i % 4]); garis(g, x, y, x + Math.sin(a) * p * .9, y - Math.cos(a) * p * .9, 'rgba(70,40,15,.7)', 1.2); }  // daun gugur
}
function detailDaun(tex) {
  const g = tex.image.getContext('2d'), r = acakDetail(37), n = (a, b) => a + r() * (b - a);
  for (let i = 0; i < 520; i++) {
    const x = n(0, 512), y = n(0, 512), a = n(0, 6.28), p = n(22, 40), c = ['#9c9c9c', '#c4c4c4', '#e2e2e2', '#ffffff'][i % 4];
    helai(g, x + 4, y + 5, p, p * .5, a, 'rgba(25,25,25,.5)'); helai(g, x, y, p, p * .5, a, c);
    garis(g, x, y, x + Math.sin(a) * p * .9, y - Math.cos(a) * p * .9, 'rgba(90,90,90,.7)', 1.4);
  }
}
detailRumput(rumputTex); detailTanah(tanahTex); detailDaun(daunTex);
// relief: peta warna dipakai juga sebagai bump
const relief = (tex, k, extra = {}) => new THREE.MeshLambertMaterial({ map: tex, bumpMap: tex, bumpScale: k, ...extra });
// ---------- serat rumput, kulit batang, urat daun ----------
const bilahTex = paint(64, 256, (g) => { const G = g.createLinearGradient(0, 256, 0, 0); G.addColorStop(0, '#8f9a80'); G.addColorStop(.55, '#e8f0d8'); G.addColorStop(1, '#fffbe0'); g.fillStyle = G; g.fillRect(0, 0, 64, 256);
  for (const x of [12, 22, 42, 52]) garis(g, x, 256, x, 0, 'rgba(60,90,30,.28)', 2); garis(g, 32, 256, 32, 0, 'rgba(255,255,225,.85)', 4); });
const kulitTex = (dasar) => paint(256, 256, (g) => { const r = acakDetail(73); g.fillStyle = dasar; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 260; i++) { const x = r() * 256, y = r() * 256, p = 15 + r() * 60; garis(g, x, y, x + r() * 8 - 4, y + p, r() < .6 ? 'rgba(30,18,8,.5)' : 'rgba(255,225,180,.28)', 1 + r() * 4); }
  for (let i = 0; i < 12; i++) { const x = r() * 256, y = r() * 256; oval(g, x, y, 6 + r() * 7, 10 + r() * 9, 0, 'rgba(35,20,10,.55)'); oval(g, x, y, 3, 5, 0, 'rgba(150,110,70,.6)'); }
  for (let i = 0; i < 40; i++) oval(g, r() * 256, r() * 256, 3 + r() * 9, 2 + r() * 6, r() * 3, 'rgba(90,130,60,.3)'); }, { repeat: [2, 1] });  // lumut
function uratTex(ux, uy, ox, oy) {
  const t = paint(256, 256, (g) => { const r = acakDetail(79); g.fillStyle = '#d6d6d6'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 500; i++) oval(g, r() * 256, r() * 256, 1 + r() * 4, 1 + r() * 3, r() * 3, r() < .5 ? 'rgba(80,80,80,.18)' : 'rgba(255,255,255,.4)');
    for (let y = 250; y > 10; y -= 22) for (const s of [-1, 1]) garis(g, 128, y, 128 + s * 125, y - 48, 'rgba(255,255,255,.85)', 3);
    garis(g, 128, 256, 128, 0, '#ffffff', 9); });
  t.repeat.set(ux, uy); t.offset.set(ox, oy); return t;
}
// butiran netral untuk bahan polos: warna asli tetap, hanya dapat serat dan relief
const butirTex = paint(256, 256, (g) => { g.fillStyle = '#f2f2f2'; g.fillRect(0, 0, 256, 256); const r = acakDetail(61);
  for (let i = 0; i < 2600; i++) oval(g, r() * 256, r() * 256, 1 + r() * 4, 1 + r() * 2, r() * 3.14, r() < .5 ? 'rgba(90,90,90,.18)' : 'rgba(255,255,255,.35)'); }, { repeat: [2, 2] });
function teksturkan() {
  scene.traverse((o) => { const m = o.material;
    if (!o.isMesh || !m?.isMeshLambertMaterial || m.map || m.transparent) return;
    m.map = m.bumpMap = o.geometry === tuft ? bilahTex : butirTex; m.bumpScale = 1; m.needsUpdate = true; });
}
// benda berulang: satu InstancedMesh, posisi/ukuran/warna acak
const dummy = new THREE.Object3D();
function scatter(geo, mat, n, place, cols) {
  const m = new THREE.InstancedMesh(geo, mat, n);
  for (let i = 0; i < n; i++) { dummy.position.set(0, 0, 0); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); place(dummy, i); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); if (cols) m.setColorAt(i, new THREE.Color(cols[Math.floor(rnd() * cols.length)])); }
  m.castShadow = m.receiveShadow = true; scene.add(m); return m;
}
const side = () => rnd() < .5 ? -1 : 1;
const lumpy = (r, det, amt) => { const g = new THREE.IcosahedronGeometry(r, det), p = g.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + (vnoise(v.x * 7 + v.z * 5, v.y * 7, 3) - .5) * amt); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };
const bulat = (amt) => { const g = new THREE.SphereGeometry(1, 36, 26), p = g.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + (vnoise(v.x * 3.2 + v.z * 2.3, v.y * 3.2, 3) - .5) * amt); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };
const leafGeo = bulat(.34), white = () => matte({ color: 0xffffff }), rimbun = () => relief(daunTex, 2.5);
const GREENS = ['#3f7d38', '#4f9140', '#5fa347', '#2f6b35', '#6fae45'];
const tuft = (() => {
  const titik = [], indeks = [], uv = [];
  for (let b = 0; b < 5; b++) {
    const a = b * 1.256 + .4, c = Math.cos(a), s = Math.sin(a), tinggi = .17 + (b % 3) * .045, o = titik.length / 3;
    for (const [maju, y, lebar] of [[.008, 0, .014], [.03, tinggi * .6, .01], [.085, tinggi, .001]]) for (const sisi of [-1, 1]) { titik.push(c * maju - s * lebar * sisi, y, s * maju + c * lebar * sisi); uv.push((sisi + 1) / 2, y / tinggi); }
    for (const q of [0, 2]) { const [p0, p1, p2, p3] = [o + q, o + q + 1, o + q + 2, o + q + 3]; indeks.push(p0, p1, p2, p1, p3, p2, p0, p2, p1, p1, p2, p3); }  // dua sisi
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(titik, 3)); g.setIndex(indeks); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0);  // diterangi seperti tanah, tidak gelap sebelah
  return g;
})();
// helai daun kecil di tepi tajuk pohon dekat, supaya siluetnya tidak bulat mulus
const lembar = (() => { const s = new THREE.Shape(); s.moveTo(0, -.11); s.quadraticCurveTo(.075, 0, 0, .12); s.quadraticCurveTo(-.075, 0, 0, -.11); return new THREE.ShapeGeometry(s, 4); })();
function rimbunDaun(pusat, per) {  // pusat: [x, y, z, radius]
  const r = acakDetail(51 + pusat.length), m = new THREE.InstancedMesh(lembar, matte({ color: 0xffffff, side: THREE.DoubleSide, map: uratTex(1 / .08, 1 / .23, .5, .48) }), pusat.length * per);
  for (let i = 0; i < m.count; i++) {
    const [x, y, z, R] = pusat[Math.floor(i / per)], u = r() * 2 - 1, a = r() * 6.283, k = Math.sqrt(1 - u * u), d = R * (.92 + r() * .3);
    dummy.position.set(x + Math.cos(a) * k * d, y + u * d, z + Math.sin(a) * k * d); dummy.rotation.set(r() * 6.28, r() * 6.28, r() * 6.28); dummy.scale.setScalar(.7 + r() * .8); dummy.updateMatrix();
    m.setMatrixAt(i, dummy.matrix); m.setColorAt(i, new THREE.Color(GREENS[(r() * GREENS.length) | 0]));
  }
  m.castShadow = m.receiveShadow = true; scene.add(m); return m;
}
// ---------- rumah genteng ----------
const genteng = (c) => paint(256, 256, (g) => { g.fillStyle = c; g.fillRect(0, 0, 256, 256); for (let x = 0; x < 256; x += 24) for (let y = 0; y < 256; y += 24) { const G = g.createLinearGradient(x, 0, x + 24, 0); G.addColorStop(0, tone(c, .6)); G.addColorStop(.45, tone(c, rr(1.05, 1.4))); G.addColorStop(1, tone(c, .75)); g.fillStyle = G; g.fillRect(x, y, 24, 24); } for (let y = 0; y < 256; y += 24) { g.fillStyle = tone(c, .45); g.fillRect(0, y, 256, 5); g.fillStyle = 'rgba(255,230,200,.25)'; g.fillRect(0, y + 5, 256, 2); } for (let i = 0; i < 70; i++) oval(g, rr(0, 256), rr(0, 256), rr(3, 10), rr(2, 5), 0, 'rgba(60,80,40,.28)'); mottle(g, 256, 256, .16, 14, 14, 9); });
const winMat = new THREE.MeshLambertMaterial({ color: 0x4a7188, emissive: 0xffb347, emissiveIntensity: 0 });
const kayuPutih = matte({ color: 0xf0e6d0 }), batu = matte({ map: speck('#8d8880', [3, 1], .35) });
function rumah(x, z, ry, wallCol, roofCol, w = 3) {
  const g = group(null, x, 0, z, ry); blob(g, w + 1.6, 4.4, 0, .4, .6, .02); const dep = 2.2, wall = relief(temboktex(wallCol), 1);
  box(g, w + .25, .28, dep + .9, batu, 0, .14, .3);
  box(g, w, 1.75, dep, wall, 0, 1.15, 0);
  const tri = new THREE.Shape(); tri.moveTo(-dep / 2, 0); tri.lineTo(dep / 2, 0); tri.lineTo(0, .95);
  const gab = new THREE.ExtrudeGeometry(tri, { depth: w - .02, bevelEnabled: false }); gab.rotateY(Math.PI / 2); gab.translate(-w / 2 + .01, 0, 0); add(g, gab, wall, 0, 2.02, 0);
  const slope = Math.atan(.95 / (dep / 2)), len = Math.hypot(dep / 2, .95) + .38, rm = relief(genteng(roofCol), 8);
  for (const s of [-1, 1]) box(g, w + .55, .1, len, rm, 0, 2.53 - .1, s * (dep / 4 + .1), { r: [s * slope, 0, 0] });
  cyl(g, .08, .08, w + .6, matte({ color: tone(roofCol, .7) }), 0, 3.01, 0, { r: [0, 0, Math.PI / 2] });
  // teras
  box(g, w + .3, .09, 1.15, rm, 0, 1.93, dep / 2 + .45, { r: [.3, 0, 0] });
  for (const px of [-w / 2 + .1, -.55, .55, w / 2 - .1]) cyl(g, .05, .06, 1.55, kayuPutih, px, 1.02, dep / 2 + .9, { n: 8 });
  for (const s of [-1, 1]) { const x0 = s * (w / 4 + .32); box(g, w / 2 - .66, .06, .06, kayuPutih, x0, .72, dep / 2 + .9); for (let k = -3; k <= 3; k++) box(g, .035, .42, .035, kayuPutih, x0 + k * (w / 2 - .7) / 7, .49, dep / 2 + .9); }
  box(g, .58, 1.25, .06, matte({ map: woodTex('#7a4a28', 64, 128, 'y') }), 0, .9, dep / 2 + .02);
  for (const s of [-1, 1]) { const wx = s * w * .31; box(g, .66, .74, .05, matte({ color: 0x2f6b5e }), wx, 1.25, dep / 2 + .02); box(g, .52, .6, .06, winMat, wx, 1.25, dep / 2 + .025); box(g, .04, .6, .08, matte({ color: 0x2f6b5e }), wx, 1.25, dep / 2 + .03); }
  return g;
}
const WALLS = ['#e8d9b5', '#a9cfc0', '#f0c9a0', '#cfd9e8', '#e8c0c0', '#d9d08a'], ROOFS = ['#b8502f', '#a3452a', '#8d3b2c', '#c4632f', '#6f7f8f'];
const trunk = new THREE.CylinderGeometry(.09, .15, 1, 7); trunk.translate(0, .5, 0);
function pohon(spots) {
  scatter(trunk, relief(kulitTex('#6b4a2f'), 4), spots.length, (d, i) => { const [x, z, s] = spots[i]; d.position.set(x, 0, z); d.scale.set(s, 1.5 * s, s); });
  scatter(leafGeo, rimbun(), spots.length * 5, (d, i) => { const [x, z, s] = spots[Math.floor(i / 5)], k = i % 5; d.position.set(x + [0, -.6, .6, .1, -.15][k] * s, (1.75 + [.55, .1, .2, 0, .9][k]) * s, z + [0, .1, -.1, .5, -.2][k] * s); d.scale.setScalar([.75, .55, .58, .52, .45][k] * s); d.rotation.set(rr(0, 6), rr(0, 6), 0); }, GREENS);
  const dekat = spots.filter(([, z]) => z > -30);
  if (dekat.length) rimbunDaun(dekat.flatMap(([x, z, s]) => [0, 1, 2, 3, 4].map((k) => [x + [0, -.6, .6, .1, -.15][k] * s, (1.75 + [.55, .1, .2, 0, .9][k]) * s, z + [0, .1, -.1, .5, -.2][k] * s, [.75, .55, .58, .52, .45][k] * s * .34 * 2.9])), 45);
}
// pisang
const daun = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(.42, .45, 0, 1.6); s.quadraticCurveTo(-.42, .45, 0, 0); const g = new THREE.ShapeGeometry(s, 16), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, y * y * .28 - Math.abs(p.getX(i)) * .3); } g.computeVertexNormals(); return g; })();
const daunMat = matte({ color: 0x5ea63a, side: THREE.DoubleSide, map: uratTex(1 / .84, 1 / 1.6, .5, 0) }), urat = matte({ color: 0xb9d96a });
function pisang(x, z, s) { const g = group(null, x, 0, z); g.scale.setScalar(s); cyl(g, .07, .12, 1.3, relief(kulitTex('#8aa54f'), 2), 0, .65, 0); for (let i = 0; i < 9; i++) { const l = group(g, 0, 1.2 + (i % 3) * .12, 0, i * 2.4); l.rotation.order = 'YXZ'; l.rotation.x = rr(.25, 1.05); add(l, daun, daunMat); cyl(l, .012, .018, 1.3, urat, 0, .65, .03); } }
const bambu = matte({ color: 0xc9a558 });
function pagar(sx, z0, z1, jalan = () => 0) { for (let z = z0; z > z1; z -= .22) cyl(scene, .03, .03, rr(.58, .7), bambu, jalan(z) + sx, .32, z, { n: 6 }); for (let z = z0; z > z1; z -= 1) for (const y of [.24, .5]) cyl(scene, .022, .022, 1.02, bambu, jalan(z - .5) + sx, y, z - .5, { r: [Math.PI / 2, 0, 0], n: 6 }); }
const teksturAir = () => paint(256, 256, (g) => { g.fillStyle = '#3f97a8'; g.fillRect(0, 0, 256, 256); mottle(g, 256, 256, .18, 6, 14, 21); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(230,252,255,${rr(.25, .7)})`; g.fillRect(rr(0, 240), rr(0, 254), rr(8, 30), 2); }
  const r = acakDetail(97); g.lineWidth = 1.5;  // riak lengkung, pantulan gelap, buih
  for (let i = 0; i < 150; i++) { const x = r() * 256, y = r() * 256, p = 6 + r() * 20; g.strokeStyle = r() < .5 ? 'rgba(15,70,90,.5)' : 'rgba(200,245,255,.55)'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + p / 2, y - 3 - r() * 4, x + p, y); g.stroke(); }
  for (let i = 0; i < 40; i++) oval(g, r() * 256, r() * 256, .6 + r() * 1.4, .6 + r(), 0, 'rgba(255,255,255,.4)'); }, { repeat: [20, 1] });

// ---------- bahan kayu & kain ----------
const bahanKayu = (warna = '#a8682f') => relief(woodTex(warna), 2);
const bahanKain = (warna = '#d93a35', motif = 'polos') => relief(paint(256, 256, (g) => {
  g.fillStyle = warna; g.fillRect(0, 0, 256, 256);
  if (motif === 'kotak') for (let i = 0; i < 256; i += 48) { g.fillStyle = 'rgba(10,40,20,.4)'; g.fillRect(i, 0, 18, 256); g.fillRect(0, i, 256, 18); g.fillStyle = 'rgba(245,240,180,.5)'; g.fillRect(i + 30, 0, 4, 256); g.fillRect(0, i + 30, 256, 4); }
  if (motif === 'bunga') for (let y = 28; y < 256; y += 56) for (let x = 28 + (y % 112 ? 28 : 0); x < 256; x += 56) { for (let n = 0; n < 5; n++) oval(g, x + Math.cos(n * 1.257) * 9, y + Math.sin(n * 1.257) * 9, 7, 7, 0, '#fff1e6'); oval(g, x, y, 5, 5, 0, '#f2b52a'); }
  for (let i = 0; i < 256; i += 3) { garis(g, i, 0, i, 256, 'rgba(0,0,0,.12)', 1); garis(g, 0, i, 256, i, 'rgba(255,255,255,.10)', 1); } // anyaman
}), 1.5, { side: THREE.DoubleSide });
// jemuran: dua tiang, tali, beberapa kain
function jemuran(x, z, lebar = 2.6) {
  const g = group(null, x, 0, z), tiang = bahanKayu('#6b4a2f');
  for (const s of [-1, 1]) cyl(g, .04, .05, 1.7, tiang, s * lebar / 2, .85, 0);
  cyl(g, .008, .008, lebar, tiang, 0, 1.62, 0, { r: [0, 0, Math.PI / 2] });
  [['#d93a35', 'bunga'], ['#2f8a4c', 'kotak'], ['#e9e4d8', 'polos']].forEach(([w, m], i) => add(g, new THREE.PlaneGeometry(.55, .75), bahanKain(w, m), (i - 1) * .72, 1.23, 0));
  return g;
}
