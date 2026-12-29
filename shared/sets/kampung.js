const cam = new THREE.PerspectiveCamera(46, W / H, .2, 200);
cam.position.set(.2, 2.5, 6.8); cam.lookAt(0, 2.05, -4);
sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 26, bottom: -18, far: 60 }); sun.shadow.camera.updateProjectionMatrix();
sun.position.set(-10, 16, 8);
// ---------- tanah, jalan, sawah ----------
flat(200, 200, relief(rumputTex, 2), 0, 0, -.02);
const roadX = (z) => Math.sin(z * .09) * 1.6;
const roadGeo = new THREE.PlaneGeometry(3.4, 60, 1, 60); roadGeo.rotateX(-Math.PI / 2); roadGeo.translate(0, 0, -18);
{ const p = roadGeo.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + roadX(p.getZ(i))); }
add(scene, roadGeo, relief(tanahTex, 3), 0, .005, 0, { cast: false });

const kering = (z) => z < -10.9 && z > -13.5 ? z - 2.8 : z;
// rumput
scatter(tuft, white(), 3500, (d) => { const z = kering(rr(-22, 5)), x = roadX(z) + side() * rr(1.75, 11); d.position.set(x, 0, z); d.rotation.set(rr(-.4, .4), rr(0, 6), rr(-.4, .4)); d.scale.setScalar(rr(.6, 1.4)); }, GREENS);
// kerikil & bunga
scatter(lumpy(.05, 0, .4), white(), 500, (d) => { const z = rr(-20, 5); d.position.set(roadX(z) + rr(-1.6, 1.6), .01, z); d.scale.set(rr(.4, 1), .4, rr(.4, 1)); }, ['#a8865c', '#d8b586', '#8f7352']);
scatter(new THREE.SphereGeometry(.035, 6, 6), white(), 260, (d) => { const z = rr(-12, 4); d.position.set(roadX(z) + side() * rr(1.8, 4), rr(.1, .2), z); }, ['#ffe066', '#ff7f7f', '#ffffff', '#f49ac1']);
// sawah: baris padi di kanan depan-tengah
flat(6, 7, matte({ map: speck('#7d6a3c', [3, 3]) }), 7.6, -5, .004);
scatter(tuft, white(), 1400, (d, i) => { d.position.set(4.9 + (i % 20) * .28 + rr(-.04, .04), 0, -8.3 + Math.floor(i / 20) * .095); d.scale.set(1.2, rr(1.3, 2), 1.2); }, ['#9ccc4a', '#b5d957', '#84b83e']);

const lamps = [];
[[-4.6, -3.6, .55], [5, -10, -.5], [-5.6, -9.5, .5], [5.6, -16, -.45], [-5, -16.5, .4], [-10.5, -14, .35], [11, -13, -.4], [-6.5, -24, .3], [4, -24, -.3], [11, -23, -.3], [-13, -23, .25], [0, -31, 0], [-9, -32, .2], [9, -32, -.2]]
  .forEach(([x, z, ry], i) => rumah(x, z, ry, WALLS[i % 6], ROOFS[i % 5], rr(2.7, 3.3)));

// ---------- tumbuhan ----------
pohon([[-7.6, -4.5, 1.25], [7.4, -14.5, 1.2], [-3.6, -14.4, .9], [3.8, -18.5, 1], [-8.5, -19, 1.3], [8.5, -19.5, 1.2], [-2.8, -21, .9], [-11, -8, 1.4], [13, -8, 1.3], [2.8, -28, 1.1], [-4, -28, 1.2]]);
pohon([...Array(150)].map(() => { const z = rr(-48, -34); return [rr(-30, 30), z, rr(.8, 1.5)]; }));
// bukit berlapis + hutan di lerengnya
const hills = [[-22, -62, 24, 11, '#5f8f55'], [20, -66, 26, 13, '#4f8250'], [-2, -92, 40, 22, '#6d9a86'], [-45, -85, 30, 17, '#6d9a86'], [42, -90, 30, 19, '#7aa595']];
for (const [x, z, r, h, c] of hills) { const m = add(scene, new THREE.SphereGeometry(1, 40, 20), matte({ color: c }), x, 0, z, { cast: false }); m.scale.set(r, h, r * .45); }
scatter(leafGeo, rimbun(), 1800, (d, i) => { const [x, z, r, h] = hills[i % 2], a = rr(-.95, .95), y = rr(0, .97), k = Math.sqrt(Math.max(0, 1 - y * y - a * a)); if (a * a + y * y > 1) { d.scale.setScalar(0); return; } d.position.set(x + a * r, y * h, z + k * r * .45); d.scale.setScalar(rr(.5, 1.1)); }, GREENS).castShadow = false;
const jauh = scatter(leafGeo, rimbun(), 2400, (d, i) => { const [x, z, r, h] = hills[2 + i % 3], a = rr(-.9, .9), y = rr(0, .96); if (a * a + y * y > 1) { d.scale.setScalar(0); return; } d.position.set(x + a * r, y * h, z + Math.sqrt(1 - y * y - a * a) * r * .45); d.scale.setScalar(rr(.7, 1.5)); }, ['#5f8f6a', '#6f9d78', '#547f63']); jauh.castShadow = jauh.receiveShadow = false;
// semak
scatter(leafGeo, rimbun(), 220, (d) => { const z = kering(rr(-26, 1)); d.position.set(roadX(z) + side() * rr(2.3, 9), .12, z); d.scale.set(rr(.2, .42), rr(.18, .34), rr(.2, .42)); }, GREENS);
pisang(-3.5, .3, 1.15); pisang(4.1, -1.6, 1.3); pisang(-7, -12, 1.2); pisang(8, -9.6, 1.1); pisang(3.4, -14.3, 1);

// ---------- pagar, tembok batu, tiang listrik, bendera ----------
pagar(-2.2, -.6, -8, roadX); pagar(2.2, -2.5, -13, roadX); pagar(-2.2, -11, -20, roadX);
scatter(lumpy(.17, 1, .45), white(), 160, (d, i) => { d.position.set(2.7 + (i % 40) * .2 + rr(-.03, .03), .09 + (i % 80 > 39 ? .17 : 0), -1.2 + rr(-.08, .08)); d.scale.set(rr(.7, 1.1), rr(.6, .8), 1); d.rotation.y = rr(0, 6); }, ['#8b877f', '#a19c92', '#6f6b64']);
const kayu = matte({ color: 0x6b4a2f }), poles = [3, -7, -17, -27].map((z) => [roadX(z) + 2.55, z]);
const kabel = matte({ color: 0x1d1a1c });
poles.forEach(([x, z], i) => { if (i) { cyl(scene, .07, .1, 5.2, kayu, x, 2.6, z); box(scene, .9, .08, .08, kayu, x, 4.95, z); }
  if (i + 1 < poles.length) for (const o of [-.38, 0, .38]) { const [x2, z2] = poles[i + 1]; const c = new THREE.QuadraticBezierCurve3(V(x + o, 5.02, z), V((x + x2) / 2 + o, 4.35, (z + z2) / 2), V(x2 + o, 5.02, z2)); add(scene, new THREE.TubeGeometry(c, 24, .012, 4), kabel, 0, 0, 0, { cast: false }); } });
cyl(scene, .03, .04, 3.6, matte({ color: 0xd9d9d9 }), -2.55, 1.8, -5.2);
box(scene, .85, .27, .02, matte({ color: 0xd8262c }), -2.1, 3.45, -5.2); box(scene, .85, .27, .02, matte({ color: 0xf4f4f4 }), -2.1, 3.18, -5.2);

// ---------- warung ----------
const w = group(null, 2.65, 0, -6.8, -.3), papan = matte({ map: woodTex('#a8682f') });
box(w, 2.2, .8, .7, papan, 0, .4, .3); for (const x of [-1.05, 1.05]) for (const z of [-.5, .65]) cyl(w, .04, .04, 2.1, papan, x, 1.05, z);
box(w, 2.6, .07, 1.7, matte({ map: genteng('#2f6fb5') }), 0, 2.2, .1, { r: [.17, 0, 0] });
box(w, 1.45, .3, .04, matte({ map: paint(512, 80, (g) => { g.fillStyle = '#f6e7b4'; g.fillRect(0, 0, 512, 80); label(g, 'PAK DARMO', 256, 44, 58, '#3a2416'); }) }), -.45, 1.93, .9);
for (let i = 0; i < 5; i++) { cyl(w, .12, .12, .26, gloss({ color: 0xbfe0e8, transparent: true, opacity: .6 }, 90), -.75 + i * .37, .94, .4); cyl(w, .125, .125, .05, matte({ color: 0xd2402c }), -.75 + i * .37, 1.09, .4); }

// ---------- langit, awan, burung, lampu jalan ----------
const langit = (stops) => paint(8, 512, (g) => fade(g, 0, 0, 0, 512, stops, [0, 0, 8, 512]));
const skyDay = langit([[0, '#4f9fe0'], [.25, '#8fcaf0'], [.42, '#f4ead2'], [1, '#f4ead2']]), skyNight = langit([[0, '#070b22'], [.25, '#17285a'], [.42, '#41528a'], [1, '#41528a']]);
const awan = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }), clouds = group(null);
for (const [x, y, z, s] of [[-18, 24, -90, 1.5], [14, 30, -95, 2], [3, 19, -100, 1], [-30, 34, -95, 1.2]]) for (let i = 0; i < 6; i++) { const m = add(clouds, new THREE.SphereGeometry(1, 20, 14), awan, x + (i - 2.5) * 2.1 * s, y + (i % 2) * .7 * s, z, { cast: false }); m.scale.set(2.3 * s, (i === 2 || i === 3 ? 1.9 : 1.2) * s, 1); }
const birds = group(null); for (const [x, y] of [[-6, 17], [-4.6, 17.7], [-3.4, 16.9], [8, 21]]) for (const s of [-1, 1]) box(birds, .45, .06, .05, kabel, x + s * .2, y, -60, { r: [0, 0, s * .35] });
const stars = group(null); for (let i = 0; i < 160; i++) add(stars, new THREE.SphereGeometry(rr(.07, .16), 5, 4), new THREE.MeshBasicMaterial({ color: 0xfff6d0, fog: false }), rr(-50, 50), rr(14, 62), -105, { cast: false });
add(stars, new THREE.CircleGeometry(2.3, 40), new THREE.MeshBasicMaterial({ color: 0xfdf3c4, fog: false }), -12, 27, -104, { cast: false });
const glowTex = paint(128, 128, (g) => glow(g, 64, 64, 64, '#ffc766', .9));
for (const [x, z] of [[-2.6, -2.4], [roadX(-10) + 2.3, -10], [roadX(-19) - 2.3, -19]]) { cyl(scene, .05, .07, 2.7, kayu, x, 1.35, z); add(scene, new THREE.SphereGeometry(.12, 12, 10), winMat, x, 2.75, z);
  const l = new THREE.PointLight(0xffb457, 0, 9, 1.3); l.position.set(x, 2.6, z + .2); scene.add(l);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false })); sp.position.set(x, 2.75, z + .15); sp.scale.setScalar(1.7); scene.add(sp); lamps.push([l, sp]); }
const porch = [[-4.1, -2.0], [4.3, -8.4]].map(([x, z]) => { const l = new THREE.PointLight(0xffa850, 0, 6, 1.4); l.position.set(x, 1.7, z); scene.add(l); return l; });

function setNight(n) {
  scene.background = n ? skyNight : skyDay; scene.fog = new THREE.Fog(n ? 0x2e3d6e : 0xd6e8dc, n ? 14 : 20, n ? 90 : 120);
  hemi.color.set(n ? 0x7f98d8 : 0xdff0ff); hemi.groundColor.set(n ? 0x2a2a44 : 0x8a7a55); hemi.intensity = n ? .95 : 1.55;
  sun.color.set(n ? 0x8fa8ff : 0xffe2b0); sun.intensity = n ? .7 : 2.1; fill.intensity = n ? .2 : .45;
  winMat.emissiveIntensity = n ? 1 : 0; winMat.color.set(n ? 0x8a5a20 : 0x4a7188);
  for (const [l, sp] of lamps) { l.intensity = n ? 9 : 0; sp.visible = n; }
  porch.forEach((l) => l.intensity = n ? 6 : 0);
  stars.visible = n; clouds.visible = birds.visible = !n;
}
// ---------- sungai + jembatan ----------
const airTex = teksturAir();
flat(60, 2.2, gloss({ map: airTex }, 80, 0x99bbcc), 0, -12.2, .03);
for (const z of [-11.05, -13.35]) scatter(bulat(.5), white(), 90, (d, i) => { d.position.set((i - 45) * .34 + rr(-.1, .1), .04, z + rr(-.08, .08)); d.scale.set(rr(.12, .24), rr(.08, .16), rr(.12, .2)); if (Math.abs(d.position.x - roadX(z)) < 1.8) d.scale.setScalar(0); }, ['#9a958b', '#b3ada1', '#7c776f']);
const jx = roadX(-12.2);
box(scene, 3.5, .14, 2.8, matte({ map: woodTex('#9a6534') }), jx, .08, -12.2);
for (const s of [-1.7, 1.7]) { box(scene, .08, .08, 2.8, bambu, jx + s, .72, -12.2); for (const dz of [-1.3, 0, 1.3]) cyl(scene, .06, .06, .72, bambu, jx + s, .4, -12.2 + dz); }
// ---------- asap ----------
const asap = [[-5, -9.5], [5.4, -16], [-6.5, -24]].flatMap(([x, z]) => [...Array(7)].map((_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex, color: 0xf4efe6, transparent: true, depthWrite: false })); scene.add(s); return { s, x, z, k: i / 7 }; }));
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
const kolam = [[-4.1, -2.1, 3.2], [4.4, -8.5, 3], [-4.4, -8.6, 3], [2.4, -5.6, 3.6], [-2.6, -2.4, 3.4], [roadX(-10) + 2.3, -10, 3.4], [roadX(-19) - 2.3, -19, 3.4]].map(([x, z, s]) =>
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
