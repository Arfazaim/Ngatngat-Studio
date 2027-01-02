// ---------- lokasi kaya detail: 'warungdekat' | 'desaramai' (butuh // @set kampung atau kampung2) ----------
// Dimuat sesudah semua set supaya tata letak lama tidak bergeser; acak sendiri lewat acakDetail.
{
  const r = acakDetail(211), n = (a, b) => a + r() * (b - a), pilih = (a) => a[(r() * a.length) | 0];
  const kanvas = (w, h, fn, opt) => matte({ map: paint(w, h, fn, opt) });

  // poster kertas aus dengan merek fiktif
  const poster = (judul, sub, warna, w, h, x, y, z, miring = 0) => add(scene, new THREE.PlaneGeometry(w, h), kanvas(256, Math.round(256 * h / w), (g) => {
    const H = Math.round(256 * h / w); g.fillStyle = warna; g.fillRect(0, 0, 256, H); mottle(g, 256, H, .16, 10, 10, 71);
    g.strokeStyle = 'rgba(255,245,220,.8)'; g.lineWidth = 6; g.strokeRect(10, 10, 236, H - 20);
    label(g, judul, 128, H * .4, 38, '#fff3d6'); label(g, sub, 128, H * .68, 26, '#ffe0a0');
    for (let i = 0; i < 5; i++) { g.fillStyle = '#c9b48c'; g.beginPath(); const px = r() < .5 ? n(0, 24) : n(232, 256), py = n(0, H); g.moveTo(px, py); g.lineTo(px + n(-26, 26), py + n(8, 30)); g.lineTo(px + n(-26, 26), py - n(8, 30)); g.fill(); }
  }), x, y, z, { r: [0, 0, miring], cast: false });

  // pot tanah liat berisi daun
  const pot = (x, z, s) => { cyl(scene, .14 * s, .1 * s, .22 * s, matte({ color: 0xa8553a }), x, .11 * s, z); cyl(scene, .155 * s, .155 * s, .035 * s, matte({ color: 0x8f432c }), x, .23 * s, z);
    for (let i = 0; i < 16; i++) add(scene, lembar, matte({ color: pilih([0x3f7d38, 0x5fa347, 0x6fae45]), side: THREE.DoubleSide }), x + n(-.13, .13) * s, (.3 + n(0, .22)) * s, z + n(-.1, .1) * s, { r: [n(-.8, .8), n(0, 6), n(-.8, .8)] }); };

  LOKASI.warungdekat = bangun((kabut) => {
    const kayu = relief(woodTex('#7a4a2a'), 2), hijau = relief(woodTex('#2f6b4a'), 2), gelap = matte({ color: 0x1c1410 });
    // lantai ubin retak
    flat(9, 7, relief(paint(512, 512, (g) => { g.fillStyle = '#8f8674'; g.fillRect(0, 0, 512, 512);
      for (let x = 0; x < 512; x += 128) for (let y = 0; y < 512; y += 128) { g.fillStyle = pilih(['#a39a86', '#968d7a', '#ada38d']); g.fillRect(x + 3, y + 3, 122, 122); }
      mottle(g, 512, 512, .14, 24, 24, 81); for (let i = 0; i < 14; i++) { let x = n(0, 512), y = n(0, 512); for (let k = 0; k < 5; k++) { const x2 = x + n(-18, 18), y2 = y + n(-18, 18); garis(g, x, y, x2, y2, 'rgba(50,40,30,.5)', 2); x = x2; y = y2; } } }, { repeat: [5, 4] }), 3), 0, .6, .006);
    // tembok, lisplang bawah, atap seng
    box(scene, 8, 3.6, .2, relief(temboktex('#d9a441'), 2), 0, 1.8, -2.4);
    box(scene, 8, .55, .03, relief(temboktex('#3f6b55'), 2), 0, .28, -2.285);
    for (let i = 0; i < 54; i++) cyl(scene, .055, .055, .8, matte({ color: i % 7 ? 0x6d7478 : 0x8a5a3c }), -4 + i * .15, 3.22, -1.95, { r: [1.25, 0, 0], n: 8 });
    // jendela warung: lubang gelap, kusen, daun jendela berkisi
    box(scene, 2.05, 1.65, .04, gelap, 0, 1.72, -2.28);
    for (const y of [.86, 2.58]) box(scene, 2.25, .11, .2, hijau, 0, y, -2.22);
    for (const x of [-1.08, 1.08]) box(scene, .11, 1.83, .2, hijau, x, 1.72, -2.22);
    for (const s of [-1, 1]) { box(scene, .52, 1.72, .05, hijau, s * 1.42, 1.72, -2.24); for (let i = 0; i < 12; i++) box(scene, .42, .055, .05, hijau, s * 1.42, .98 + i * .135, -2.2, { r: [.5, 0, 0] }); }
    // rak, botol, dan kaleng
    const botol = new THREE.CylinderGeometry(.045, .05, .2, 10), tutup = new THREE.CylinderGeometry(.018, .022, .07, 8), isi = ['#c0392b', '#d98324', '#8a4b1f', '#5a9bb5', '#4f8a3c'];
    for (const y of [1.05, 1.5, 1.95]) {
      box(scene, 2.05, .04, .22, kayu, 0, y, -2.16);
      for (let i = 0; i < 15; i++) { const x = -.93 + i * .133, warna = matte({ color: pilih(isi) });
        if (y === 1.5 && i > 7) { cyl(scene, .055, .055, .13, warna, x, y + .085, -2.14); cyl(scene, .057, .057, .05, matte({ color: 0xe8dcc0 }), x, y + .085, -2.14); }
        else { add(scene, botol, warna, x, y + .12, -2.14); add(scene, tutup, warna, x, y + .255, -2.14); add(scene, botol, matte({ color: 0xf0e2c4 }), x, y + .11, -2.138).scale.set(1.04, .3, 1.04); } }
    }
    // renteng sachet digantung
    for (const x of [-.86, -.66, .68, .88]) { cyl(scene, .004, .004, .9, gelap, x, 2.1, -2.02);
      for (let i = 0; i < 7; i++) box(scene, .13, .11, .015, kanvas(64, 64, (g) => { g.fillStyle = pilih(['#c9302c', '#2e7d4f', '#e0a020', '#2f5f9e']); g.fillRect(0, 0, 64, 64); g.fillStyle = '#fff3d6'; g.fillRect(8, 22, 48, 18); mottle(g, 64, 64, .2, 6, 6, 5); }), x, 2.48 - i * .12, -2.02, { r: [0, n(-.25, .25), n(-.08, .08)] }); }
    // keranjang buah gantung
    for (const s of [-1, 0, 1]) cyl(scene, .004, .004, .42, gelap, s * .09, 2.35, -1.98, { r: [0, 0, s * .4] });
    cyl(scene, .2, .13, .11, relief(woodTex('#b08040'), 3), 0, 2.13, -1.98);
    for (let i = 0; i < 9; i++) add(scene, new THREE.SphereGeometry(.055, 12, 10), matte({ color: pilih([0xe8902a, 0xd8c030, 0x7fae3a]) }), n(-.13, .13), 2.2 + n(0, .06), -1.98 + n(-.07, .07));
    // poster dan papan (merek fiktif)
    poster('KOPI GENTONG', 'sachet 2 ribu', '#8a2f22', .8, .42, -1.45, 2.83, -2.28, .03);
    poster('JUAL PULSA', 'dan token', '#c0452a', .55, .34, 1.45, 2.78, -2.28, -.05);
    poster('PASAR MALAM', 'sabtu, lapangan', '#2f5f80', .55, .75, 2.05, 1.55, -2.28, .04);
    poster('OBAT NYAMUK', 'cap Jago Tidur', '#a8791f', .5, .7, -2.05, 1.62, -2.28, -.03);
    // meja kayu, teko, gelas, toples kerupuk
    box(scene, 1.5, .07, .55, kayu, .45, .68, -1.55); for (const x of [-.22, 1.12]) for (const z of [-1.76, -1.34]) box(scene, .07, .66, .07, kayu, x, .33, z);
    const teko = relief(paint(256, 128, (g) => { g.fillStyle = '#e9ead8'; g.fillRect(0, 0, 256, 128); for (let i = 0; i < 60; i++) oval(g, n(0, 256), n(0, 128), n(5, 11), n(3, 7), n(0, 3), '#2f7a48'); }), 1);
    add(scene, new THREE.SphereGeometry(.14, 24, 18), teko, .65, .85, -1.55).scale.y = .85; cyl(scene, .02, .035, .2, teko, .82, .9, -1.55, { r: [0, 0, -.9] }); add(scene, new THREE.TorusGeometry(.085, .018, 8, 20), teko, .49, .86, -1.55); add(scene, new THREE.SphereGeometry(.028, 10, 8), gelap, .65, .99, -1.55);
    for (const x of [.02, .22, 1.02]) { cyl(scene, .06, .065, .012, kayuPutih, x, .722, -1.45); cyl(scene, .045, .038, .13, matte({ color: 0xb5713a }), x, .79, -1.45); }
    cyl(scene, .13, .13, .3, gloss({ color: 0xbfe0e8, transparent: true, opacity: .45 }, 90), -.18, .865, -1.62); cyl(scene, .14, .14, .05, matte({ color: 0xc0392b }), -.18, 1.04, -1.62);
    for (let i = 0; i < 22; i++) add(scene, new THREE.SphereGeometry(.045, 8, 6), matte({ color: 0xf0d9a0 }), -.18 + n(-.07, .07), .75 + n(0, .19), -1.62 + n(-.07, .07)).scale.y = .35;
    // bangku plastik
    const biru = matte({ color: 0x2a62b8 });
    for (const [x, z] of [[-1.45, -.9], [-1.05, -1.55], [1.5, -.75]]) { box(scene, .36, .06, .36, biru, x, .42, z); box(scene, .2, .005, .2, gelap, x, .453, z); for (const dx of [-.13, .13]) for (const dz of [-.13, .13]) cyl(scene, .025, .035, .42, biru, x + dx, .21, z + dz, { r: [dz * .6, 0, -dx * .6] }); }
    // pot, sapu, daun gugur, lampu gantung
    pot(-1.95, -2.05, 1.5); pot(2.1, -1.95, 1.2); pot(1.75, -2.1, .9);
    cyl(scene, .018, .018, 1.4, bambu, -2.35, .75, -2.1, { r: [0, 0, -.12] }); for (let i = 0; i < 20; i++) cyl(scene, .005, .005, .35, matte({ color: 0x6b5a2a }), -2.43 + n(-.08, .08), .17, -2.1 + n(-.04, .04), { r: [0, 0, n(-.3, .3)] });
    for (let i = 0; i < 70; i++) add(scene, lembar, matte({ color: pilih([0xc2702a, 0x9a8a3a, 0x8a4a22]), side: THREE.DoubleSide }), n(-2.6, 2.6), .02, n(-2, 2), { r: [-Math.PI / 2, 0, n(0, 6)], cast: false }).scale.setScalar(n(.3, .6));
    cyl(scene, .006, .006, .5, gelap, -.6, 3.05, -1.7); lampu(-.6, 2.75, -1.9, 4);
  });

  LOKASI.desaramai = bangun((kabut) => {
    const jalanTex = speck('#a07c58', [1, 9], .16); detailTanah(jalanTex);
    flat(2.4, 44, relief(jalanTex, 2), 0, -14, .008); flat(30, 1.6, relief(jalanTex, 2), 0, -7.2, .01);
    // dua lajur rumah di kiri dan kanan jalan
    let i = 0;
    for (const z of [-3.6, -10.6, -16, -21.5]) for (const x of [-7.2, -3.6, 3.6, 7.2]) {
      rumah(x + n(-.3, .3), z + n(-.4, .4), n(-.12, .12), WALLS[i % WALLS.length], ROOFS[(i * 3) % ROOFS.length], n(2.4, 2.9)); i++;
      pot(x + n(-1.2, 1.2), z + 2.3, n(.8, 1.3));
      if (r() < .6) { const dx = x + n(-1.5, 1.5); cyl(scene, .22, .22, .55, matte({ color: pilih([0x2f5f9e, 0xb8502f, 0x5a6a6a]) }), dx, .28, z + 1.9); }
    }
    jemuran(-5.4, -.9, 2); jemuran(5.5, -13.4, 2.2);
    pagar(-1.55, 2, -22, () => 0); pagar(1.55, 2, -22, () => 0);
    pohon([...Array(26)].map((_, k) => [(k % 2 ? 1 : -1) * n(9.5, 14), n(-24, 0), n(.9, 1.5)]));
    pohon([...Array(12)].map((_, k) => [-17 + k * 3 + n(-.8, .8), n(-31, -26), n(1.2, 1.8)]));
    for (const [x, z] of [[-1.9, -1.8], [5.4, -6], [-5.6, -13], [2.1, -18.5], [-2.1, -8.9]]) pisang(x, z, n(.8, 1.1));
    // penutup ujung jalan: rumah dan perbukitan
    rumah(0, -25.5, 0, WALLS[1], ROOFS[0], 3); rumah(-2.9, -27, .25, WALLS[2], ROOFS[3], 2.6); rumah(3, -27.5, -.25, WALLS[0], ROOFS[1], 2.6);
    for (const [x, z, R, h, c] of [[-14, -40, 13, 5, 0x4f7f45], [3, -46, 16, 7, 0x6a9468], [19, -41, 13, 5.5, 0x578a4c]]) add(scene, new THREE.SphereGeometry(1, 40, 20), matte({ color: c }), x, 0, z, { cast: false }).scale.set(R, h, R * .45);
    // tiang listrik dan kabel
    const tiang = relief(woodTex('#5c3f26'), 2), kabel = matte({ color: 0x1d1a1c });
    for (const z of [1, -6, -13, -20]) { cyl(scene, .06, .09, 3.8, tiang, 1.9, 1.9, z); box(scene, .7, .07, .07, tiang, 1.9, 3.65, z); }
    for (const x of [1.62, 2.18]) for (const z of [-2.5, -9.5, -16.5]) cyl(scene, .008, .008, 7, kabel, x, 3.68, z, { r: [Math.PI / 2, 0, 0] });
    // rumput, batu, bunga, sayuran kebun
    scatter(tuft, white(), 2600, (d) => { d.position.set((r() < .5 ? -1 : 1) * n(1.7, 12), 0, n(-25, 4)); d.rotation.y = n(0, 6); d.scale.setScalar(n(.6, 1.4)); }, GREENS);
    scatter(new THREE.IcosahedronGeometry(.042, 1), batu, 200, (d) => { d.position.set((r() < .5 ? -1 : 1) * n(1.15, 1.5), .03, n(-24, 4)); d.rotation.set(n(0, 6), n(0, 6), 0); d.scale.setScalar(n(.5, 1.3)); });
    for (let k = 0; k < 120; k++) add(scene, new THREE.SphereGeometry(.035, 8, 6), matte({ color: pilih([0xf2d14a, 0xe86a8a, 0xf4f0e0]) }), (r() < .5 ? -1 : 1) * n(1.7, 6), n(.08, .18), n(-14, 3));
    for (let bx = 0; bx < 8; bx++) for (let bz = 0; bz < 5; bz++) add(scene, leafGeo, rimbun(), 3 + bx * .4, .06, -.2 - bz * .45).scale.set(.38, .26, .38);
    lampu(-1.75, 2.1, -4.5, 7); cyl(scene, .04, .05, 2.1, bambu, -1.75, 1.05, -4.5);
    kabut(-4, -20, 5); kabut(4, -24, 5);
  });
}

// ---------- kit rumah baru: rumahBaru(x, z, ry, { tembok, atap, w }) ----------
const TEMBOK_RUMAH = {
  bata: (g, r) => { g.fillStyle = '#c9b49a'; g.fillRect(0, 0, 512, 256);
    for (let y = 0, b = 0; y < 256; y += 22, b++) for (let x = b % 2 ? -26 : 0; x < 512; x += 52) { g.fillStyle = ['#a4472f', '#b5573a', '#93402c', '#bd6844'][(r() * 4) | 0]; g.fillRect(x + 2, y + 2, 48, 18); g.fillStyle = 'rgba(255,225,200,.2)'; g.fillRect(x + 2, y + 2, 48, 3); } },
  cat: (g, r) => { g.fillStyle = '#bfe0d2'; g.fillRect(0, 0, 512, 256); mottle(g, 512, 256, .1, 9, 6, 91);
    for (let i = 0; i < 9; i++) { const x = r() * 512, y = 150 + r() * 100; for (let k = 0; k < 14; k++) oval(g, x + r() * 40 - 20, y + r() * 24 - 12, 4 + r() * 10, 3 + r() * 7, r() * 3, k % 3 ? '#a9a294' : '#a4472f'); }
    for (let i = 0; i < 6; i++) { let x = r() * 512, y = r() * 150; for (let k = 0; k < 6; k++) { const x2 = x + r() * 24 - 12, y2 = y + 6 + r() * 14; garis(g, x, y, x2, y2, 'rgba(60,50,40,.45)', 1.5); x = x2; y = y2; } } },
  bilik: (g, r) => { g.fillStyle = '#8a6a34'; g.fillRect(0, 0, 512, 256);
    for (let y = 0; y < 256; y += 16) for (let x = 0; x < 512; x += 16) { const datar = ((x + y) / 16) % 2; g.fillStyle = ['#c9a45c', '#b8914c', '#d6b56e'][(r() * 3) | 0]; g.fillRect(x + 1, y + 1, datar ? 15 : 13, datar ? 13 : 15); garis(g, x + 2, y + 8, x + 14, y + 8, 'rgba(90,60,20,.35)', 1); } },
  papan: (g, r) => { for (let x = 0; x < 512; x += 34) { g.fillStyle = ['#8a5a32', '#7a4c2a', '#99683c'][(r() * 3) | 0]; g.fillRect(x, 0, 34, 256); g.fillStyle = 'rgba(25,12,5,.75)'; g.fillRect(x, 0, 3, 256);
      for (let i = 0; i < 7; i++) { const px = x + 6 + r() * 24; garis(g, px, r() * 100, px + r() * 6 - 3, 150 + r() * 106, 'rgba(50,25,10,.35)', 1.5); }
      oval(g, x + 17, 30 + r() * 200, 3, 6, 0, 'rgba(35,15,5,.8)'); for (const y of [14, 238]) oval(g, x + 17, y, 2.5, 2.5, 0, '#3b3b3b'); } },
};
const ATAP_RUMAH = {
  genteng: (g, r) => { for (let y = 0; y < 256; y += 28) for (let x = (y / 28) % 2 ? -12 : 0; x < 256; x += 24) { g.fillStyle = ['#b8502f', '#a3452a', '#c4632f', '#8d3b2c'][(r() * 4) | 0]; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 23, y); g.lineTo(x + 23, y + 20); g.quadraticCurveTo(x + 11, y + 32, x, y + 20); g.fill(); garis(g, x + 7, y + 2, x + 7, y + 22, 'rgba(255,215,180,.4)', 3); } },
  seng: (g, r) => { for (let x = 0; x < 256; x += 16) { const G = g.createLinearGradient(x, 0, x + 16, 0); G.addColorStop(0, '#5a646b'); G.addColorStop(.5, '#c3ccd2'); G.addColorStop(1, '#5a646b'); g.fillStyle = G; g.fillRect(x, 0, 16, 256); }
    for (let i = 0; i < 70; i++) oval(g, r() * 256, r() * 256, 2 + r() * 7, 4 + r() * 20, 0, 'rgba(150,75,30,.45)'); for (const y of [20, 128, 236]) for (let x = 8; x < 256; x += 32) oval(g, x, y, 2.5, 2.5, 0, '#33383c'); },
  ijuk: (g, r) => { g.fillStyle = '#3a2c1c'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 2600; i++) { const x = r() * 256, y = r() * 256; garis(g, x, y, x + r() * 6 - 3, y + 8 + r() * 18, ['#6b5030', '#8a6b40', '#4a3822', '#a38a58'][(r() * 4) | 0], 1.5); }
    for (let y = 60; y < 256; y += 64) { g.fillStyle = 'rgba(15,8,2,.45)'; g.fillRect(0, y, 256, 6); } },
  asbes: (g, r) => { g.fillStyle = '#9ea29c'; g.fillRect(0, 0, 256, 256); mottle(g, 256, 256, .14, 12, 12, 93); for (let x = 0; x < 256; x += 32) { g.fillStyle = 'rgba(40,45,40,.35)'; g.fillRect(x, 0, 6, 256); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x + 14, 0, 6, 256); }
    for (let i = 0; i < 90; i++) oval(g, r() * 256, r() * 256, 2 + r() * 9, 2 + r() * 6, 0, 'rgba(70,95,55,.35)'); },
};
function rumahBaru(x, z, ry = 0, { tembok = 'bata', atap = 'genteng', w = 3 } = {}) {
  if (!TEMBOK_RUMAH[tembok] || !ATAP_RUMAH[atap]) throw new Error(`rumahBaru: tembok/atap tidak ada: ${tembok}/${atap}`);
  const dinding = relief(paint(512, 256, (g) => TEMBOK_RUMAH[tembok](g, acakDetail(301)), { repeat: [1, 1] }), 2.5);
  const penutup = relief(paint(256, 256, (g) => ATAP_RUMAH[atap](g, acakDetail(307)), { repeat: [2, 1] }), 4);
  const g = group(null, x, 0, z, ry), dep = 2.2, kusen = relief(woodTex('#4f3520'), 2), kaca = matte({ color: 0x3d5f74 });
  blob(g, w + 1.4, 3.8, 0, .3, .55, .02);
  box(g, w + .2, .24, dep + .9, batu, 0, .12, .3);
  box(g, w, 1.75, dep, dinding, 0, 1.11, 0);
  const segitiga = new THREE.Shape(); segitiga.moveTo(-dep / 2, 0); segitiga.lineTo(dep / 2, 0); segitiga.lineTo(0, .95);
  const sopi = new THREE.ExtrudeGeometry(segitiga, { depth: w - .02, bevelEnabled: false }); sopi.rotateY(Math.PI / 2); sopi.translate(-w / 2 + .01, 0, 0); add(g, sopi, dinding, 0, 1.985, 0);
  const miring = Math.atan(.95 / (dep / 2)), panjang = Math.hypot(dep / 2, .95) + .38;
  for (const s of [-1, 1]) box(g, w + .55, .1, panjang, penutup, 0, 2.395, s * (dep / 4 + .1), { r: [s * miring, 0, 0] });
  cyl(g, .08, .08, w + .6, kusen, 0, 2.975, 0, { r: [0, 0, Math.PI / 2] });
  box(g, w + .3, .08, 1.1, penutup, 0, 1.88, dep / 2 + .42, { r: [.3, 0, 0] });
  for (const px of [-w / 2 + .1, w / 2 - .1]) cyl(g, .05, .06, 1.5, kusen, px, .99, dep / 2 + .85, { n: 8 });
  box(g, .68, 1.32, .05, kusen, 0, .9, dep / 2 + .02); box(g, .54, 1.22, .06, relief(woodTex('#7a4a28', 64, 128, 'y'), 2), 0, .86, dep / 2 + .03);
  for (const s of [-1, 1]) { const wx = s * w * .31; box(g, .68, .72, .05, kusen, wx, 1.22, dep / 2 + .02); box(g, .54, .58, .06, kaca, wx, 1.22, dep / 2 + .025); for (const k of [-.13, 0, .13]) box(g, .025, .58, .08, kusen, wx + k, 1.22, dep / 2 + .03); }
  return g;
}
