// ---------- lokasi tambahan: 'posronda' | 'kebunpisang' | 'kuburan' ----------
// Pakai di antara mulaiFrame dan akhirFrame: lokasi('kuburan'). Titik tengah (0,0,0), kamera dari +z.
const DESA = scene.children.filter((o) => !o.isLight);
const sorotLokasi = paint(128, 128, (g) => glow(g, 64, 64, 64, '#ffffff', 1));

// semua yang dibuat di dalam fn dipindah ke satu grup tersembunyi
function bangun(fn) {
  const awal = scene.children.length, kabut = [];
  flat(200, 200, relief(rumputTex, 2), 0, 0, -.02);
  fn((x, z, s = 3) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex, color: 0x9fb4e0, transparent: true, opacity: .22, depthWrite: false })); sp.position.set(x, .45, z); sp.scale.set(s * 1.8, s * .5, 1); scene.add(sp); kabut.push([sp, x]); });
  const g = new THREE.Group(); scene.add(g); for (const o of scene.children.slice(awal, -1)) g.add(o);
  g.visible = false; return { g, kabut };
}
const tanah = (w, d, x, z) => { const t = speck('#8a6a4a', [w / 3, d / 3], .16); detailTanah(t); return flat(w, d, relief(t, 2), x, z, .006); };
const rumputan = (n, jauhX) => scatter(tuft, white(), n, (d) => { d.position.set(side() * rr(jauhX, 11), 0, rr(-16, 6)); d.rotation.set(rr(-.4, .4), rr(0, 6), rr(-.4, .4)); d.scale.setScalar(rr(.7, 1.8)); }, GREENS);
const belakang = (n, z0, z1) => pohon([...Array(n)].map((_, i) => [-16 + i * 32 / n + rr(-.8, .8), rr(z0, z1), rr(1, 1.7)]));
function lampu(x, y, z, kuat, warna = 0xffb457) {
  const l = new THREE.PointLight(warna, kuat, 10, 1.3); l.position.set(x, y, z + .3); scene.add(l);
  add(scene, new THREE.SphereGeometry(.09, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffe2a0 }), x, y, z);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: sorotLokasi, color: warna, transparent: true, opacity: .7, blending: THREE.AdditiveBlending, depthWrite: false })); sp.position.set(x, y, z + .1); sp.scale.setScalar(1.3); scene.add(sp);
}

const LOKASI = {
  posronda: bangun((kabut) => {
    tanah(9, 9, 0, 0); rumputan(1800, 4.2); belakang(14, -13, -9);
    const kayu = matte({ map: woodTex('#8a5a2c') }), px = 0, pz = -2.4;
    box(scene, 2.9, .16, 1.7, kayu, px, .62, pz);
    for (const x of [-1.35, 1.35]) for (const z of [-.75, .75]) cyl(scene, .07, .08, 2.45, bambu, px + x, 1.22, pz + z);
    for (const y of [.95, 1.2]) box(scene, 2.7, .09, .07, bambu, px, y, pz - .75);
    for (let i = 0; i < 13; i++) cyl(scene, .05, .05, 1, bambu, px - 1.26 + i * .21, 1.15, pz - .8);
    for (const s of [-1, 1]) box(scene, 3.4, .09, 1.3, relief(genteng('#8a3b2a'), 8), px, 2.62, pz + s * .52, { r: [s * .42, 0, 0] });
    box(scene, 1.5, .34, .05, matte({ map: paint(512, 112, (g) => { g.fillStyle = '#f6e7b4'; g.fillRect(0, 0, 512, 112); label(g, 'POS RONDA', 256, 60, 70, '#3a2416'); }) }), px, 2.2, pz + 1.0);
    cyl(scene, .13, .13, .75, kayu, px + 1.65, 1.45, pz + .8); box(scene, .05, .42, .05, matte({ color: 0x140c06 }), px + 1.65, 1.45, pz + .93);  // kentongan
    lampu(px - .5, 1.95, pz + .1, 9);
    pisang(-3.8, -3, 1.2); pisang(4, -4, 1.3); pagar(-3.2, 2, -8, () => 0); pagar(3.2, 2, -8, () => 0);
    kabut(-3, -6); kabut(3.5, -7, 3.5);
  }),
  kebunpisang: bangun((kabut) => {
    tanah(2, 30, 0, -6); rumputan(3200, 1.1); belakang(16, -18, -13);
    for (let i = 0; i < 34; i++) { const z = 1 - Math.floor(i / 2) * .8 - rr(0, .5); pisang((i % 2 ? 1 : -1) * rr(1.7, 5.5), z, rr(.9, 1.5)); }
    scatter(leafGeo, rimbun(), 140, (d) => { d.position.set(side() * rr(1.4, 7), .1, rr(-12, 3)); d.scale.set(rr(.2, .45), rr(.15, .3), rr(.2, .45)); }, ['#2f5f2c', '#3f7d38', '#6b5a2a']);
    for (const [x, z] of [[-1, -3], [1.2, -6], [0, -10]]) kabut(x, z);
  }),
  kuburan: bangun((kabut) => {
    tanah(10, 14, 0, -3); rumputan(1600, 4); belakang(15, -16, -11);
    const nisan = matte({ map: speck('#9a968c', [1, 1], .4) }), gundukan = relief(tanahTex, 3);
    for (const x of [-3.3, -1.7, 1.7, 3.3]) for (const z of [1, -1.4, -3.8, -6.2]) {
      const gx = x + rr(-.2, .2), gz = z + rr(-.25, .25), m = add(scene, new THREE.SphereGeometry(1, 24, 14), gundukan, gx, 0, gz); m.scale.set(.42, .17, .82);
      for (const dz of [-.82, .82]) { const t = rr(-.14, .14); box(scene, .3, .46, .09, nisan, gx, .23, gz + dz, { r: [rr(-.08, .08), 0, t] }); cyl(scene, .15, .15, .09, nisan, gx - Math.sin(t) * .23, .46, gz + dz, { r: [Math.PI / 2, 0, 0] }); }
    }
    // pohon kamboja
    const batang = matte({ color: 0x6a5c50 });
    for (const [x, z, s] of [[-2.5, -4.6, 1], [2.7, -6.4, 1.2], [-1.3, -9, .9]]) {
      cyl(scene, .13 * s, .22 * s, 1.3 * s, batang, x, .65 * s, z);
      for (const [dx, dy, a] of [[-.45, 1.65, .75], [.45, 1.75, -.7], [0, 2.05, .1]]) {
        cyl(scene, .06 * s, .1 * s, 1 * s, batang, x + dx * .6 * s, dy * .93 * s, z, { r: [0, 0, a] });
        scatter(leafGeo, rimbun(), 9, (d) => { d.position.set(x + (dx * 1.15 + rr(-.3, .3)) * s, (dy + .35 + rr(-.15, .2)) * s, z + rr(-.3, .3)); d.scale.setScalar(rr(.35, .6) * s); }, ['#35603a', '#44703f']);
        scatter(new THREE.SphereGeometry(.07, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), 16, (d) => { d.position.set(x + (dx * 1.15 + rr(-.4, .4)) * s, (dy + .4 + rr(-.2, .25)) * s, z + rr(0, .45)); }, ['#fdf6e0', '#f8e9a8']);
      }
    }
    for (const s of [-1, 1]) { box(scene, 3.6, .8, .28, batu, s * 3.8, .4, -8); for (const x of [2, 5.6]) box(scene, .36, 1.5, .36, batu, s * x, .75, -8); }
    cyl(scene, .05, .07, 2.1, bambu, -2, 1.05, -7.8); lampu(-2, 2.15, -7.8, 5, 0xbfd4ff);
    for (const [x, z] of [[-2.5, 0], [2.2, -2.5], [-1, -5], [3, -7]]) kabut(x, z);
  }),
};

let lokasiKini = null;
const pasang = (nama) => { lokasiKini = nama; DESA.forEach((o) => o.visible = !nama); for (const k in LOKASI) LOKASI[k].g.visible = k === nama; };
const cahayaDesa = cahaya, hidupDesa = hidup;
let waktuKini = 0;
cahaya = (n) => { pasang(null); cahayaDesa(n); };  // tiap frame kembali ke desa dulu
hidup = (t) => { waktuKini = t; hidupDesa(t); };
function lokasi(nama) {
  if (!LOKASI[nama]) throw new Error('lokasi tidak ada: ' + nama);
  pasang(nama);
  porch.forEach((l) => l.intensity = 0); for (const [l] of lamps) l.intensity = 0;
  for (const o of warga) o.c.mesh.visible = o.c.shade.visible = false;
  LOKASI[nama].kabut.forEach(([s, x], i) => s.position.x = x + Math.sin(waktuKini * .35 + i * 2) * .6);
}
