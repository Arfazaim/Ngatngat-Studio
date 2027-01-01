// ---------- karakter 2D (rig drawStick) ----------
const CW = 768, CHH = 1024, S = 720, FY = 960;
function checker(g, x, y, w, h) { g.fillStyle = '#2f8a4c'; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(10,50,25,.55)'; for (let i = x; i < x + w; i += .055) g.fillRect(i, y, .018, h); for (let j = y; j < y + h; j += .055) g.fillRect(x, j, w, .018); g.fillStyle = 'rgba(240,235,160,.55)'; for (let i = x + .036; i < x + w; i += .055) g.fillRect(i, y, .005, h); }
const COSTUME = {
  dika: { base: { cols: ['#f2b52a', '#f2b52a'], hat: 'none', belt: false }, over(g) {
    g.beginPath(); g.moveTo(-.12, -.33); g.lineTo(.12, -.33); g.lineTo(.14, -.17); g.lineTo(.015, -.17); g.lineTo(0, -.25); g.lineTo(-.015, -.17); g.lineTo(-.14, -.17); g.closePath(); fillStroke(g, '#c8402f', .017);
    g.beginPath(); g.arc(0, -.765, .196, Math.PI * 1.06, Math.PI * 1.94); g.quadraticCurveTo(.09, -.87, .03, -.9); g.quadraticCurveTo(-.06, -.84, -.19, -.812); g.closePath(); fillStroke(g, '#231815', .015);
    g.beginPath(); g.moveTo(-.02, -.955); g.quadraticCurveTo(.02, -1.07, .09, -1.04); g.quadraticCurveTo(.05, -1, .05, -.95); fillStroke(g, '#231815', .013);
  } },
  raka: { base: { cols: ['#e9e4d8', '#e9e4d8'], hat: 'none', belt: false }, over(g) {
    g.save(); g.beginPath(); g.moveTo(-.125, -.345); g.lineTo(.125, -.345); g.lineTo(.15, -.07); g.lineTo(-.15, -.07); g.closePath(); g.save(); g.clip(); checker(g, -.16, -.35, .32, .3); g.restore(); fillStroke(g, null, .017); g.restore();
    g.save(); g.translate(.015, -.925); g.rotate(.2); g.beginPath(); g.moveTo(-.135, .035); g.lineTo(-.115, -.075); g.quadraticCurveTo(0, -.105, .115, -.075); g.lineTo(.135, .035); g.quadraticCurveTo(0, 0, -.135, .035); g.closePath(); fillStroke(g, '#1c1a20', .017); g.restore();
  } },
  sri: { base: { cols: ['#d93a35', '#d93a35'], hat: 'none', belt: false }, over(g) {
    g.beginPath(); g.moveTo(-.12, -.36); g.lineTo(.12, -.36); g.lineTo(.19, -.13); g.quadraticCurveTo(0, -.09, -.19, -.13); g.closePath(); fillStroke(g, '#d93a35', .017);
    for (const [x, y] of [[-.07, -.55], [.06, -.48], [-.04, -.4], [.08, -.3], [-.11, -.22], [.02, -.19], [.13, -.17]]) { for (let i = 0; i < 5; i++) { circle(g, x + Math.cos(i * 1.257) * .016, y + Math.sin(i * 1.257) * .016, .012); g.fillStyle = '#fff1e6'; g.fill(); } circle(g, x, y, .009); g.fillStyle = '#f2b52a'; g.fill(); }
    g.beginPath(); g.arc(0, -.765, .196, Math.PI * 1.08, Math.PI * 1.92); g.quadraticCurveTo(0, -.9, -.19, -.812); g.closePath(); fillStroke(g, '#2b1d1a', .015);
    for (const [x, y, a] of [[-.12, -.935, -.5], [0, -.972, 0], [.12, -.935, .5]]) { g.save(); g.translate(x, y); g.rotate(a); rrect(g, -.055, -.032, .11, .064, .03); fillStroke(g, '#f48fb1', .013); line(g, -.018, -.032, -.018, .032, .008); line(g, .018, -.032, .018, .032, .008); g.restore(); }
  } },
  darmo: { base: { cols: ['#f7f7f2', '#f7f7f2'], hat: 'none', belt: true }, over(g) {
    for (const s of [-1, 1]) { line(g, s * .115, -.6, s * .085, -.53, .03, HEAD); g.beginPath(); g.moveTo(0, -.718); g.quadraticCurveTo(s * .06, -.745, s * .13, -.68); g.quadraticCurveTo(s * .07, -.668, 0, -.695); g.closePath(); fillStroke(g, '#231815', .011); g.beginPath(); g.ellipse(s * .17, -.82, .028, .07, s * -.35, 0, TAU); g.fillStyle = '#231815'; g.fill(); }
  } },
};
function makeChar(kind, height = 1.55) {
  const cv = document.createElement('canvas'); cv.width = CW; cv.height = CHH; const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const u = height / S, geo = new THREE.PlaneGeometry(CW * u, CHH * u); geo.translate(0, (FY - CHH / 2) * u, 0);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, alphaTest: .5, side: THREE.DoubleSide }));
  mesh.castShadow = true; mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: .5 });
  scene.add(mesh); const shade = blob(scene, .9, .45, 0, 0, .5);
  const c = COSTUME[kind];
  return { mesh, shade,
    set(x, y, z, o = {}) {
      mesh.visible = shade.visible = true; mesh.position.set(x, y, z); shade.position.set(x, y + .012, z);
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CHH);
      drawStick(g, { ...c.base, x: CW / 2, y: FY, s: S, shadow: false, ...o });
      g.save(); g.translate(CW / 2, FY); g.scale(S, S); c.over(g); g.restore();
      tex.needsUpdate = true;
    } };
}
const raka = makeChar('raka'), sri = makeChar('sri', 1.5), darmo = makeChar('darmo', 1.62), dika = makeChar('dika', 1.1);
function makeOyen() {
  const cv = document.createElement('canvas'); cv.width = 384; cv.height = 320; const g = cv.getContext('2d');
  g.translate(192, 300); g.lineJoin = g.lineCap = 'round';
  g.beginPath(); g.moveTo(70, -60); g.quadraticCurveTo(160, -70, 130, -180); g.lineWidth = 46; g.strokeStyle = INK; g.stroke(); g.lineWidth = 30; g.strokeStyle = '#f29232'; g.stroke();
  ellipse(g, 15, -70, 88, 68); fillStroke(g, '#f29232', 9);
  for (const x of [-35, 30]) { ellipse(g, x, -10, 26, 17); fillStroke(g, '#fbe3c0', 9); }
  path2(g, [[-115, -190], [-108, -272], [-62, -228]]); path2(g, [[-5, -228], [42, -272], [46, -188]]);
  circle(g, -33, -165, 80); fillStroke(g, '#f29232', 9);
  for (const x of [-62, -4]) { ellipse(g, x, -175, 11, 15); g.fillStyle = INK; g.fill(); circle(g, x - 4, -181, 4); g.fillStyle = '#fff'; g.fill(); }
  ellipse(g, -33, -138, 30, 20); g.fillStyle = '#fbe3c0'; g.fill(); circle(g, -33, -148, 7); g.fillStyle = '#d9607a'; g.fill();
  for (const s of [-1, 1]) for (const d of [-6, 10]) line(g, -33 + s * 32, -140 + d * .4, -33 + s * 100, -142 + d, 4);
  for (const x of [-55, -33, -11]) line(g, x, -240, x, -218, 8, '#c4661a');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(.62, .52); geo.translate(0, .23, 0);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, alphaTest: .5, side: THREE.DoubleSide }));
  mesh.castShadow = true; mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: .5 });
  scene.add(mesh); const shade = blob(scene, .55, .3, 0, 0, .5);
  return { mesh, shade, set(x, y, z) { mesh.visible = shade.visible = true; mesh.position.set(x, y, z); shade.position.set(x, y + .012, z); } };
}
function path2(g, pts) { g.beginPath(); g.moveTo(...pts[0]); pts.slice(1).forEach(p => g.lineTo(...p)); g.closePath(); g.fillStyle = '#f29232'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); }
const oyen = makeOyen();
const chars = [raka, sri, darmo, dika, oyen];

// ---------- warga (figuran): rig yang sama dengan karakter utama ----------
const rambut = (warna, sanggul) => (g) => {
  g.beginPath(); g.arc(0, -.765, .196, Math.PI * 1.08, Math.PI * 1.92); g.quadraticCurveTo(0, -.89, -.19, -.812); g.closePath(); fillStroke(g, warna, .015);
  if (sanggul) { circle(g, 0, -.975, .065); fillStroke(g, warna, .015); }
};
Object.assign(COSTUME, {
  wargaUngu: { base: { cols: ['#7a4fb0', '#7a4fb0'], hat: 'none', belt: false }, over: rambut('#2b1d1a', true) },
  wargaOranye: { base: { cols: ['#d9603a', '#f2c14e'], hat: 'none', belt: true }, over: rambut('#231815') },
  wargaBiru: { base: { cols: ['#2f7fc0', '#2f7fc0'], hat: 'none', belt: true }, over: rambut('#4a3328') },
});
const warga = [['wargaUngu', 1.45, -1.0, 0, 1], ['wargaOranye', 1.55, .9, 6, -1], ['wargaBiru', 1.5, .1, 4, 1]]
  .map(([jenis, tinggi, dx, awal, arah]) => ({ c: makeChar(jenis, tinggi), dx, awal, arah }));
// mondar-mandir hanya di jalan belakang (z -24..-14), tidak pernah menabrak kamera
function jalanWarga(t) {
  for (const o of warga) {
    const p = (o.awal + t * .55) % 10, z = o.arah > 0 ? -24 + p : -14 - p, a = Math.sin(t * 6 + o.awal) * .3;
    o.c.set(roadX(z) + o.dx, Math.abs(Math.sin(t * 6 + o.awal)) * .025, z, { legs: { L: [.12 + a, -.05], R: [.12 - a, -.05] } });
  }
}
// ---------- cahaya di karakter: digambar ke kanvasnya, mengikuti arah matahari / lampu di kiri ----------
const bantu = document.createElement('canvas'), bg2 = bantu.getContext('2d');
function sinari(cv, n, tepi) {
  const g = cv.getContext('2d'), w = cv.width, h = cv.height; bantu.width = w; bantu.height = h;
  // garis cahaya tepi: siluet dikurangi siluet yang digeser menjauhi sumber cahaya
  bg2.drawImage(cv, 0, 0); bg2.globalCompositeOperation = 'source-in'; bg2.fillStyle = tepi || (n ? '#ffab4a' : '#ffd27a'); bg2.fillRect(0, 0, w, h);
  bg2.globalCompositeOperation = 'destination-out'; bg2.drawImage(cv, 8, 4);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop';
  const G = g.createLinearGradient(w * .25, 0, w * .75, h * .25);
  (n ? [[0, tepi ? 'rgba(150,200,255,.3)' : 'rgba(255,165,75,.38)'], [.45, 'rgba(90,100,170,.08)'], [1, 'rgba(25,32,85,.24)']] : [[0, 'rgba(255,205,120,.22)'], [.5, 'rgba(255,200,120,.02)'], [1, 'rgba(95,60,80,.2)']]).forEach(([o, c]) => G.addColorStop(o, c));
  g.fillStyle = G; g.fillRect(0, 0, w, h);
  const B = g.createLinearGradient(0, h * .7, 0, h); B.addColorStop(0, 'rgba(120,70,30,0)'); B.addColorStop(1, n ? 'rgba(40,20,40,.35)' : 'rgba(190,110,40,.35)'); g.fillStyle = B; g.fillRect(0, 0, w, h); // pantulan tanah
  g.filter = 'blur(2px)'; g.globalAlpha = .75; g.drawImage(bantu, 0, 0); g.restore();
}
const oyenCv = oyen.mesh.material.map.image, oyenAsli = document.createElement('canvas'); oyenAsli.width = oyenCv.width; oyenAsli.height = oyenCv.height; oyenAsli.getContext('2d').drawImage(oyenCv, 0, 0);
// ---------- pemakaian di episode: mulaiFrame(t) -> <nama>.set(...) -> atur cam -> akhirFrame() ----------
const semua = [raka, sri, darmo, dika, oyen, ...warga.map((o) => o.c)], kotor = new Set();
let malamKini = false;
function daftar(c) { c.mesh.material.toneMapped = false; const set = c.set; c.set = (...a) => { set(...a); kotor.add(c); }; }
semua.forEach(daftar);
function mulaiFrame(t, { malam = false } = {}) {
  malamKini = malam; kotor.clear();
  for (const c of semua) c.mesh.visible = c.shade.visible = false;
  cahaya(malam); hidup(t); jalanWarga(t);
}
function akhirFrame() {
  for (const c of kotor) {
    if (c === oyen) { const g = oyenCv.getContext('2d'); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, oyenCv.width, oyenCv.height); g.drawImage(oyenAsli, 0, 0); g.restore(); }
    sinari(c.mesh.material.map.image, malamKini, c.tepi); c.sesudah?.(); c.mesh.material.map.needsUpdate = true; c.mesh.material.color.set(malamKini ? 0xe6e8f7 : 0xffffff);
  }
  renderer.render(scene, cam);
}
