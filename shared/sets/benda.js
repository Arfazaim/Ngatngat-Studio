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
const mobilMuat = [];
// muat aset 3D GLB (mis. Innova Reborn) dengan API sama: const innova = await muatInnova();
function pendarLampu(warna, r) {
  const tex = paint(128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 2, 64, 64, 62);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(.25, warna);
    gr.addColorStop(.6, warna.replace(/[\d.]+\)$/, '.22)'));
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  sp.scale.setScalar(r); return sp;
}
async function muatInnova({ panjang = 3.8, putarY = 0, lampu: lampuAwal = true } = {}) {
  const gltf = await new GLTFLoader().loadAsync('assets/innova.glb');
  const root = gltf.scene, box = new THREE.Box3().setFromObject(root), sz = box.getSize(new THREE.Vector3()), ct = box.getCenter(new THREE.Vector3());
  const s = panjang / Math.max(sz.x, sz.z);
  root.scale.setScalar(s); root.position.set(-ct.x * s, -box.min.y * s, -ct.z * s);
  const matRem = [];
  root.traverse((o) => {
    if (!o.isMesh) return;
    // Hindari rasterisasi 300rb segitiga ke shadow map tiap frame; bayangan ditangani proxy kotak + blob kontak
    o.castShadow = false; o.receiveShadow = true;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) {
      if (!m) continue;
      if (!m.map && m.color && m.color.r < .06 && m.color.g < .06 && m.color.b < .06) m.color.setHex(0x232830);
      // Deteksi lensa lampu belakang merah asli milik model Innova agar menyala persis mengikuti bentuknya
      if (!m.map && m.color && m.color.r > .32 && m.color.g < .12 && m.color.b < .12) {
        m.emissive = new THREE.Color(0xff2014); m.emissiveIntensity = 0; matRem.push(m); o.userData.pancar = true;
      }
    }
  });
  const g = new THREE.Group(), dalam = new THREE.Group(); dalam.rotation.y = putarY; dalam.add(root); g.add(dalam);
  const k = panjang / 2.85;
  const bayangProxy = new THREE.Mesh(new THREE.BoxGeometry(sz.x * s * .84, sz.y * s * .68, sz.z * s * .88), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
  bayangProxy.position.y = sz.y * s * .46; bayangProxy.castShadow = true; dalam.add(bayangProxy);
  blob(g, sz.x * s * 1.12, sz.z * s * 1.04, 0, 0, .55, .02);
  const grupLampu = new THREE.Group(); g.add(grupLampu);
  // Lampu depan menyala: inti bohlam + pendar + kerucut sorot lembut memudar di tepi
  const matDepan = new THREE.MeshBasicMaterial({ color: 0xfff9e2, fog: false });
  const matKerucut = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { warna: { value: new THREE.Color(0xfff1c4) }, kuat: { value: .24 } },
    vertexShader: 'varying vec3 n, v; varying vec2 p; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); n = normalize(normalMatrix * normal); v = -mv.xyz; p = uv; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 warna; uniform float kuat; varying vec3 n, v; varying vec2 p; void main(){ float t = pow(abs(dot(normalize(n), normalize(v))), 2.2); gl_FragColor = vec4(warna, kuat * t * smoothstep(0.0, .65, p.y)); }',
  });
  for (const sx of [-1, 1]) {
    const x = sx * .39 * k, y = .50 * k, z = 1.26 * k;
    const b = new THREE.Mesh(new THREE.SphereGeometry(.052 * k, 12, 10), matDepan);
    b.scale.set(1.5, .85, .6); b.position.set(x, y, z); b.userData.pancar = true; grupLampu.add(b);
    const halo = pendarLampu('rgba(255,244,195,.9)', .52 * k);
    halo.position.set(x, y, z + .05 * k); grupLampu.add(halo);
    const kerucut = new THREE.Mesh(new THREE.ConeGeometry(.5 * k, 2.7 * k, 24, 1, true).translate(0, -1.35 * k, 0).rotateX(-Math.PI / 2 - .14), matKerucut);
    kerucut.position.set(x, y, z + .03 * k); grupLampu.add(kerucut);
  }
  const sorot = new THREE.SpotLight(0xfff2c8, 0, 16, .62, .55);
  sorot.position.set(0, .54 * k, 1.32 * k); sorot.target.position.set(0, 0, panjang * 2.2);
  g.add(sorot, sorot.target);
  // Lampu belakang: pendar lembut tepat di rumah lampu rem atas + cahaya merah ke tanah
  for (const sx of [-1, 1]) {
    const haloR = pendarLampu('rgba(255,44,28,.82)', .38 * k);
    haloR.position.set(sx * .43 * k, .71 * k, -1.33 * k); grupLampu.add(haloR);
  }
  const sorotBelakang = new THREE.PointLight(0xff2818, 0, 4.2);
  sorotBelakang.position.set(0, .68 * k, -1.52 * k); g.add(sorotBelakang);
  g.visible = false; scene.add(g); mobilMuat.push(g);
  return { g, ukuran: sz.multiplyScalar(s), set(x, z, arah = 0, { lampu = lampuAwal, y = 0, rem = false, tunduk = 0, miring = 0 } = {}) {
    g.visible = true; g.position.set(x, y, z); g.rotation.y = arah;
    dalam.rotation.x = tunduk; dalam.rotation.z = miring;
    grupLampu.visible = lampu;
    sorot.intensity = lampu ? 15 : 0;
    sorotBelakang.intensity = lampu ? (rem ? 5.2 : 2.6) : 0;
    for (const m of matRem) m.emissiveIntensity = lampu ? (rem ? 3.8 : 1.8) : 0;
  } };
}
const cahayaMobil = cahaya;
cahaya = (n) => { mobil.g.visible = suv.g.visible = false; for (const g of mobilMuat) g.visible = false; cahayaMobil(n); };

// ---------- model 3D dari berkas (milik pengguna) di shared/model/<nama>/model.dae ----------
// const innova = await muatModel('innova');  innova.set(x, z, arah). Hilang sendiri di frame berikutnya.
const modelSemua = [];
async function muatModel(nama, { panjang = 2.8, tinggi = 1.72, putar = 0, buang = [] } = {}) {
  const isi = (await new ColladaLoader().loadAsync(`model/${nama}/model.dae`)).scene;
  const garisTepi = []; isi.traverse((o) => { if (o.isLine) garisTepi.push(o); if (o.isCamera || o.isLight) o.visible = false; if (o.isMesh) { o.castShadow = o.receiveShadow = true; for (const m of [o.material].flat()) m.side = THREE.DoubleSide; } });
  isi.traverse((o) => { if (buang.includes(o.name)) garisTepi.push(o); });
  for (const o of garisTepi) o.removeFromParent();  // garis sketsa SketchUp dan bagian yang dibuang
  const ukur = () => { isi.updateMatrixWorld(true); const b = new THREE.Box3(); isi.traverse((o) => { if (o.isMesh) b.expandByObject(o); }); return b; };
  const awal = ukur().getSize(new THREE.Vector3()), wadah = new THREE.Group(), g = new THREE.Group();
  wadah.add(isi); wadah.scale.setScalar(panjang / Math.max(awal.x, awal.z));
  wadah.rotation.y = (awal.x > awal.z ? Math.PI / 2 : 0) + putar;  // sumbu panjang mobil ke arah z
  g.add(wadah); scene.add(g);
  const b = new THREE.Box3().setFromObject(wadah), c = b.getCenter(new THREE.Vector3()); wadah.position.set(-c.x, -b.min.y, -c.z);
  const putarRoda = velgPutar(g, isi.getObjectByName('group_7'));
  // tinggi mobil setara karakter: seluruh grup (lampu, velg, asap) ikut membesar
  const skala = tinggi / b.getSize(new THREE.Vector3()).y; g.scale.setScalar(skala);
  g.visible = false; modelSemua.push(g);
  return { g, wadah, isi, set(x, z, arah = 0) { g.visible = true; g.position.set(x, 0, z); g.rotation.y = arah; putarRoda((x * Math.sin(arah) + z * Math.cos(arah)) / skala); } };
}
// velg berjari-jari di atas empat roda, berputar menurut jarak tempuh (dipanggil saat g masih di titik nol)
function velgPutar(g, roda) {
  if (!roda) return () => {};
  g.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(roda), r = (b.max.y - b.min.y) / 2;
  const bahan = new THREE.MeshStandardMaterial({ color: 0xc4cad2, metalness: .3, roughness: .35 });
  const velg = [-1, 1].flatMap((sisi) => [b.min.z + r, b.max.z - r].map((z) => {
    const v = new THREE.Group(); v.position.set((sisi > 0 ? b.max.x : b.min.x) + sisi * .006, b.min.y + r, z);
    v.add(new THREE.Mesh(new THREE.TorusGeometry(r * .6, r * .07, 8, 28).rotateY(Math.PI / 2), bahan));
    for (let i = 0; i < 5; i++) v.add(new THREE.Mesh(new THREE.BoxGeometry(.012, r * .56, r * .13).translate(0, r * .3, 0).rotateX(i * Math.PI * .4), bahan));
    g.add(v); return v;
  }));
  return (jarak) => { for (const v of velg) v.rotation.x = jarak / r; };
}
const cahayaModel = cahaya;
cahaya = (n) => { for (const g of modelSemua) g.visible = false; cahayaModel(n); };

// ---------- modifikasi "cumi darat" untuk model innova: ceper, cat hitam mengilap, lampu biru, asap hitam ----------
// const cumi = cumiDarat(await muatModel('innova', { buang: ['group_24'] }));  cumi.set(x, z, arah, { t, asap: 1 })
function cumiDarat(mobil3d, { ceper = .07, warnaLampu = 0x35c8ff } = {}) {
  const { g, wadah, isi } = mobil3d;
  // ceper: seluruh mobil turun, roda dinaikkan lagi setinggi yang sama
  const roda = isi.getObjectByName('group_7');
  if (roda) { g.updateMatrixWorld(true); wadah.attach(roda); roda.position.y += ceper / wadah.scale.y; wadah.position.y -= ceper; }
  // cat mengilap: hanya bahan yang nyaris hitam, diberi pantulan lingkungan
  const env = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture, kilap = new Map();
  wadah.traverse((o) => { if (!o.isMesh) return; const ubah = (m) => {
    if (m.map || !m.color || m.transparent || m.opacity < 1 || Math.max(m.color.r, m.color.g, m.color.b) > .03) return m;
    if (!kilap.has(m)) kilap.set(m, new THREE.MeshStandardMaterial({ color: 0x050507, metalness: .6, roughness: .18, envMap: env, envMapIntensity: .9, side: m.side, flatShading: true }));  // flatShading: sebagian normal di berkas terbalik
    return kilap.get(m); };
    o.material = Array.isArray(o.material) ? o.material.map(ubah) : ubah(o.material); });
  // lampu biru: garis DRL di lampu depan dan lampu kabut
  const nyala = new THREE.MeshBasicMaterial({ color: warnaLampu, toneMapped: false });
  const pendar = (x, y, z, ukuran, opacity) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex, color: warnaLampu, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false })); s.position.set(x, y, z); s.scale.setScalar(ukuran); g.add(s); };
  const garisLampu = (titik) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(titik.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', .1), 32, .008, 8), nyala); g.add(m); };
  for (const sisi of [-1, 1]) {
    const L = LAMPU_CUMI;
    garisLampu(L.drl.map(([x, y, z]) => [x * sisi, y - ceper, z]));
    pendar(L.pusat[0] * sisi, L.pusat[1] - ceper, L.pusat[2], .3, .55);
    const kabut = new THREE.Mesh(new THREE.SphereGeometry(.02, 16, 12), nyala); kabut.position.set(L.kabut[0] * sisi, L.kabut[1] - ceper, L.kabut[2]); g.add(kabut);
    pendar(L.kabut[0] * sisi, L.kabut[1] - ceper, L.kabut[2], .2, .5);
  }
  // asap knalpot hitam tebal, mengepul ke belakang
  const kepul = paint(256, 256, (c) => { const rk = acakDetail(137); for (let i = 0; i < 70; i++) { const a = rk() * 6.283, d = rk() * 78, x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d, R = 18 + rk() * 30, v = 8 + (rk() * 38 | 0);
    const G = c.createRadialGradient(x - R * .25, y - R * .3, 0, x, y, R); G.addColorStop(0, `rgba(${v + 22},${v + 22},${v + 24},.95)`); G.addColorStop(.7, `rgba(${v},${v},${v},.8)`); G.addColorStop(1, 'rgba(5,5,5,0)'); c.fillStyle = G; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); } });
  const r = acakDetail(131), gumpal = [...Array(90)].map((_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: kepul, transparent: true, depthWrite: false, rotation: i * 2.4 })); g.add(s); return { s, fase: i / 90, a: r() - .5, b: r() - .5, c: r() }; });
  return { g, set(x, z, arah = 0, { t = 0, asap = 1 } = {}) {
    mobil3d.set(x, z, arah);
    for (const u of gumpal) {
      const k = (u.fase + t * .5) % 1;
      u.s.material.rotation = u.c * 6.283 + t * u.a * 2;
      u.s.visible = asap > 0;
      u.s.position.set(-.38 + u.a * (.1 + k * .8), .22 + k * 1.3 + u.b * (.05 + k * .5), -1.42 - k * 1.7 * (.7 + u.c * .6));
      u.s.scale.setScalar(.18 + k * (.85 + u.c * .5));
      u.s.material.opacity = Math.min(1, asap * .95 * Math.min(1, k * 12) * (1 - k * k));
    }
  } };
}
// titik lampu pada model innova (satuan scene, sisi kanan layar; sisi lain dicerminkan)
const LAMPU_CUMI = { drl: [[.29, .525, 1.375], [.36, .525, 1.365], [.405, .545, 1.31], [.43, .575, 1.24]], pusat: [.36, .55, 1.37], kabut: [.41, .35, 1.37] };
