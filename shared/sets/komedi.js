// ---------- komedi: pantat membesar, hanyut, burung digidaw ----------
// Semua dipakai di antara mulaiFrame dan akhirFrame.
const komedi = (o) => { const h = makeHantu(o); h.tepi = null; return h; };  // tanpa cahaya tepi dingin

const balon = komedi({ tinggi: 1.6, bayang: 0, gambar(g) {
  for (const s of [-1, 1]) {
    g.save(); ellipse(g, s * .16, -.27, .27, .26); g.clip(); checker(g, -.5, -.55, 1, .58); g.restore();
    ellipse(g, s * .16, -.27, .27, .26); fillStroke(g, null, .022);
    lonjong(g, s * .24, -.37, .06, .04, 'rgba(255,255,255,.3)');
  }
  bentuk(g, 'M0 -.45 Q-.035 -.25 0 -.05', null, .02);
} });
// k 0..1 = seberapa besar. Taruh di x,z yang sama dengan karakternya.
function pantatBesar(x, z, k, t = 0) {
  if (k <= 0) return;
  const s = (.3 + .9 * Math.min(1, k)) * (1 + Math.sin(t * 14) * .025);
  balon.set(x, 0, z - .03, { t }); balon.mesh.scale.setScalar(s); balon.shade.scale.setScalar(s);
}

const ombak = komedi({ tinggi: 1.6, bayang: 0, gambar(g, t) {
  for (const [y, warna, fase] of [[-.42, '#5fb4dc', 0], [-.3, '#3f93c4', 2], [-.17, '#2f79ab', 4]]) {
    let d = `M-.3 .03 Q-.54 .02 -.52 ${y * .35} Q-.49 ${y} -.39 ${y}`;
    for (let i = 2; i <= 7; i++) { const x = -.52 + i * .13; d += ` Q${x - .065} ${y - .07 * Math.sin(t * 6 + i + fase)} ${x} ${y}`; }
    bentuk(g, d + ` Q.5 ${y} .52 ${y * .35} Q.54 .02 .3 .03 Z`, warna, .016);
  }
  for (let i = 0; i < 7; i++) lonjong(g, -.45 + ((i * .17 + t * .35) % .9), -.43 + (i % 3) * .11, .025, .014, '#eaf7ff');
} });
// Air membawa karakter. Kembalikan {x, y} untuk dipakai di set karakter:
//   const a = hanyut(x, z, t); sri.set(a.x, a.y, z, { ... });
function hanyut(x, z, t) {
  const gx = x + Math.sin(t * 1.3) * .08, y = .02 + Math.sin(t * 4) * .07;
  ombak.set(gx, 0, z + .06, { t });
  return { x: gx, y };
}

// burung hantu basah bertatapan sayu
const acakTetap = (i) => { const v = Math.sin(i * 78.233) * 43758.5453; return v - Math.floor(v); };
const burung = (kumis) => komedi({ tinggi: 1.4, gerak: (t) => [Math.sin(t * 34) * (t % 2 < .3 ? .025 : 0), 0], gambar(g) {  // sesekali menggigil
  const bintik = (path, n, x0, y0, w, h, warna) => { g.save(); g.clip(new Path2D(path)); for (let i = 0; i < n; i++) lonjong(g, x0 + acakTetap(i) * w, y0 + acakTetap(i + 99) * h, .008 + acakTetap(i + 7) * .008, .018, warna); g.restore(); };
  // kaki pucat bercakar
  for (const s of [-1, 1]) {
    bentuk(g, `M${s * .1} -.2 L${s * .12} -.04`, null, .085, INK); bentuk(g, `M${s * .1} -.2 L${s * .12} -.04`, null, .062, '#e8ded0');
    for (const dx of [-.07, 0, .07]) { const d = `M${s * .12} -.045 Q${s * .12 + dx} -.04 ${s * .12 + dx * 1.3} -.028`; bentuk(g, d, null, .038, INK); bentuk(g, d, null, .022, '#e8ded0'); bentuk(g, `M${s * .12 + dx * 1.3} -.028 l${dx * .25} .014`, null, .012, '#5a5048'); }
  }
  // badan kurus, bulu dada basah
  const badan = 'M-.17 -.68 C-.25 -.48 -.21 -.26 -.14 -.15 L-.09 -.19 L-.05 -.11 L0 -.18 L.05 -.11 L.09 -.19 L.14 -.15 C.21 -.26 .25 -.48 .17 -.68 Z';
  bentuk(g, badan, '#b9aea0');
  bintik(badan, 90, -.22, -.6, .44, .5, '#3f342c');
  bentuk(g, 'M-.07 -.53 L.07 -.53 L.01 -.39 Z', 'rgba(226,198,192,.75)', 0);
  // sayap terkulai
  for (const s of [-1, 1]) {
    const d = `M${s * .15} -.68 C${s * .34} -.62 ${s * .36} -.38 ${s * .29} -.14 L${s * .25} -.22 L${s * .21} -.13 C${s * .2} -.32 ${s * .15} -.48 ${s * .15} -.68 Z`;
    bentuk(g, d, '#6b5d52'); bintik(d, 34, s > 0 ? .15 : -.35, -.62, .2, .46, '#d8cfc2'); bentuk(g, d, null);
  }
  // kepala lepek
  const kepala = 'M0 -1.06 C.17 -1.07 .28 -.93 .26 -.79 L.3 -.74 L.23 -.72 L.24 -.65 L.15 -.66 L.11 -.59 L.05 -.64 L0 -.57 L-.05 -.64 L-.11 -.59 L-.15 -.66 L-.24 -.65 L-.23 -.72 L-.3 -.74 L-.26 -.79 C-.28 -.93 -.17 -1.07 0 -1.06 Z';
  bentuk(g, kepala, '#cfc4b5');
  lonjong(g, 0, -.98, .14, .065, '#ebe5da');
  for (let i = 0; i < 16; i++) { const x = -.17 + i * .023; bentuk(g, `M${x} ${-1 + Math.abs(x) * .35} l${x * .2} .05`, null, .006, '#8a7d70'); }
  // mata besar sayu
  for (const s of [-1, 1]) {
    lonjong(g, s * .125, -.82, .102, .092, '#c79f97');
    lonjong(g, s * .125, -.815, .078, .07, '#120c0c', .012);
    lonjong(g, s * .125 - .025, -.84, .018, .016, '#fff'); lonjong(g, s * .125 + .025, -.79, .008, .007, '#9fb0c4');
    bentuk(g, `M${s * .032} -.885 Q${s * .12} -.93 ${s * .225} -.82`, null, .034, '#a89b8c');
  }
  // paruh panjang menggantung
  bentuk(g, 'M-.04 -.79 Q0 -.815 .04 -.79 L.058 -.7 Q.055 -.64 .012 -.575 Q-.012 -.64 -.055 -.7 Z', '#e6d6b4', .012);
  for (const s of [-1, 1]) lonjong(g, s * .022, -.715, .008, .012, '#6a4a3a');
  if (kumis) for (const s of [-1, 1]) bentuk(g, `M0 -.685 Q${s * .11} -.73 ${s * .22} -.62 Q${s * .1} -.655 0 -.66 Z`, '#231815', .008);
} });
const burungDigidaw = burung(false), burungKumis = burung(true);
