// ---------- hantu (desain sendiri, tanpa darah/gore) ----------
// Koordinat sama dengan karakter: kaki di (0,0), kepala sekitar y = -.77. set(x, y, z, { t }) ; t menggerakkannya.
const bentuk = (g, d, isi, tebal = .017, garisWarna) => { const p = new Path2D(d); if (isi) { g.fillStyle = isi; g.fill(p); } if (tebal) { g.lineWidth = tebal; g.strokeStyle = garisWarna || INK; g.lineJoin = g.lineCap = 'round'; g.stroke(p); } };
const lonjong = (g, x, y, rx, ry, isi, tebal = 0) => { ellipse(g, x, y, rx, ry); fillStroke(g, isi, tebal); };
const nyala = (g, x, y, r, warna) => { g.save(); g.shadowColor = warna; g.shadowBlur = 30; lonjong(g, x, y, r, r, warna); g.restore(); };

// sentakan patah-patah: diam miring, lalu tiba-tiba pindah (deterministik dari t)
const sentak = (t, amp) => amp * Math.sin(Math.floor(t * 2.2) * 12.9898) + (t % 1.7 < .12 ? amp * .8 * Math.sin(t * 90) : 0);
const miring = (g, x, y, sudut, fn) => { g.save(); g.translate(x, y); g.rotate(sudut); g.translate(-x, -y); fn(); g.restore(); };

function makeHantu({ tinggi, gambar, mata, gerak, bayang = .5 }) {
  const cv = document.createElement('canvas'); cv.width = CW; cv.height = CHH; const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const u = tinggi / S, geo = new THREE.PlaneGeometry(CW * u, CHH * u); geo.translate(0, (FY - CHH / 2) * u, 0);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, alphaTest: .5, side: THREE.DoubleSide }));
  mesh.castShadow = true; mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: .5 });
  scene.add(mesh); const shade = blob(scene, .9, .45, 0, 0, bayang);
  let waktu = 0;
  const pakai = (fn) => { g.save(); g.setTransform(S, 0, 0, S, CW / 2, FY); fn(g, waktu); g.restore(); };
  const h = { mesh, shade, kepala: tinggi * .75, tepi: '#a9d8ff',  // cahaya tepi dingin, beda dari manusia
    set(x, y, z, { t = 0 } = {}) {
      waktu = t; const [dx, dy] = gerak ? gerak(t) : [0, 0];
      mesh.visible = shade.visible = true; mesh.position.set(x + dx, y + dy, z); shade.position.set(x + dx, y + .012, z);
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CHH); pakai(gambar); tex.needsUpdate = true;
    },
    sesudah() { if (mata) pakai(mata); },  // mata menyala digambar setelah pencahayaan
  };
  daftar(h); semua.push(h); mesh.visible = shade.visible = false;
  return h;
}

function mukaPocong(g) {
  bentuk(g, 'M0 -.93 C.14 -.93 .15 -.76 .1 -.66 Q0 -.57 -.1 -.66 C-.15 -.76 -.14 -.93 0 -.93 Z', '#8f9a8a', .022);
  for (const x of [-.052, .052]) { lonjong(g, x, -.805, .047, .052, '#3f473f'); lonjong(g, x, -.8, .036, .044, '#050406'); }
  lonjong(g, 0, -.675, .034, .058, '#050406');
  for (const d of ['M.02 -.92 L.045 -.87 L.03 -.845', 'M-.1 -.74 L-.065 -.72 L-.07 -.68', 'M-.052 -.755 L-.06 -.7', 'M.052 -.755 L.066 -.69']) bentuk(g, d, null, .007, '#39402f');
}
const pocong = makeHantu({ tinggi: 1.7,
  gerak: (t) => [0, Math.abs(Math.sin(t * 3.2)) * .22],  // melompat
  gambar(g, waktuKini) {
    // kuncir kain di atas kepala
    bentuk(g, 'M-.05 -.95 Q-.14 -1.1 -.07 -1.14 Q-.02 -1.07 0 -1.02 Q.03 -1.1 .1 -1.12 Q.12 -1.05 .045 -.95 Z', '#e9e6da');
    const badan = 'M0 -.98 C.2 -.98 .22 -.72 .13 -.61 C.24 -.55 .2 -.3 .13 -.14 L.075 -.06 Q.13 -.01 .1 .02 L-.1 .02 Q-.13 -.01 -.075 -.06 L-.13 -.14 C-.2 -.3 -.24 -.55 -.13 -.61 C-.22 -.72 -.2 -.98 0 -.98 Z';
    bentuk(g, badan, '#e9e6da');
    g.save(); g.clip(new Path2D(badan)); g.fillStyle = 'rgba(70,75,95,.2)'; g.fillRect(.03, -1, .3, 1.1);
    for (const d of ['M-.2 -.52 Q0 -.45 .2 -.54', 'M-.18 -.42 Q0 -.34 .18 -.4', 'M-.14 -.24 Q0 -.2 .15 -.29', 'M-.1 -.58 L.06 -.44', 'M.12 -.34 L-.02 -.14']) bentuk(g, d, null, .008, '#9a978c');
    g.restore();
    for (const y of [-.955, -.605, -.075]) bentuk(g, `M-.075 ${y} Q0 ${y + .025} .075 ${y}`, null, .022, '#b9b5a6');
    for (const [x, y, rx, ry] of [[-.09, -.5, .05, .08], [.08, -.3, .07, .05], [-.03, -.13, .08, .06]]) lonjong(g, x, y, rx, ry, 'rgba(84,66,40,.4)');
    miring(g, 0, -.65, .16 + sentak(waktuKini, .14), () => {
      mukaPocong(g);
    });
  },
  mata(g, t) { miring(g, 0, -.65, .16 + sentak(t, .14), () => { for (const x of [-.052, .052]) nyala(g, x, -.8, .007, '#e8f6ff'); }); },
});

const kuntilanak = makeHantu({ tinggi: 1.75, bayang: .25,
  gerak: (t) => [Math.sin(t * .9) * .08, .18 + Math.sin(t * 1.7) * .05],  // melayang
  gambar(g, t) {
    const a = Math.sin(t * 2) * .025;
    bentuk(g, `M-.16 -.93 C-.36 -.82 -.25 -.5 ${-.34 + a} -.2 L-.2 -.3 L-.17 -.18 L-.08 -.36 L.1 -.34 L.19 -.16 L.22 -.3 L${.33 + a} -.2 C.25 -.5 .36 -.82 .16 -.93 Q0 -1.04 -.16 -.93 Z`, '#14101a');
    bentuk(g, `M-.1 -.62 C-.12 -.42 -.22 -.2 ${-.25 + a} 0 L-.17 -.05 L-.12 .04 L-.05 -.04 L.02 .06 L.08 -.03 L.15 .03 L.19 -.05 L${.26 + a} -.01 C.2 -.22 .12 -.42 .1 -.62 Z`, '#e6e9ee');
    for (const d of ['M-.04 -.5 Q-.09 -.25 -.1 -.06', 'M.04 -.46 Q.08 -.25 .11 -.05', 'M0 -.34 L.01 -.02']) bentuk(g, d, null, .009, '#a9b0c0');
    for (const s of [-1, 1]) {
      const d = `M${s * .09} -.6 Q${s * .24} -.46 ${s * .23} -.2`;
      bentuk(g, d, null, .042, INK); bentuk(g, d, null, .022, '#c3c9cf');
      for (const k of [-.05, -.018, .018, .05]) bentuk(g, `M${s * .23} -.2 Q${s * .23 + k} -.14 ${s * .23 + k * 1.3} -.05`, null, .009, '#1c171f');
    }
    miring(g, 0, -.63, sentak(t, .3), () => {
      lonjong(g, 0, -.77, .14, .17, '#c9d1d4', .012);
      lonjong(g, .05, -.79, .045, .036, '#09060c');
      bentuk(g, 'M-.11 -.725 Q0 -.66 .12 -.74 Q.07 -.6 0 -.615 Q-.07 -.6 -.11 -.725 Z', '#14050a', .008);
      for (const x of [-.06, -.025, .01, .045]) bentuk(g, `M${x} -.693 L${x + .012} -.66 L${x + .026} -.695 Z`, '#e8e4d2', .003);
      bentuk(g, 'M-.17 -.7 C-.22 -1.02 .22 -1.02 .18 -.68 L.15 -.45 L.12 -.62 L.12 -.83 L.09 -.77 L.05 -.9 L0 -.74 L-.005 -.52 L-.035 -.66 L-.055 -.44 L-.085 -.64 L-.12 -.4 L-.17 -.5 Z', '#100c16', .01);
      for (const d of ['M-.02 -.9 Q-.06 -.7 -.03 -.56', 'M.03 -.9 Q.025 -.8 .035 -.72']) bentuk(g, d, null, .007, '#100c16');
    });
  },
  mata(g, t) { miring(g, 0, -.63, sentak(t, .3), () => { nyala(g, .05, -.79, .012, '#ff2d2d'); lonjong(g, .05, -.79, .003, .009, '#1a0000'); }); },
});

const tuyul = makeHantu({ tinggi: 1.0,
  gerak: (t) => [Math.sin(t * 2.4) * .35, Math.abs(Math.sin(t * 9)) * .04],  // mondar-mandir cepat
  gambar(g, t) {
    const a = Math.sin(t * 9) * .05;
    for (const s of [-1, 1]) { bentuk(g, `M${s * .06} -.2 L${s * .09 + s * a} -.02`, null, .06, INK); bentuk(g, `M${s * .06} -.2 L${s * .09 + s * a} -.02`, null, .036, '#a9b79a'); lonjong(g, s * .11 + s * a, 0, .06, .03, '#a9b79a', .012); }
    for (const s of [-1, 1]) { const d = `M${s * .1} -.42 Q${s * .22} -.36 ${s * .25} ${-.24 + s * a}`; bentuk(g, d, null, .055, INK); bentuk(g, d, null, .032, '#a9b79a'); }
    bentuk(g, 'M-.12 -.46 Q0 -.52 .12 -.46 Q.17 -.3 .12 -.2 L-.12 -.2 Q-.17 -.3 -.12 -.46 Z', '#a9b79a', .015);
    bentuk(g, 'M-.135 -.28 L.135 -.28 L.12 -.15 L.03 -.15 L0 -.21 L-.03 -.15 L-.12 -.15 Z', '#2b2630', .015);
    for (const s of [-1, 1]) bentuk(g, `M${s * .2} -.74 L${s * .34} -.82 Q${s * .32} -.66 ${s * .21} -.63 Z`, '#a9b79a', .015);
    lonjong(g, 0, -.7, .24, .23, '#b7c4a6', .017);
    lonjong(g, -.09, -.86, .05, .025, 'rgba(255,255,255,.45)');
    for (const s of [-1, 1]) { lonjong(g, s * .085, -.72, .075, .085, '#2a3324'); lonjong(g, s * .085, -.72, .062, .072, '#07050a'); }
    bentuk(g, 'M-.17 -.64 Q0 -.57 .17 -.64 Q.09 -.47 0 -.48 Q-.09 -.47 -.17 -.64 Z', '#17060a', .01);
    for (let x = -.12; x < .11; x += .04) bentuk(g, `M${x} -.605 L${x + .02} -.555 L${x + .04} -.605 Z`, '#e8e4d2', .003);
  },
  mata(g) { for (const s of [-1, 1]) nyala(g, s * .085, -.72, .012, '#ff3b2f'); },
});

const genderuwo = makeHantu({ tinggi: 2.15, bayang: .65,
  gerak: (t) => [0, Math.sin(t * 1.4) * .02],  // napas berat
  gambar(g, t) {
    const n = 1 + Math.sin(t * 1.4) * .015;
    // tepi berbulu: titik bergerigi di sekeliling elips
    const bulu = (cx, cy, rx, ry, isi, m = 44) => { g.beginPath(); for (let i = 0; i <= m; i++) { const a = i / m * TAU, k = i % 2 ? 1.13 : .97; g.lineTo(cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k); } g.closePath(); fillStroke(g, isi, .014); };
    for (const s of [-1, 1]) { bulu(s * .13, -.13, .085, .16, '#2c2019', 28); lonjong(g, s * .15, 0, .1, .035, '#1d1511', .012); }
    for (const s of [-1, 1]) { bulu(s * .31, -.42, .09, .25, '#2c2019', 34); for (const k of [-.06, -.02, .02, .06]) bentuk(g, `M${s * .33 + k - .012} -.21 Q${s * .35 + k} -.14 ${s * .34 + k * 1.5} -.05 L${s * .33 + k + .012} -.21 Z`, '#d8cbb0', .006); }
    bulu(0, -.44, .26 * n, .27, '#3a2a20', 60);
    for (const s of [-1, 1]) bentuk(g, `M${s * .09} -.89 Q${s * .2} -.95 ${s * .19} -1.1 Q${s * .11} -.99 ${s * .04} -.92 Z`, '#8d8272', .012);
    bulu(0, -.74, .2, .18, '#453225');
    lonjong(g, 0, -.72, .13, .115, '#6a4636', .012);
    for (const s of [-1, 1]) { bentuk(g, `M${s * .13} -.82 L${s * .02} -.765`, null, .035, '#1d1511'); lonjong(g, s * .06, -.755, .03, .022, '#140c0a'); }
    lonjong(g, 0, -.72, .03, .018, '#2a1a14');
    bentuk(g, 'M-.13 -.69 Q0 -.665 .13 -.69 Q.08 -.585 0 -.59 Q-.08 -.585 -.13 -.69 Z', '#1a0507', .012);
    for (let x = -.09; x < .08; x += .036) bentuk(g, `M${x} -.677 L${x + .018} -.645 L${x + .036} -.677 Z`, '#efe6cf', .003);
    for (const s of [-1, 1]) bentuk(g, `M${s * .095} -.6 L${s * .075} -.665 L${s * .05} -.597 Z`, '#efe6cf', .006);
  },
  mata(g) { for (const s of [-1, 1]) { bentuk(g, `M${s * .1} -.785 L${s * .025} -.748 Q${s * .07} -.73 ${s * .1} -.785 Z`, '#ff3b2f', 0); nyala(g, s * .062, -.755, .008, '#ffd0a0'); } },
});

// ---------- gelombang 2 ----------
// dari belakang, kepala menoleh patah-patah; punggung tertutup rambut (tanpa lubang/gore)
const sundelbolong = makeHantu({ tinggi: 1.75, bayang: .3,
  gerak: (t) => [Math.sin(t * .7) * .05, .1 + Math.sin(t * 1.3) * .03],
  gambar(g, t) {
    for (const s of [-1, 1]) { const d = `M${s * .1} -.6 Q${s * .2} -.44 ${s * .2} -.2`; bentuk(g, d, null, .042, INK); bentuk(g, d, null, .022, '#d5cfc6'); }
    bentuk(g, 'M-.11 -.63 C-.12 -.42 -.2 -.2 -.27 0 L-.16 .04 L-.06 -.02 L.05 .05 L.15 -.01 L.27 .01 C.2 -.2 .12 -.42 .11 -.63 Z', '#d9d3c3');
    for (const d of ['M-.08 -.3 L-.13 -.03', 'M.07 -.28 L.12 -.04']) bentuk(g, d, null, .009, '#9d9786');
    miring(g, 0, -.63, sentak(t, .16), () => {
      lonjong(g, 0, -.77, .15, .17, '#cfd3d0', .012);
      lonjong(g, -.1, -.77, .028, .022, '#09060c');  // satu mata dari balik bahu
      bentuk(g, 'M-.14 -.7 Q-.09 -.66 -.04 -.69 Q-.09 -.69 -.14 -.7 Z', '#14050a', .006);
    });
    bentuk(g, 'M-.08 -.94 C.06 -1.02 .2 -.9 .18 -.72 C.2 -.55 .17 -.4 .2 -.24 L.12 -.3 L.09 -.17 L.03 -.3 L-.03 -.16 L-.07 -.33 L-.13 -.24 C-.1 -.45 -.02 -.6 -.05 -.72 C-.06 -.82 -.11 -.86 -.08 -.94 Z', '#171018', .012);
  },
  mata(g, t) { miring(g, 0, -.63, sentak(t, .16), () => nyala(g, -.1, -.77, .008, '#ff5a3c')); },
});

// wajah Wewe: dipakai di badan dan di jumpscare. buka 0..1 = lebar rahang. Tanpa darah.
const acakWewe = (i) => { const n = Math.sin(i * 91.17) * 43758.5453; return n - Math.floor(n); };
function mukaWewe(g, t, buka) {
  const dagu = -.57 + buka * .09;
  // muka panjang, tulang pipi menonjol, pipi cekung
  bentuk(g, `M0 -.94 C.11 -.94 .165 -.86 .15 -.78 L.162 -.73 L.105 -.66 Q.1 ${dagu + .02} 0 ${dagu + .035} Q-.1 ${dagu + .02} -.105 -.66 L-.162 -.73 L-.15 -.78 C-.165 -.86 -.11 -.94 0 -.94 Z`, '#b4b09c', .012);
  for (const s of [-1, 1]) {
    bentuk(g, `M${s * .15} -.745 Q${s * .075} -.71 ${s * .1} -.655 Q${s * .14} -.69 ${s * .15} -.745 Z`, 'rgba(60,55,45,.55)', 0);  // pipi cekung
    bentuk(g, `M${s * .012} -.81 Q${s * .06} -.865 ${s * .135} -.83 Q${s * .14} -.755 ${s * .07} -.748 Q${s * .02} -.755 ${s * .012} -.81 Z`, '#2b2024', 0);  // lingkar mata
    bentuk(g, `M${s * .024} -.805 Q${s * .065} -.845 ${s * .12} -.822 Q${s * .118} -.772 ${s * .07} -.768 Q${s * .035} -.772 ${s * .024} -.805 Z`, '#050304', 0);
    bentuk(g, `M${s * .006} -.828 L${s * .06} -.868 L${s * .145} -.862`, null, .016, '#4a4438');  // alis menukik
    for (let i = 0; i < 4; i++) bentuk(g, `M${s * (.03 + i * .03)} -.75 q${s * .008} .02 ${s * (-.004 + i * .006)} ${.035 + acakWewe(i) * .03}`, null, .004, '#4d4650');  // urat bawah mata
  }
  for (const d of ['M-.05 -.91 L-.02 -.885 L-.035 -.86', 'M.04 -.93 L.055 -.89 L.09 -.875', 'M-.12 -.87 L-.09 -.865', 'M-.02 -.775 L-.012 -.735', 'M.02 -.775 L.012 -.735']) bentuk(g, d, null, .004, '#5d5846');
  for (const s of [-1, 1]) lonjong(g, s * .014, -.722, .007, .013, '#1c1416');  // lubang hidung
  // mulut menganga sampai pipi
  const atas = 'M-.128 -.715 Q-.06 -.665 0 -.69 Q.06 -.665 .128 -.715';
  const mulut = `${atas} Q.1 ${dagu} 0 ${dagu + .004} Q-.1 ${dagu} -.128 -.715 Z`;
  bentuk(g, mulut, '#170306', .012);
  g.save(); g.clip(new Path2D(mulut));
  lonjong(g, 0, dagu - .012, .045, .028, '#4a0f16');
  for (let i = 0; i < 13; i++) {  // taring atas dan bawah, panjang tidak rata
    const x = -.108 + i * .018, p = .018 + acakWewe(i + 7) * .034, ya = -.712 + .03 * (1 - Math.abs(x) / .13);
    bentuk(g, `M${x - .009} ${ya - .006} L${x} ${ya + p} L${x + .009} ${ya - .006} Z`, '#d8cf9c', .0025);
    const yb = dagu - .006 - (x * x) * 5.5;
    bentuk(g, `M${x - .008} ${yb + .012} L${x + .003} ${yb - p * .8} L${x + .009} ${yb + .012} Z`, '#c4b97f', .0025);
  }
  g.restore();
  for (const s of [-1, 1]) bentuk(g, `M${s * .128} -.715 q${s * .018} -.018 ${s * .012} -.04`, null, .006, '#3a262a');
  // helai rambut jatuh menutupi muka, bergoyang pelan
  for (const [x, p, c] of [[-.13, .3, -.04], [-.095, .2, .025], [-.035, .1, -.012], [.055, .14, .02], [.11, .27, -.02], [.14, .34, .035]]) {
    const goyang = Math.sin(t * 2 + x * 40) * .008;
    bentuk(g, `M${x * .7} -.945 Q${x + c} ${-.945 + p * .5} ${x + goyang} ${-.945 + p}`, null, .009, '#77736f');
  }
}
function mataWewe(g, t) {
  const lirik = Math.sin(Math.floor(t * 5) * 12.9) * .006;  // bola mata tersentak
  for (const s of [-1, 1]) { nyala(g, s * .07 + lirik, -.803, .0105, '#ffe04a'); const x = s * .07 + lirik; bentuk(g, `M${x} -.812 Q${x + .004} -.803 ${x} -.794 Q${x - .004} -.803 ${x} -.812 Z`, '#200000', 0); }  // path: ellipse() membulatkan radius minimal .01
}

// nenek penculik anak: rambut awut-awutan, tangan menjulur
const wewe = makeHantu({ tinggi: 1.8, bayang: .5,
  gerak: (t) => [Math.sin(t * 1.1) * .07, Math.abs(Math.sin(t * 2.2)) * .025],
  gambar(g, t) {
    bentuk(g, 'M0 -.99 C-.22 -1.02 -.24 -.82 -.22 -.7 L-.34 -.62 L-.24 -.6 L-.33 -.42 L-.21 -.48 L-.25 -.28 L-.13 -.46 L-.08 -.6 L.08 -.6 L.14 -.42 L.24 -.24 L.21 -.47 L.34 -.4 L.24 -.6 L.35 -.66 L.22 -.72 C.25 -.86 .2 -1.02 0 -.99 Z', '#8d8a86', .012);
    for (const s of [-1, 1]) lonjong(g, s * .09, 0, .075, .03, '#6f6a5c', .012);
    bentuk(g, 'M-.13 -.6 L.13 -.6 L.21 -.03 L.12 -.08 L.07 0 L0 -.07 L-.07 .01 L-.12 -.07 L-.21 -.02 Z', '#4a3b4f');
    for (const y of [-.42, -.24]) bentuk(g, `M-.17 ${y} Q0 ${y + .04} .17 ${y - .02}`, null, .01, '#2c2230');
    miring(g, 0, -.63, -.1 + sentak(t, .12), () => mukaWewe(g, t, .25));
    for (const s of [-1, 1]) {
      const d2 = `M${s * .12} -.56 Q${s * .3} -.5 ${s * .33} ${-.36 + Math.sin(t * 2 + s) * .03}`, y = -.36 + Math.sin(t * 2 + s) * .03;
      bentuk(g, d2, null, .05, INK); bentuk(g, d2, null, .028, '#a9a38e');
      for (const k of [-.05, -.015, .02, .055]) bentuk(g, `M${s * .33} ${y} Q${s * .33 + k} ${y + .05} ${s * .33 + k * 1.2} ${y + .12}`, null, .012, '#a9a38e');
    }
  },
  mata(g, t) { miring(g, 0, -.63, -.1 + sentak(t, .12), () => mataWewe(g, t)); },
});

// merayap maju tersendat-sendat
const susterngesot = makeHantu({ tinggi: 1.7, bayang: .55,
  gerak: (t) => [Math.floor(t * 1.6) % 8 * .045 + Math.min(1, (t * 1.6 % 1) * 4) * .045 - .2, 0],
  gambar(g, t) {
    const a = Math.floor(t * 1.6) % 2 ? .05 : -.02;
    bentuk(g, 'M-.1 -.34 C.05 -.38 .12 -.2 .28 -.17 Q.42 -.14 .43 -.02 L.3 .02 Q.12 0 -.14 .02 L-.16 -.1 Z', '#cfd8d2');
    for (const d of ['M.05 -.2 L.2 -.02', 'M.24 -.15 L.33 -.01']) bentuk(g, d, null, .008, '#8f9a94');
    bentuk(g, 'M-.19 -.45 Q-.1 -.5 0 -.43 L-.02 -.1 L-.2 -.1 Z', '#dbe3dd');
    for (const [s, dx] of [[-1, -a], [1, a]]) {
      const x = -.1 + s * .2 + dx, d = `M${-.1 + s * .08} -.38 Q${-.1 + s * .26} -.3 ${x} -.03`;
      bentuk(g, d, null, .05, INK); bentuk(g, d, null, .028, '#c3c9cf');
      for (const k of [-.04, 0, .04]) bentuk(g, `M${x} -.03 L${x + k} .025`, null, .011, '#c3c9cf');
    }
    miring(g, -.1, -.45, .14 + sentak(t, .2), () => {
      bentuk(g, 'M-.1 -.72 C-.32 -.66 -.28 -.4 -.3 -.24 L-.2 -.34 L-.16 -.5 L-.02 -.5 L.02 -.32 L.07 -.22 C.07 -.45 .12 -.68 -.1 -.72 Z', '#14101a', .012);
      lonjong(g, -.1, -.57, .12, .14, '#b9c4c2', .012);
      for (const x of [-.15, -.052]) { lonjong(g, x, -.59, .042, .046, '#4a5450'); lonjong(g, x, -.585, .032, .037, '#050406'); }
      bentuk(g, 'M-.18 -.52 Q-.1 -.55 -.02 -.525 Q-.04 -.44 -.1 -.435 Q-.165 -.445 -.18 -.52 Z', '#14050a', .008);
      for (const x of [-.155, -.115, -.075]) bentuk(g, `M${x} -.528 L${x + .012} -.5 L${x + .025} -.53 Z`, '#e8e4d2', .003);
      bentuk(g, 'M-.11 -.71 L-.085 -.6 L-.11 -.53 L-.13 -.45 L-.125 -.56 L-.11 -.62 Z', '#14101a', .006);
      bentuk(g, 'M-.23 -.63 Q-.22 -.76 -.1 -.75 Q.02 -.76 .03 -.63 L-.03 -.665 L-.06 -.645 Q-.14 -.68 -.23 -.63 Z', '#c9d2c8', .012);
      bentuk(g, 'M-.1 -.735 L-.1 -.685 M-.125 -.71 L-.075 -.71', null, .012, '#5a3b3f');
      lonjong(g, -.02, -.69, .025, .018, 'rgba(90,70,40,.45)');
    });
  },
  mata(g, t) { miring(g, -.1, -.45, .14 + sentak(t, .2), () => { for (const x of [-.15, -.05]) nyala(g, x, -.585, .007, '#e8f6ff'); }); },
});
susterngesot.kepala = .95;

// kepala api melayang; digambar di mata() supaya tidak digelapkan pencahayaan malam
// shortcut: tidak memancarkan cahaya ke tanah; tambah PointLight kalau dibutuhkan episode
const banaspati = makeHantu({ tinggi: 1.6, bayang: 0,
  gerak: (t) => [Math.sin(t * 1.9) * .25, .15 + Math.sin(t * 3.1) * .1],
  gambar() {},
  mata(g, t) {
    const api = (r, isi, fase) => { g.beginPath(); for (let i = 0; i <= 26; i++) { const a = i / 26 * TAU, atas = Math.max(0, -Math.sin(a)), k = i % 2 ? 1.12 + atas * (.55 + .3 * Math.sin(t * 9 + i * 2 + fase)) : .92; const x = Math.cos(a) * r * k, y = -.62 + Math.sin(a) * r * k; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fillStyle = isi; g.fill(); };
    g.save(); g.shadowColor = '#ff6a00'; g.shadowBlur = 45; api(.25, '#d8340a', 0); g.restore();
    api(.2, '#ff7a12', 2); api(.15, '#ffc33a', 4);
    for (const s of [-1, 1]) bentuk(g, `M${s * .13} -.72 L${s * .025} -.63 Q${s * .09} -.57 ${s * .13} -.72 Z`, '#1a0503', 0);
    bentuk(g, 'M-.12 -.55 L-.07 -.52 L-.04 -.555 L0 -.515 L.04 -.555 L.07 -.52 L.12 -.55 Q.07 -.43 0 -.44 Q-.07 -.43 -.12 -.55 Z', '#1a0503', 0);
    for (const s of [-1, 1]) nyala(g, s * .075, -.64, .01, '#fff3b0');
  },
});
banaspati.kepala = .99;

// ---------- jumpscare: jumpscare(k, t, 'wewe' | 'pocong'), k 0..1 selama kira-kira 1 detik ----------
// Wajah Wewe digambar langsung seukuran layar (tajam), menerjang, bergetar, berkedip merah. Judul/subtitle tetap di atas.
const layarKaget = document.createElement('canvas'); layarKaget.width = 1080; layarKaget.height = 1920; layarKaget.style.cssText = 'position:absolute;inset:0;display:none';
gelap.after(layarKaget);
const gk = layarKaget.getContext('2d');
function jumpscare(k, t, siapa = 'wewe') {
  if (k <= 0 || k >= 1) return;
  layarKaget.style.display = '';
  const masuk = 1 - Math.pow(1 - Math.min(1, k * 5), 3), getar = 26 * (1 - k * .6), skala = 1400 + 2100 * masuk + 500 * k;
  gk.setTransform(1, 0, 0, 1, 0, 0);
  gk.fillStyle = k < .06 ? '#f4f0ff' : Math.floor(t * 18) % 5 === 0 ? '#2a0306' : '#030205'; gk.fillRect(0, 0, 1080, 1920);
  if (k < .06) return;  // satu kilatan putih dulu
  gk.setTransform(skala, 0, 0, skala, 540 + Math.sin(t * 83) * getar, 930 + Math.sin(t * 71) * getar); gk.translate(0, .755);
  if (siapa === 'pocong') {
    gk.translate(0, .045);  // muka pocong lebih tinggi dan lebih kecil dari Wewe
    bentuk(gk, 'M0 -1.06 C.27 -1.04 .27 -.7 .15 -.58 L.24 -.3 L-.24 -.3 L-.15 -.58 C-.27 -.7 -.27 -1.04 0 -1.06 Z', '#d9d5c6', .012);
    mukaPocong(gk);
    // detail hanya untuk jarak dekat: urat, mulut menganga bergigi, kapas hidung, noda tanah di kain
    for (let i = 0; i < 34; i++) { const s = i % 2 ? 1 : -1, x = s * (.02 + acakWewe(i) * .09), y = -.9 + acakWewe(i + 40) * .2; if (Math.abs(x) < .1 && y > -.87 && y < -.75) continue; bentuk(gk, `M${x} ${y} l${s * .012} ${.012 + acakWewe(i + 2) * .012} l${-s * .004} .016`, null, .0022, '#3d4a44'); }
    const mulut = 'M-.065 -.715 Q0 -.745 .065 -.715 Q.075 -.63 0 -.605 Q-.075 -.63 -.065 -.715 Z';
    bentuk(gk, mulut, '#060304', .008);
    for (let x = -.052; x < .05; x += .018) { bentuk(gk, `M${x} -.728 L${x + .008} ${-.7 + acakWewe(x * 900 | 0) * .012} L${x + .015} -.728 Z`, '#a89a6a', .0015); bentuk(gk, `M${x} -.618 L${x + .008} ${-.648 - acakWewe(x * 700 | 0) * .01} L${x + .015} -.618 Z`, '#8e8058', .0015); }
    for (const x of [-.018, .018]) lonjong(gk, x, -.752, .011, .012, '#d8d5cb', .002);
    for (let i = 0; i < 40; i++) { const s = i % 2 ? 1 : -1; lonjong(gk, s * (.15 + acakWewe(i + 11) * .07), -1 + acakWewe(i + 23) * .65, .012 + acakWewe(i) * .02, .012, 'rgba(84,66,40,.35)'); }
    for (const x of [-.052, .052]) nyala(gk, x + Math.sin(Math.floor(t * 9)) * .006, -.8, .006, '#ff3b2f');
  } else {
  // rambut kusut di sekeliling muka
  for (let i = 0; i < 90; i++) { const x = (acakWewe(i) - .5) * .34, ujung = x * (1.7 + acakWewe(i + 3)) + Math.sin(t * 7 + i) * .012; bentuk(gk, `M${x * .4} -.95 Q${x * 1.9} -.9 ${ujung} ${-.62 + acakWewe(i + 5) * .2}`, null, .008 + acakWewe(i + 9) * .012, i % 6 ? '#1b171b' : '#8d8a86'); }
  mukaWewe(gk, t, .55 + .45 * masuk); mataWewe(gk, t);
  }
  gk.setTransform(1, 0, 0, 1, 0, 0);
  const v = gk.createRadialGradient(540, 930, 330, 540, 930, 1100); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.88)'); gk.fillStyle = v; gk.fillRect(0, 0, 1080, 1920);
}
const cahayaKaget = cahaya;
cahaya = (n) => { layarKaget.style.display = 'none'; cahayaKaget(n); };
