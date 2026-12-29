const cam = new THREE.PerspectiveCamera(46, W / H, .2, 200);
cam.position.set(.2, 2.5, 6.8); cam.lookAt(0, 2.05, -4);
sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 26, bottom: -18, far: 60 }); sun.shadow.camera.updateProjectionMatrix();
sun.position.set(-10, 16, 8);
// ---------- desa kedua: jembatan di depan, alun-alun beringin, musala, sawah di belakang ----------
flat(200, 200, relief(rumputTex, 2), 0, 0, -.02);
const roadX = () => 0;
const jalan = (w, d, x, z, rep) => { const t = speck('#b08558', rep, .18); detailTanah(t); flat(w, d, relief(t, 2), x, z, .006); };
jalan(3.4, 17, 0, -2.6, [1, 5]);            // jalan masuk
jalan(15, 12, 0, -17, [5, 4]);              // alun-alun
jalan(16, 2.4, -15, -17, [6, 1]); jalan(16, 2.4, 15, -17, [6, 1]);  // cabang kiri & kanan
jalan(2.4, 6, 0, -26, [1, 2]);
scatter(tuft, white(), 3600, (d) => { const z = rr(-10, 5); d.position.set(side() * rr(1.8, 11), 0, Math.abs(z + 4.5) < 1.5 ? z + 3 : z); d.rotation.set(rr(-.4, .4), rr(0, 6), rr(-.4, .4)); d.scale.setScalar(rr(.6, 1.4)); }, GREENS);
scatter(tuft, white(), 1800, (d) => { d.position.set(side() * rr(7.8, 13), 0, rr(-28, -19)); d.scale.setScalar(rr(.7, 1.5)); }, GREENS);
scatter(lumpy(.05, 0, .4), white(), 600, (d) => { const luas = rnd() < .5, z = luas ? rr(-23, -11) : rr(-3, 5); d.position.set(rr(-1, 1) * (luas ? 7 : 1.6), .01, z); d.scale.set(rr(.4, 1), .4, rr(.4, 1)); }, ['#a8865c', '#d8b586', '#8f7352']);
scatter(new THREE.SphereGeometry(.035, 6, 6), white(), 240, (d) => d.position.set(side() * rr(1.8, 4), rr(.1, .2), rr(-3, 4)), ['#ffe066', '#ff7f7f', '#ffffff', '#f49ac1']);

const lamps = [];
[[-8, -5.5, .5], [8, -5.5, -.5], [-8.5, -11, .6], [9.5, -11.5, -.6], [-9.5, -23.5, .45], [9.5, -23.5, -.45], [-5.5, -28, .2], [6, -28, -.2]]
  .forEach(([x, z, ry], i) => rumah(x, z, ry, WALLS[i % 6], ROOFS[i % 5], rr(2.7, 3.3)));
pohon([[-8, -1.5, 1.2], [8.5, -1, 1.25], [-11.5, -8, 1.3], [12, -7, 1.2], [-13, -25, 1.3], [13, -25, 1.2]]);
pohon([...Array(150)].map(() => { const z = rr(-58, -46); return [rr(-30, 30), z, rr(.8, 1.5)]; }));
// bukit berlapis + hutan di lerengnya
const hills = [[-22, -62, 24, 11, '#5f8f55'], [20, -66, 26, 13, '#4f8250'], [-2, -92, 40, 22, '#6d9a86'], [-45, -85, 30, 17, '#6d9a86'], [42, -90, 30, 19, '#7aa595']];
for (const [x, z, r, h, c] of hills) { const m = add(scene, new THREE.SphereGeometry(1, 40, 20), matte({ color: c }), x, 0, z, { cast: false }); m.scale.set(r, h, r * .45); }
scatter(leafGeo, rimbun(), 1800, (d, i) => { const [x, z, r, h] = hills[i % 2], a = rr(-.95, .95), y = rr(0, .97), k = Math.sqrt(Math.max(0, 1 - y * y - a * a)); if (a * a + y * y > 1) { d.scale.setScalar(0); return; } d.position.set(x + a * r, y * h, z + k * r * .45); d.scale.setScalar(rr(.5, 1.1)); }, GREENS).castShadow = false;
const jauh = scatter(leafGeo, rimbun(), 2400, (d, i) => { const [x, z, r, h] = hills[2 + i % 3], a = rr(-.9, .9), y = rr(0, .96); if (a * a + y * y > 1) { d.scale.setScalar(0); return; } d.position.set(x + a * r, y * h, z + Math.sqrt(1 - y * y - a * a) * r * .45); d.scale.setScalar(rr(.7, 1.5)); }, ['#5f8f6a', '#6f9d78', '#547f63']); jauh.castShadow = jauh.receiveShadow = false;
scatter(leafGeo, rimbun(), 200, (d) => { const z = rr(-10, 1); d.position.set(side() * rr(2.3, 9), .12, Math.abs(z + 4.5) < 1.5 ? z + 3 : z); d.scale.set(rr(.2, .42), rr(.18, .34), rr(.2, .42)); }, GREENS);
pisang(-4.2, .2, 1.15); pisang(4.6, -1.8, 1.3);
pagar(-2.1, 4, -3, () => 0); pagar(2.1, 3, -3, () => 0);

// warung Pak Darmo (kiri) 
const w = group(null, -3.0, 0, -8.6, .3), papan = matte({ map: woodTex('#a8682f') });
box(w, 2.2, .8, .7, papan, 0, .4, .3); for (const x of [-1.05, 1.05]) for (const z of [-.5, .65]) cyl(w, .04, .04, 2.1, papan, x, 1.05, z);
box(w, 2.6, .07, 1.7, matte({ map: genteng('#2f6fb5') }), 0, 2.2, .1, { r: [.17, 0, 0] });
box(w, 1.45, .3, .04, matte({ map: paint(512, 80, (g) => { g.fillStyle = '#f6e7b4'; g.fillRect(0, 0, 512, 80); label(g, 'PAK DARMO', 256, 44, 58, '#3a2416'); }) }), -.45, 1.93, .9);
for (let i = 0; i < 5; i++) { cyl(w, .12, .12, .26, gloss({ color: 0xbfe0e8, transparent: true, opacity: .6 }, 90), -.75 + i * .37, .94, .4); cyl(w, .125, .125, .05, matte({ color: 0xd2402c }), -.75 + i * .37, 1.09, .4); }


// pos ronda (kanan)
const pr = group(null, 3.1, 0, -8.8, -.3), kayuPos = matte({ map: woodTex('#8a5a2c') });
box(pr, 2.4, .16, 1.5, kayuPos, 0, .6, 0);
for (const x of [-1.1, 1.1]) for (const z of [-.65, .65]) cyl(pr, .06, .07, 2.3, bambu, x, 1.15, z);
box(pr, 2.2, .09, .07, bambu, 0, 1.1, -.65);
for (const s of [-1, 1]) box(pr, 2.9, .09, 1.15, relief(genteng('#8a3b2a'), 8), 0, 2.45, s * .46, { r: [s * .42, 0, 0] });
box(pr, 1.45, .32, .05, matte({ map: paint(512, 112, (g) => { g.fillStyle = '#f6e7b4'; g.fillRect(0, 0, 512, 112); label(g, 'POS RONDA', 256, 60, 70, '#3a2416'); }) }), 0, 2.02, .9);
cyl(pr, .12, .12, .7, kayuPos, 1.4, 1.35, .7);

// beringin di alun-alun
const kulit = matte({ color: 0x5d4630 }), bx = -3.6, bz = -16.5;
for (const [dx, dz, r] of [[0, 0, .55], [.45, .2, .22], [-.45, .1, .25], [.1, .45, .2]]) cyl(scene, r * .7, r, 3, kulit, bx + dx, 1.5, bz + dz);
scatter(leafGeo, rimbun(), 150, (d) => { const a = rr(0, 6.28), r = Math.sqrt(rr(0, 1)) * 3.2; d.position.set(bx + Math.cos(a) * r, 3.6 + rr(-.5, 1.4) * (1 - r / 4), bz + Math.sin(a) * r * .7); d.scale.setScalar(rr(.55, 1.05)); d.rotation.set(rr(0, 6), rr(0, 6), 0); }, GREENS);
for (let i = 0; i < 40; i++) { const x = bx + rr(-2.6, 2.6), z = bz + rr(-1, 1.4), p = rr(.8, 2.1); cyl(scene, .012, .012, p, kulit, x, 3.4 - p / 2, z, { n: 4 }); }
box(scene, 2.2, .35, 2.2, batu, bx, .17, bz);

// musala
const ms = group(null, 3.4, 0, -27.5, -.1), tembokMs = relief(temboktex('#e9efe6'), 1), hijau = matte({ color: 0x2f8a63 });
box(ms, 4.2, .25, 3.4, batu, 0, .12, 0); box(ms, 3.6, 2.2, 2.6, tembokMs, 0, 1.35, 0); box(ms, 3.9, .18, 2.9, hijau, 0, 2.54, 0);
const kubah = add(ms, new THREE.SphereGeometry(1.05, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), hijau, 0, 2.62, 0); kubah.scale.y = 1.15;
cyl(ms, .03, .03, .5, matte({ color: 0xe8c65a }), 0, 4.0, 0);
for (const x of [-1.1, 0, 1.1]) box(ms, .6, x ? .8 : 1.5, .06, x ? winMat : matte({ map: woodTex('#7a4a28') }), x, x ? 1.45 : 1.0, 1.32);
box(ms, 1.3, .3, .05, matte({ map: paint(512, 112, (g) => { g.fillStyle = '#2f8a63'; g.fillRect(0, 0, 512, 112); label(g, 'MUSALA', 256, 60, 72, '#fff'); }) }), 0, 2.15, 1.34);

// sawah di belakang: air, petak, padi
flat(30, 14, matte({ map: speck('#6f7a45', [8, 4]) }), 0, -37.5, .004);
scatter(tuft, white(), 7000, (d, i) => { d.position.set(-14 + (i % 140) * .2 + rr(-.04, .04), 0, -44 + Math.floor(i / 140) * .26); d.scale.set(1.4, rr(1.5, 2.3), 1.4); }, ['#9ccc4a', '#b5d957', '#84b83e']);
for (const z of [-31.5, -37, -42]) box(scene, 30, .16, .35, matte({ color: 0x8f7352 }), 0, .08, z);

// ujung kiri: kebun pisang. ujung kanan: kuburan
for (let i = 0; i < 16; i++) pisang(-rr(9, 16), (i % 2 ? -14.6 : -19.4) + rr(-.8, .8), rr(1, 1.5));
const nisan = matte({ color: 0xa9a59a });
for (let i = 0; i < 14; i++) { const x = 10 + (i % 7) * .9, z = i < 7 ? -14.6 : -19.6; box(scene, .24, .42, .08, nisan, x, .21, z, { r: [0, 0, rr(-.14, .14)] }); const m = add(scene, new THREE.SphereGeometry(1, 16, 10), relief(tanahTex, 2), x, 0, z + .5); m.scale.set(.25, .1, .5); }

const kayu = matte({ color: 0x6b4a2f }), kabel = matte({ color: 0x1d1a1c });
cyl(scene, .03, .04, 3.6, matte({ color: 0xd9d9d9 }), 2.4, 1.8, -11.5);
box(scene, .85, .27, .02, matte({ color: 0xd8262c }), 2.85, 3.45, -11.5); box(scene, .85, .27, .02, matte({ color: 0xf4f4f4 }), 2.85, 3.18, -11.5);

// ---------- langit, awan, burung, lampu jalan ----------
const langit = (stops) => paint(8, 512, (g) => fade(g, 0, 0, 0, 512, stops, [0, 0, 8, 512]));
const skyDay = langit([[0, '#4f9fe0'], [.25, '#8fcaf0'], [.42, '#f4ead2'], [1, '#f4ead2']]), skyNight = langit([[0, '#070b22'], [.25, '#17285a'], [.42, '#41528a'], [1, '#41528a']]);
const awan = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }), clouds = group(null);
for (const [x, y, z, s] of [[-18, 24, -90, 1.5], [14, 30, -95, 2], [3, 19, -100, 1], [-30, 34, -95, 1.2]]) for (let i = 0; i < 6; i++) { const m = add(clouds, new THREE.SphereGeometry(1, 20, 14), awan, x + (i - 2.5) * 2.1 * s, y + (i % 2) * .7 * s, z, { cast: false }); m.scale.set(2.3 * s, (i === 2 || i === 3 ? 1.9 : 1.2) * s, 1); }
const birds = group(null); for (const [x, y] of [[-6, 17], [-4.6, 17.7], [-3.4, 16.9], [8, 21]]) for (const s of [-1, 1]) box(birds, .45, .06, .05, kabel, x + s * .2, y, -60, { r: [0, 0, s * .35] });
const stars = group(null); for (let i = 0; i < 160; i++) add(stars, new THREE.SphereGeometry(rr(.07, .16), 5, 4), new THREE.MeshBasicMaterial({ color: 0xfff6d0, fog: false }), rr(-50, 50), rr(14, 62), -105, { cast: false });
add(stars, new THREE.CircleGeometry(2.3, 40), new THREE.MeshBasicMaterial({ color: 0xfdf3c4, fog: false }), -12, 27, -104, { cast: false });
const glowTex = paint(128, 128, (g) => glow(g, 64, 64, 64, '#ffc766', .9));
for (const [x, z] of [[-2.3, -2.4], [2.6, -12], [-2.8, -23]]) { cyl(scene, .05, .07, 2.7, kayu, x, 1.35, z); add(scene, new THREE.SphereGeometry(.12, 12, 10), winMat, x, 2.75, z);
  const l = new THREE.PointLight(0xffb457, 0, 9, 1.3); l.position.set(x, 2.6, z + .2); scene.add(l);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false })); sp.position.set(x, 2.75, z + .15); sp.scale.setScalar(1.7); scene.add(sp); lamps.push([l, sp]); }
const porch = [[-3.6, -7.2], [3.4, -7.4]].map(([x, z]) => { const l = new THREE.PointLight(0xffa850, 0, 6, 1.4); l.position.set(x, 1.7, z); scene.add(l); return l; });

function setNight(n) {
  scene.background = n ? skyNight : skyDay; scene.fog = new THREE.Fog(n ? 0x2e3d6e : 0xd6e8dc, n ? 14 : 20, n ? 90 : 120);
  hemi.color.set(n ? 0x7f98d8 : 0xdff0ff); hemi.groundColor.set(n ? 0x2a2a44 : 0x8a7a55); hemi.intensity = n ? .95 : 1.55;
  sun.color.set(n ? 0x8fa8ff : 0xffe2b0); sun.intensity = n ? .7 : 2.1; fill.intensity = n ? .2 : .45;
  winMat.emissiveIntensity = n ? 1 : 0; winMat.color.set(n ? 0x8a5a20 : 0x4a7188);
  for (const [l, sp] of lamps) { l.intensity = n ? 9 : 0; sp.visible = n; }
  porch.forEach((l) => l.intensity = n ? 6 : 0);
  stars.visible = n; clouds.visible = birds.visible = !n;
}
// ---------- sungai + jembatan di depan desa ----------
const airTex = teksturAir();
flat(60, 2.2, gloss({ map: airTex }, 80, 0x99bbcc), 0, -4.5, .03);
for (const z of [-3.35, -5.65]) scatter(bulat(.5), white(), 90, (d, i) => { d.position.set((i - 45) * .34 + rr(-.1, .1), .04, z + rr(-.08, .08)); d.scale.set(rr(.12, .24), rr(.08, .16), rr(.12, .2)); if (Math.abs(d.position.x) < 1.8) d.scale.setScalar(0); }, ['#9a958b', '#b3ada1', '#7c776f']);
box(scene, 3.5, .14, 2.8, matte({ map: woodTex('#9a6534') }), 0, .08, -4.5);
for (const s of [-1.7, 1.7]) { box(scene, .08, .08, 2.8, bambu, s, .72, -4.5); for (const dz of [-1.3, 0, 1.3]) cyl(scene, .06, .06, .72, bambu, s, .4, -4.5 + dz); }
// ---------- asap ----------
const asap = [[-7.5, -9], [9, -11], [-9, -26]].flatMap(([x, z]) => [...Array(7)].map((_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex, color: 0xf4efe6, transparent: true, depthWrite: false })); scene.add(s); return { s, x, z, k: i / 7 }; }));
function hidup(t) {
  airTex.offset.x = t * .035;
  clouds.position.x = t * .5; birds.position.set(t * 1.3, Math.sin(t * 2) * .2, 0);
  for (const a of asap) { const k = (a.k + t * .16) % 1; a.s.position.set(a.x + k * .9 + Math.sin(k * 8) * .12, 2.9 + k * 2.4, a.z); a.s.scale.setScalar(.35 + k * 1.2); a.s.material.opacity = .6 * Math.sin(Math.PI * k); }
}
// ---------- cahaya: matahari sore rendah dari samping + tone mapping film ----------
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
scene.traverse((o) => { const m = o.material; if (m && m.map) { m.map.anisotropy = 16; m.map.needsUpdate = true; } });
const sorot = paint(128, 128, (g) => glow(g, 64, 64, 64, '#ffffff', 1));
const kolam = [[-3.6, -7, 3.2], [3.4, -7.2, 3.2], [-2.3, -2.4, 3.4], [2.6, -12, 3.4], [-2.8, -23, 3.4], [3.5, -26, 3]].map(([x, z, s]) =>
  flat(s, s, new THREE.MeshBasicMaterial({ map: sorot, color: 0xff9a3c, transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false }), x, z, .14));
// berkas cahaya sore
const sinar = [[-3.5, -9, 1.6], [-1.6, -12, 1], [-5, -6, 1.2]].map(([x, z, w]) => { const m = add(scene, new THREE.PlaneGeometry(w, 13), new THREE.MeshBasicMaterial({ map: softTex, color: 0xffd58a, transparent: true, opacity: .13, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), x, 4, z, { r: [0, 0, .8], cast: false }); m.receiveShadow = false; return m; });
function cahaya(n) {
  setNight(n);
  renderer.toneMappingExposure = n ? 1.15 : 1.08;
  sun.position.set(...(n ? [-8, 15, 6] : [-17, 9.5, 5]));
  if (!n) { sun.color.set(0xffc47a); sun.intensity = 3.9; hemi.color.set(0xbcd8ff); hemi.groundColor.set(0x9a7248); hemi.intensity = 1.25; fill.intensity = .3; scene.fog = new THREE.Fog(0xf0dcc0, 16, 120); }
  kolam.forEach((m) => m.visible = n); sinar.forEach((m) => m.visible = !n);
}
