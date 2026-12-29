// ---------- benda: sandal, kapal kertas, pelepah, HP, obor, panci, senter ----------
// Semua dipakai di antara mulaiFrame dan akhirFrame.
const benda = (gambar, mata) => komedi({ tinggi: 1.5, bayang: 0, gambar, mata });
const kotak = (g, x, y, w, h, isi, tebal = .014) => { rrect(g, x, y, w, h, Math.min(w, h) * .25); fillStroke(g, isi, tebal); };

const sandal = benda((g) => { for (const [x, y] of [[-.1, -.03], [.09, -.05]]) { lonjong(g, x, y, .075, .032, '#3f8fd0', .013); bentuk(g, `M${x - .045} ${y - .012} L${x} ${y - .045} L${x + .045} ${y - .012}`, null, .016, '#d93a35'); } });
const lipat = (g) => { bentuk(g, 'M-.17 -.08 L.17 -.08 L.1 0 L-.1 0 Z', '#f4f1e6', .012); bentuk(g, 'M-.08 -.08 L0 -.2 L.08 -.08 Z', '#ffffff', .012); bentuk(g, 'M0 -.2 L0 -.08', null, .007, '#a9a594'); };
const kapal = benda(lipat), kapal2 = benda(lipat);
// tempat duduk di atas pohon pisang; titik set = tengah batang. Anak duduk: y anak = y pelepah - .2
const pelepah = benda((g) => {
  bentuk(g, 'M-.52 -.04 Q-.2 -.13 .2 -.1 Q.45 -.08 .52 -.01 Q.3 .08 -.05 .05 Q-.35 .06 -.52 -.04 Z', '#4f8f3a', .016);
  bentuk(g, 'M-.52 -.04 Q0 -.06 .52 -.01', null, .025, '#9fbe5a');
  for (let x = -.4; x < .45; x += .1) bentuk(g, `M${x} -.035 L${x + .06} -.09 M${x} -.03 L${x + .06} .035`, null, .006, '#2f6a28');
});

// pegangan: titik (0,0) = genggaman, benda menjulur ke atas
const hp = benda((g) => kotak(g, -.05, -.14, .1, .17, '#26232b'), (g) => { g.save(); g.shadowColor = '#9fd8ff'; g.shadowBlur = 25; kotak(g, -.035, -.125, .07, .125, '#bfe6ff', 0); g.restore(); });
const gambarObor = (g) => { bentuk(g, 'M0 .04 L0 -.34', null, .05, INK); bentuk(g, 'M0 .04 L0 -.34', null, .028, '#c9a55a'); kotak(g, -.04, -.39, .08, .07, '#6a4a2a'); };
const api2 = (g, t) => { for (const [r, warna, f] of [[.085, '#ff5a0a', 0], [.058, '#ffa51e', 2], [.032, '#ffe36a', 4]]) { const goyang = Math.sin(t * 13 + f) * .02; g.save(); g.shadowColor = '#ff7a12'; g.shadowBlur = 35; bentuk(g, `M${-r} -.43 Q${-r} ${-.43 - r} ${goyang} ${-.43 - r * 2.3} Q${r} ${-.43 - r} ${r} -.43 Q${r * .6} -.37 0 -.37 Q${-r * .6} -.37 ${-r} -.43 Z`, warna, 0); g.restore(); } };
const obor = benda(gambarObor, api2), obor2 = benda(gambarObor, (g, t) => api2(g, t + .7));
const panci = benda((g, t) => {
  bentuk(g, 'M-.12 -.11 L.12 -.11 L.1 .03 L-.1 .03 Z', '#b9bfc6', .014); kotak(g, -.135, -.135, .27, .035, '#d9dee4');
  const a = Math.abs(Math.sin(t * 11)) * .09;  // sendok memukul
  bentuk(g, `M.17 ${-.29 - a} L.05 ${-.15 - a}`, null, .028, '#8a8f96'); lonjong(g, .05, -.15 - a, .033, .025, '#d9dee4', .012);
});
const senter = benda((g) => { kotak(g, -.11, -.07, .15, .07, '#33363d'); kotak(g, .03, -.085, .06, .1, '#8a8f96'); }, (g) => nyala(g, .1, -.035, .022, '#fff6c8'));

const sinarBenda = [...Array(3)].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sorotLokasi, color: 0xffa040, transparent: true, opacity: .45, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false })); s.visible = false; scene.add(s); return s; });
const cahayaBenda = cahaya;
cahaya = (n) => { for (const s of sinarBenda) s.visible = false; cahayaBenda(n); };
function genggam(b, x, y, z, tinggi, sisi = 1, t = 0) {
  const hx = x + sisi * .17 * tinggi, hy = y + .33 * tinggi;
  b.set(hx, hy, z + .05, { t });
  const i = [obor, obor2, senter].indexOf(b); if (i < 0) return;
  const s = sinarBenda[i]; s.visible = true; s.material.color.set(b === senter ? 0xfff2c0 : 0xffa040);
  s.position.set(hx + (b === senter ? sisi * .5 : 0), hy + (b === senter ? 0 : .65), z + .02); s.scale.setScalar(1.4 + Math.sin(t * 17) * .08);
}

// ---------- mobil keluarga (desain orisinal, tanpa merek) ----------
// mobil.set(x, z, arah, { lampu }) dan suv.set(...) ; arah 0 = hidung mobil menghadap kamera. Hilang sendiri di frame berikutnya.
function buatMobil({ warna, suv = false }) {
  const g = new THREE.Group(), bahan = (color, o) => matte({ color, ...o });
  const taruh = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  // profil samping (z, y) ditebalkan selebar mobil; hidung di +z
  const profil = (titik, lebar, m) => {
    const s = new THREE.Shape(titik.map(([z, y]) => new THREE.Vector2(-z, y)));
    const geo = new THREE.ExtrudeGeometry(s, { depth: lebar, bevelThickness: .04, bevelSize: .04, bevelSegments: 3 });
    geo.translate(0, 0, -lebar / 2); geo.rotateY(Math.PI / 2); return taruh(geo, m, 0, 0, 0);
  };
  const cat = bahan(warna), kaca = bahan(0x1d2a38), hitam = bahan(0x17171a), velg = bahan(0xc9ced4);
  profil([[1.15, .26], [1.18, .52], [.72, .68], [-1.12, .7], [-1.15, .26]], 1.06, cat);  // badan bawah
  const t = suv ? .16 : 0;  // tambahan tinggi kabin
  profil([[.68, .66], [suv ? .34 : .28, 1.14 + t], [suv ? -1.08 : -.98, 1.16 + t], [-1.1, .68]], .96, cat);  // kabin
  profil([[.6, .72], [.3, 1.07 + t], [-.02, 1.07 + t], [-.02, .74]], 1.06, kaca);                            // jendela samping depan
  profil([[-.1, .74], [-.1, 1.07 + t], [suv ? -1 : -.9, 1.07 + t], [suv ? -1.02 : -.98, .75]], 1.06, kaca);  // jendela samping belakang
  for (const x of [-.6, .6]) {
    taruh(new THREE.BoxGeometry(.14, .11, .09), cat, x, .8, .52);   // spion
    for (const z of [.12, -.42]) taruh(new THREE.BoxGeometry(.02, .035, .14), velg, x * .95, .62, z);  // gagang pintu
  }
  if (suv) {
    for (const x of [-.36, .36]) taruh(new THREE.BoxGeometry(.05, .05, 1.2), hitam, x, 1.38, -.35);     // rak atap
    for (const z of [.74, -.74]) for (const x of [-.555, .555]) taruh(new THREE.TorusGeometry(.29, .045, 8, 20, Math.PI).rotateY(Math.PI / 2), hitam, x, .26, z);  // spatbor
  }
  const depan = taruh(new THREE.PlaneGeometry(.84, suv ? .66 : .56), kaca, 0, suv ? .99 : .91, suv ? .555 : .525); depan.rotation.x = suv ? -.54 : -.69;
  for (const z of [.74, -.74]) for (const x of [-.55, .55]) {
    taruh(new THREE.CylinderGeometry(.25, .25, .2, 24).rotateZ(Math.PI / 2), hitam, x, .25, z);
    taruh(new THREE.CylinderGeometry(.155, .155, .21, 24).rotateZ(Math.PI / 2), velg, x, .25, z);
    for (let i = 0; i < 6; i++) taruh(new THREE.BoxGeometry(.012, .13, .035).translate(0, .075, 0).rotateX(i * Math.PI / 3), hitam, x + Math.sign(x) * .108, .25, z);  // jari-jari velg
  }
  taruh(new THREE.BoxGeometry(.5, .12, .04), hitam, 0, .46, 1.22);  // gril
  taruh(new THREE.BoxGeometry(1.12, .14, .08), hitam, 0, .3, 1.2); taruh(new THREE.BoxGeometry(1.12, .14, .08), hitam, 0, .3, -1.18);  // bemper
  const nyalaDepan = new THREE.MeshBasicMaterial({ color: 0xfff4c4 }), matiDepan = bahan(0xdfe6ee);
  const lampuDepan = [-.38, .38].map((x) => taruh(new THREE.BoxGeometry(.22, .09, .04), matiDepan, x, .53, 1.21));
  for (const x of [-.42, .42]) taruh(new THREE.BoxGeometry(.14, .2, .04), bahan(0xc4221c), x, .57, -1.19);
  const plat = paint(256, 80, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 256, 80); c.fillStyle = '#fff'; c.font = 'bold 44px sans-serif'; c.textAlign = 'center'; c.fillText('NN 1234 NG', 128, 56); });
  taruh(new THREE.PlaneGeometry(.34, .1), new THREE.MeshBasicMaterial({ map: plat }), 0, .3, 1.29);
  const sorot = new THREE.SpotLight(0xfff0c0, 0, 9, .55, .5); sorot.position.set(0, .55, 1.25); sorot.target.position.set(0, 0, 4.5); g.add(sorot, sorot.target);
  g.visible = false; scene.add(g);
  return { g, set(x, z, arah = 0, { lampu = false } = {}) {
    g.visible = true; g.position.set(x, 0, z); g.rotation.y = arah;
    for (const l of lampuDepan) l.material = lampu ? nyalaDepan : matiDepan;
    sorot.intensity = lampu ? 6 : 0;
  } };
}
const mobil = buatMobil({ warna: 0x8b9097 }), suv = buatMobil({ warna: 0xe9ebee, suv: true });
const cahayaMobil = cahaya;
cahaya = (n) => { mobil.g.visible = suv.g.visible = false; cahayaMobil(n); };
