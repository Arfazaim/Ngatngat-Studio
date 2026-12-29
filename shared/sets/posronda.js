// Set bersama: bagian dalam Pos Ronda (malam/siang), menyusun komponen dari shared/komponen.js.
// Wajib menyediakan: cam, roadX, hidup(t), cahaya(malam) agar kompatibel dengan shared/sets/karakter.js.
const cam = new THREE.PerspectiveCamera(44, W / H, .2, 160);
cam.position.set(0, 1.85, 4.5); cam.lookAt(0, 1.25, -4);
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, far: 45 });
sun.shadow.camera.updateProjectionMatrix();

// ---------- tanah & jalan kampung di belakang pos ronda ----------
flat(160, 160, relief(rumputTex, 2), 0, 0, -.02);
const roadX = (z) => Math.sin(z * .11) * 1.4;
const roadGeo = new THREE.PlaneGeometry(3.2, 48, 1, 48);
roadGeo.rotateX(-Math.PI / 2); roadGeo.translate(0, 0, -26);
{ const p = roadGeo.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + roadX(p.getZ(i))); }
add(scene, roadGeo, relief(tanahTex, 3), 0, .005, 0, { cast: false });
scatter(tuft, white(), 1200, (d) => {
  const z = rr(-26, 2), x = roadX(z) + side() * rr(1.8, 10);
  d.position.set(x, 0, z); d.rotation.set(rr(-.3, .3), rr(0, 6), rr(-.3, .3)); d.scale.setScalar(rr(.7, 1.4));
}, GREENS);

// ---------- bangunan utama: interior & dek kayu Pos Ronda (z = -2.2..+1.8, dek y = 0.25) ----------
const posG = group(null, 0, 0, -.1);
const kayuGelap = bahanKayu('#633b1e'), kayuPapan = bahanKayu('#8d582d'), kayuTerang = bahanKayu('#b37a45');
const bilikTex = paint(256, 256, (g) => {
  g.fillStyle = '#a8834e'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) for (let x = 0; x < 256; x += 32) {
    const off = (y / 16) % 2 ? 16 : 0;
    g.fillStyle = ((x + y) / 16) % 2 ? '#be975d' : '#8d6a3a';
    g.fillRect((x + off) % 256, y, 28, 13);
    garis(g, 0, y, 256, y, 'rgba(45,25,10,.35)', 2);
  }
  mottle(g, 256, 256, .1, 16, 16, 7);
}, { repeat: [3, 2] });
const bilikMat = relief(bilikTex, 2.5);

// Fondasi batu & lantai papan kayu Pos Ronda (luas agar aman buat Raka, Pak Darmo, Mbak Sri, Oyen)
box(posG, 4.4, .22, 3.8, batu, 0, .11, 0);
box(posG, 4.2, .06, 3.6, kayuPapan, 0, .24, 0);
blob(posG, 5.2, 4.6, 0, 0, .55, .01);

// 4 tiang sudut & rangka atas
for (const px of [-1.95, 1.95]) for (const pz of [-1.65, 1.65]) box(posG, .14, 2.5, .14, kayuGelap, px, 1.48, pz);
box(posG, 4.15, .12, .12, kayuGelap, 0, 2.66, -1.65);
box(posG, 4.15, .12, .12, kayuGelap, 0, 2.66, 1.65);
for (const px of [-1.95, 1.95]) box(posG, .12, .12, 3.4, kayuGelap, px, 2.66, 0);

// Setengah dinding belakang anyaman bilik bambu + kisi jendela terbuka ke jalan kampung malam
box(posG, 3.85, .95, .08, bilikMat, 0, .74, -1.65);
box(posG, 3.85, .10, .12, kayuGelap, 0, 1.24, -1.65);
// Dinding bilik kiri & kanan setengah badan + pagar bambu depan samping
for (const s of [-1, 1]) {
  box(posG, .08, .92, 3.25, bilikMat, s * 1.95, .72, 0);
  box(posG, .12, .09, 3.25, kayuGelap, s * 1.95, 1.20, 0);
}

// Atap genteng Pos Ronda (tinggi 2.75..3.35 agar aman tidak menutup pemandangan kampung di belakang)
const atapMat = relief(genteng('#8d3b2c'), 8);
box(posG, 4.9, .10, 2.4, atapMat, 0, 2.96, .85, { r: [.34, 0, 0] });
box(posG, 4.9, .10, 2.4, atapMat, 0, 2.96, -.85, { r: [-.34, 0, 0] });
cyl(posG, .09, .09, 4.95, matte({ color: '#61261b' }), 0, 3.38, 0, { r: [0, 0, Math.PI / 2] });

// ---------- perabot & properti khas pos ronda ----------
// Bangku kayu belakang (kiri–kanan) + meja kayu rendah di tengah
box(posG, 3.3, .07, .55, kayuTerang, 0, .64, -1.28);
for (const lx of [-1.45, 0, 1.45]) box(posG, .08, .38, .44, kayuGelap, lx, .44, -1.28);

// Meja kayu kecil di tengah (tinggi permukaan y = 0.60 — pas untuk kopi & gorengan)
box(posG, .84, .06, .54, kayuTerang, .05, .58, -.28);
for (const [lx, lz] of [[-.30, -.48], [.40, -.48], [-.30, -.08], [.40, -.08]]) box(posG, .06, .34, .06, kayuGelap, lx, .40, lz);

// Termos merah, 2 cangkir kopi panas, & piring gorengan di atas meja
cyl(posG, .075, .085, .26, gloss({ color: '#b52b27' }), .30, .74, -.36);
cyl(posG, .062, .062, .05, matte({ color: '#e8dfc8' }), .30, .89, -.36);
for (const [cx, cz] of [[-.14, -.24], [.06, -.38]]) {
  cyl(posG, .045, .040, .08, gloss({ color: '#eee6d4' }), cx, .65, cz);
  cyl(posG, .040, .040, .01, matte({ color: '#2b1b12' }), cx, .69, cz);
}
cyl(posG, .12, .09, .025, gloss({ color: '#dfd6c2' }), .04, .62, -.16);
for (const [gx, gz] of [[.0, -.16], [.08, -.14], [.04, -.20]]) add(posG, lumpy(.040, 1, .35), matte({ color: '#cf8a2c' }), gx, .65, gz);

// Kentongan bambu gantung di sisi kanan dalam (terlihat jelas tanpa menghalangi karakter!)
const kentongG = group(posG, 1.56, 1.62, -.85);
cyl(kentongG, .075, .075, .52, bahanKayu('#b98c44'), 0, 0, 0);
box(kentongG, .032, .32, .085, matte({ color: '#1a120c' }), 0, 0, .052);
cyl(kentongG, .015, .018, .24, kayuGelap, .12, -.05, .04, { r: [0, 0, .25] });

// Papan "POS RONDA" + Jam Dinding (01:00) + Jadwal Ronda di tiang/dinding belakang (aman di dalam frame!)
box(posG, 1.30, .26, .04, matte({ map: paint(512, 96, (g) => {
  g.fillStyle = '#f6e7b4'; g.fillRect(0, 0, 512, 96);
  g.strokeStyle = '#3a2416'; g.lineWidth = 8; g.strokeRect(4, 4, 504, 88);
  label(g, 'POS RONDA RT 03', 256, 52, 46, '#2f5a34');
}) }), 0, 2.38, -1.56);

const jamTex = paint(256, 256, (g) => {
  g.fillStyle = '#5a3418'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill();
  g.fillStyle = '#f5ecd2'; g.beginPath(); g.arc(128, 128, 108, 0, 7); g.fill();
  for (let i = 1; i <= 12; i++) label(g, String(i), 128 + Math.sin(i * Math.PI / 6) * 84, 128 - Math.cos(i * Math.PI / 6) * 84, 24, '#241810');
  garis(g, 128, 128, 162, 76, '#1a100a', 11);
  garis(g, 128, 128, 128, 38, '#1a100a', 7);
  g.fillStyle = '#b52b27'; g.beginPath(); g.arc(128, 128, 9, 0, 7); g.fill();
});
// Tiang kayu tipis belakang kiri untuk jam dinding 01:00 agar terlihat utuh di atas bangku!
box(posG, .52, 1.45, .05, kayuGelap, -1.25, 1.38, -1.63);
add(posG, new THREE.CircleGeometry(.21, 32), matte({ map: jamTex }), -1.25, 1.72, -1.59, { cast: false });

box(posG, .56, .46, .04, matte({ map: paint(256, 192, (g) => {
  g.fillStyle = '#f5edd6'; g.fillRect(0, 0, 256, 192); g.strokeStyle = '#3a2416'; g.lineWidth = 8; g.strokeRect(4, 4, 248, 184);
  label(g, 'JADWAL RONDA', 128, 34, 24, '#8b241c');
  ['RAKA', 'PAK DARMO', 'MBAK SRI'].forEach((n, i) => label(g, `${i + 1}. ${n}`, 128, 76 + i * 36, 22, '#2a1d14'));
}) }), 1.25, 1.56, -1.59);

// Lampu bohlam gantung tunggal di dalam Pos Ronda
cyl(posG, .01, .01, .48, matte({ color: '#1d1a1c' }), 0, 2.48, -.15);
const bohlamMat = new THREE.MeshLambertMaterial({ color: 0xffe49c, emissive: 0xffb84d, emissiveIntensity: 0 });
add(posG, new THREE.SphereGeometry(.095, 14, 12), bohlamMat, 0, 2.22, -.15, { cast: false });
const glowTex = paint(128, 128, (g) => glow(g, 64, 64, 64, '#ffc766', .95));
const bohlamGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false }));
bohlamGlow.position.set(0, 2.12, -.25); bohlamGlow.scale.setScalar(2.1); scene.add(bohlamGlow);
const rondaLight = new THREE.PointLight(0xffb457, 0, 12, 1.25);
rondaLight.position.set(0, 2.08, -.25); rondaLight.castShadow = true; rondaLight.shadow.bias = -0.0008;
scene.add(rondaLight);
const rondaFill = new THREE.PointLight(0xffc97a, 0, 7, 1.4);
rondaFill.position.set(0, 1.45, .85); scene.add(rondaFill);
const kolamLantai = flat(3.6, 3.0, new THREE.MeshBasicMaterial({ map: glowTex, color: 0xff9a3c, transparent: true, opacity: .14, blending: THREE.AdditiveBlending, depthWrite: false }), 0, -.1, .28);

// ---------- kampung malam di belakang pos ronda (supaya frame penuh & hidup) ----------
[[-4.8, -7.2, .42], [4.8, -7.6, -.45], [-5.2, -14.5, .35], [5.4, -15.0, -.38], [-1.8, -22.5, .15], [3.6, -23.0, -.25]]
  .forEach(([x, z, ry], i) => rumah(x, z, ry, WALLS[i % 6], ROOFS[i % 5], rr(2.8, 3.2)));
pohon([[-7.2, -4.5, 1.25], [7.2, -4.8, 1.2], [-3.2, -11.5, 1.05], [3.2, -11.8, 1.0], [-7.5, -18, 1.3], [7.8, -18, 1.25], [-1.5, -28, 1.2], [2.5, -28, 1.15]]);
pisang(-3.2, -2.5, 1.15); pisang(3.4, -2.6, 1.2); pisang(-3.6, -8.5, 1.05);
pagar(-2.3, -4.0, -18, roadX); pagar(2.3, -4.0, -18, roadX);

// Tiang listrik & kabel jalan kampung belakang
const kayuTiang = matte({ color: '#5c3f26' }), kabelMat = matte({ color: '#1d1a1c' });
const poles = [[-7, 2.3], [-16, 2.3], [-25, 2.3]].map(([z, sx]) => [roadX(z) + sx, z]);
poles.forEach(([x, z], i) => {
  cyl(scene, .07, .1, 5.2, kayuTiang, x, 2.6, z); box(scene, .9, .08, .08, kayuTiang, x, 4.95, z);
  if (i + 1 < poles.length) for (const o of [-.35, .35]) {
    const [x2, z2] = poles[i + 1];
    const c = new THREE.QuadraticBezierCurve3(V(x + o, 5.0, z), V((x + x2) / 2 + o, 4.35, (z + z2) / 2), V(x2 + o, 5.0, z2));
    add(scene, new THREE.TubeGeometry(c, 20, .012, 4), kabelMat, 0, 0, 0, { cast: false });
  }
});

// Lampu jalan jauh & kolam cahaya malam
const streetLamps = [[-2.4, -6.5], [roadX(-13) + 2.1, -13], [roadX(-20) - 2.1, -20]].map(([x, z]) => {
  cyl(scene, .05, .07, 2.7, kayuTiang, x, 1.35, z);
  add(scene, new THREE.SphereGeometry(.11, 10, 8), winMat, x, 2.75, z);
  const l = new THREE.PointLight(0xffb457, 0, 9, 1.3); l.position.set(x, 2.6, z + .2); scene.add(l);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false }));
  sp.position.set(x, 2.75, z + .1); sp.scale.setScalar(1.6); scene.add(sp);
  return [l, sp];
});

// Langit, awan, bintang, bulan, uap kopi & kunang-kunang
const langit = (stops) => paint(8, 512, (g) => fade(g, 0, 0, 0, 512, stops, [0, 0, 8, 512]));
const skyDay = langit([[0, '#4f9fe0'], [.28, '#93ccf2'], [.46, '#f4ead2'], [1, '#f4ead2']]);
const skyNight = langit([[0, '#060a1e'], [.28, '#13224d'], [.48, '#2d3d73'], [1, '#2d3d73']]);
const clouds = group(null);
for (const [x, y, z, s] of [[-14, 18, -75, 1.4], [12, 22, -80, 1.6]]) for (let i = 0; i < 5; i++) {
  const m = add(clouds, new THREE.SphereGeometry(1, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }), x + (i - 2) * 2 * s, y + (i % 2) * .6 * s, z, { cast: false });
  m.scale.set(2.2 * s, (i === 2 ? 1.8 : 1.2) * s, 1);
}
const stars = group(null);
for (let i = 0; i < 140; i++) add(stars, new THREE.SphereGeometry(rr(.06, .15), 5, 4), new THREE.MeshBasicMaterial({ color: 0xfff6d0, fog: false }), rr(-42, 42), rr(10, 52), -90, { cast: false });
add(stars, new THREE.CircleGeometry(2.1, 36), new THREE.MeshBasicMaterial({ color: 0xfdf3c4, fog: false }), -9, 22, -89, { cast: false });

const uapKopi = [...Array(6)].map((_, i) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex, color: 0xf6f0e6, transparent: true, depthWrite: false }));
  scene.add(s); return { s, k: i / 6 };
});
const kunang = [...Array(12)].map((_, i) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffe478, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
  scene.add(s); return { s, x0: rr(-4.5, 4.5), y0: rr(.6, 2.2), z0: rr(-9, -2.5), ph: i * 1.3 };
});

renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
scene.traverse((o) => { const m = o.material; if (m && m.map) { m.map.anisotropy = 16; m.map.needsUpdate = true; } });

function cahaya(n) {
  scene.background = n ? skyNight : skyDay;
  scene.fog = new THREE.Fog(n ? 0x1a264d : 0xd6e8dc, n ? 10 : 18, n ? 78 : 110);
  hemi.color.set(n ? 0x627ec4 : 0xdff0ff);
  hemi.groundColor.set(n ? 0x242038 : 0x8a7a55);
  hemi.intensity = n ? .85 : 1.50;
  sun.position.set(...(n ? [-8, 14, 6] : [-14, 11, 7]));
  sun.color.set(n ? 0x7c97f2 : 0xffe4b8);
  sun.intensity = n ? .55 : 2.3;
  fill.intensity = n ? .2 : .45;

  winMat.emissiveIntensity = n ? 1 : 0; winMat.color.set(n ? 0x8a5a20 : 0x4a7188);
  bohlamMat.emissiveIntensity = n ? 1.2 : 0;
  bohlamGlow.visible = n;
  rondaLight.intensity = n ? 11.5 : 0;
  rondaFill.intensity = n ? 3.2 : 0;
  kolamLantai.visible = n;
  for (const [l, sp] of streetLamps) { l.intensity = n ? 8 : 0; sp.visible = n; }
  stars.visible = n; clouds.visible = !n;
  kunang.forEach((k) => { k.s.visible = n; });
}

function hidup(t) {
  clouds.position.x = t * .45;
  for (const u of uapKopi) {
    const k = (u.k + t * .32) % 1;
    u.s.position.set(-.05 + Math.sin(k * 7 + t * 2) * .04, .74 + k * .36, -.36);
    u.s.scale.setScalar(.09 + k * .16);
    u.s.material.opacity = .40 * Math.sin(Math.PI * k);
  }
  for (const k of kunang) {
    k.s.position.set(k.x0 + Math.sin(t * .9 + k.ph) * .45, k.y0 + Math.cos(t * 1.2 + k.ph) * .25, k.z0);
    const pulse = .08 + .10 * Math.max(0, Math.sin(t * 3.5 + k.ph));
    k.s.scale.setScalar(pulse);
  }
}
