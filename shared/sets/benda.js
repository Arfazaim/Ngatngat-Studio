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
