// ================= DEMO: ALAM HD + KARAKTER 2D NGAT NGAT =================
// Demonstrates terraced hillside terrain, InstancedMesh forest/grass/rocks,
// banana trees, catenary power lines, clouds, smoke, birds, gentle breeze,
// continuous eased camera motion, and crisp 768x1024 2D drawStick characters.

const DUR = 8.0;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const cam = new THREE.PerspectiveCamera(38, W / H, 0.2, 160);

// Warm bright morning-to-golden-day gradient sky + soft atmospheric haze!
const skyTex = paint(32, 256, (g, w, h) => {
  const G = g.createLinearGradient(0, 0, 0, h);
  G.addColorStop(0.0, '#4d9ee0');
  G.addColorStop(0.38, '#8ec9f0');
  G.addColorStop(0.72, '#d2eaf8');
  G.addColorStop(1.0, '#f4ebd4');
  g.fillStyle = G;
  g.fillRect(0, 0, w, h);
});
scene.background = skyTex;
scene.fog = new THREE.FogExp2(0xd2e6ef, 0.016);

hemi.color.set(0xebf6ff);
hemi.groundColor.set(0x88965d);
hemi.intensity = 1.55;
sun.color.set(0xfff0c8);
sun.intensity = 2.15;
sun.position.set(10, 14, 9);
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -16; sun.shadow.camera.right = 16;
sun.shadow.camera.top = 14; sun.shadow.camera.bottom = -10;
fill.intensity = 0.55;

// ---------- helper height function for terraced hillside ----------
function groundY(x, z) {
  if (z > -2.5) return 0;
  const dist = -2.5 - z;
  // Soft terraced rise: tier 1 around z=-3.5..-8.5, tier 2 z=-9.5..-16, rolling hills beyond!
  const t1 = smooth(0.0, 2.2, dist) * 1.15;
  const t2 = smooth(6.2, 9.2, dist) * 1.55;
  const hill = smooth(11.0, 32.0, dist) * 7.5 + Math.sin(x * 0.14 + z * 0.09) * smooth(10, 22, dist) * 1.6;
  return t1 + t2 + hill;
}

// ---------- contoured terrain + dirt road with wheel ruts ----------
const grassTex = paint(512, 512, (g, w, h) => {
  g.fillStyle = '#5c8f3b'; g.fillRect(0, 0, w, h);
  mottle(g, w, h, 0.18, 36, 36, 11);
  mottle(g, w, h, 0.14, 8, 8, 12);
}, { repeat: [14, 14] });
const tGeo = new THREE.PlaneGeometry(80, 72, 64, 60);
tGeo.rotateX(-Math.PI / 2);
const tp = tGeo.attributes.position;
for (let i = 0; i < tp.count; i++) {
  const x = tp.getX(i), z = tp.getZ(i) - 18;
  tp.setZ(i, z);
  tp.setY(i, groundY(x, z));
}
tGeo.computeVertexNormals();
const terrain = new THREE.Mesh(tGeo, matte({ map: grassTex }));
terrain.receiveShadow = true;
scene.add(terrain);

// Curved dirt road with tire ruts winding along foreground
const roadTex = paint(256, 256, (g, w, h) => {
  g.fillStyle = '#b99667'; g.fillRect(0, 0, w, h);
  mottle(g, w, h, 0.16, 26, 26, 21);
  // Subtle wheel ruts
  g.fillStyle = 'rgba(110, 78, 42, 0.28)';
  g.fillRect(52, 0, 28, h);
  g.fillRect(176, 0, 28, h);
  g.fillStyle = 'rgba(92, 130, 56, 0.35)';
  g.fillRect(0, 0, 18, h);
  g.fillRect(w - 18, 0, 18, h);
}, { repeat: [1, 8] });
const roadMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 28), matte({ map: roadTex }));
roadMesh.rotation.set(-Math.PI / 2, 0, -Math.PI / 2);
roadMesh.position.set(0, 0.025, 0.25);
roadMesh.receiveShadow = true;
scene.add(roadMesh);

// Stone retaining wall (dinding batu kali) & stone steps up to Tier 1!
const stoneMat = matte({ color: 0x6f757a });
const stoneInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.28, 1), stoneMat, 140);
stoneInst.castShadow = true; stoneInst.receiveShadow = true;
const dm = new THREE.Object3D();
let sIdx = 0;
for (let row = 0; row < 3; row++) {
  for (let x = -11.5; x <= 11.5 && sIdx < 140; x += 0.52) {
    if (Math.abs(x - 0.1) < 1.05) continue; // gap for stone steps!
    dm.position.set(x + rr(-0.08, 0.08), 0.22 + row * 0.30, -3.15 + row * 0.14 + rr(-0.05, 0.05));
    dm.scale.set(rr(1.0, 1.4), rr(0.65, 0.9), rr(0.7, 1.0));
    dm.rotation.set(rr(0, 3), rr(0, 3), rr(0, 3));
    dm.updateMatrix();
    stoneInst.setMatrixAt(sIdx++, dm.matrix);
  }
}
stoneInst.count = sIdx;
scene.add(stoneInst);

// Stone stairs climbing from road up to hillside houses
for (let i = 0; i < 6; i++) {
  const stepZ = -2.2 - i * 0.42;
  const stepY = 0.08 + i * 0.19;
  rbox(scene, 1.85, 0.14, 0.42, 0.03, matte({ color: 0x8e9296 }), 0.1, stepY, stepZ);
}

// ---------- pastel kampung houses with glowing warm windows on terraced levels ----------
function roof(p, w, d, y, col) {
  const t = paint(128, 128, (g) => {
    g.fillStyle = col; g.fillRect(0, 0, 128, 128);
    for (let x = 0; x < 128; x += 16) { g.fillStyle = tone(col, 0.7); g.fillRect(x, 0, 4, 128); }
    for (let y2 = 0; y2 < 128; y2 += 32) { g.fillStyle = tone(col, 0.8); g.fillRect(0, y2, 128, 3); }
    mottle(g, 128, 128, 0.14, 20, 20, 9);
  });
  for (const s of [-1, 1]) rbox(p, w + 0.45, 0.09, d * 0.64, 0.03, matte({ map: t }), 0, y + 0.28, s * d * 0.27, { r: [s * 0.42, 0, 0] });
}
function house(x, z, wallCol, roofCol, w = 2.6, sc = 1) {
  const g = group(null, x, groundY(x, z) - 0.05, z);
  g.scale.setScalar(sc);
  const front = paint(256, 192, (c) => {
    c.fillStyle = wallCol; c.fillRect(0, 0, 256, 192); mottle(c, 256, 192, 0.09, 40, 40, 11);
    c.fillStyle = '#eee1c5'; c.fillRect(30, 58, 66, 134); panel(c, 36, 64, 54, 128, '#7a4a28', 6);
    for (const wx of [128, 184]) {
      c.fillStyle = '#eee1c5'; c.fillRect(wx, 66, 48, 62);
      c.fillStyle = '#ffe59c'; c.fillRect(wx + 6, 72, 36, 50); // warm lit glass!
      c.fillStyle = '#eee1c5'; c.fillRect(wx + 22, 72, 4, 50);
    }
    darkEdges(c, 256, 192, 0.22, 0.06);
  });
  const s = matte({ color: new THREE.Color(wallCol).multiplyScalar(0.86) });
  box(g, w, 1.9, 1.65, [s, s, s, s, matte({ map: front }), s], 0, 0.95, 0);
  roof(g, w, 1.95, 1.9, roofCol);
  blob(g, w + 1.1, 2.7, 0, 0.1, 0.42);
  return g;
}
house(-4.4, -6.2, '#e8b8a4', '#a8462e');
house(-1.2, -6.5, '#a8d1a4', '#8d3b2c');
house(2.8, -6.2, '#f0d88d', '#9c4a30');
house(6.4, -6.4, '#a6c6e0', '#7d3a2c');
// Upper terrace houses!
house(-3.2, -13.2, '#d8c2a8', '#993d28', 2.6, 0.96);
house(0.8, -13.8, '#b5d4c2', '#8a3525', 2.8, 0.96);
house(5.0, -13.0, '#e8c4d0', '#a8462e', 2.6, 0.96);

// Warung wooden counter & blue tarp awning (left midground!)
const warung = group(null, -2.55, 0, -1.65, 0.12);
const terpal = matte({ map: paint(128, 128, (g) => {
  g.fillStyle = '#1f6fd1'; g.fillRect(0, 0, 128, 128);
  mottle(g, 128, 128, 0.18, 26, 8, 13);
  for (let x = 0; x < 128; x += 32) { g.fillStyle = 'rgba(255,255,255,0.14)'; g.fillRect(x, 0, 5, 128); }
}), side: THREE.DoubleSide });
rbox(warung, 2.7, 0.06, 1.65, 0.02, terpal, 0, 2.15, 0, { r: [0.16, 0, 0] });
for (const x of [-1.25, 1.25]) for (const z of [-0.68, 0.68]) cyl(warung, 0.03, 0.03, z > 0 ? 2.02 : 2.26, matte({ color: 0x80868e }), x, z > 0 ? 1.01 : 1.13, z);
counter(warung, 2.2, -1.1, 0.32);
box(warung, 2.7, 0.28, 0.03, matte({ map: paint(512, 56, (g) => {
  g.fillStyle = '#1a5cb0'; g.fillRect(0, 0, 512, 56);
  g.font = '700 32px Poppins'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#fff6d8'; g.fillText('WARUNG PAK DARMO', 256, 30);
}) }), 0, 1.96, 0.84);
blob(warung, 3.2, 2.2, 0, 0, 0.4);

// ---------- HD INSTANCED NATURE (Forest, Grass Tufts, Bushes, Banana Trees) ----------
// 1. Distant layered hillside forest via InstancedMesh (~180 canopy mounds + trunks!)
const canopyGeo = new THREE.IcosahedronGeometry(1.15, 2);
const canopyMat = matte({ color: 0x52803a });
const forestCanopy = new THREE.InstancedMesh(canopyGeo, canopyMat, 190);
const forestTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.14, 0.22, 2.2, 7), matte({ color: 0x5f4025 }), 190);
const fCol = new THREE.Color();
const fPalette = [0x3d6e2c, 0x4c8032, 0x5a8e3a, 0x356124, 0x679941];
for (let i = 0; i < 190; i++) {
  const fx = rr(-26, 26);
  const fz = rr(-34, -15.5);
  const fy = groundY(fx, fz);
  const s = rr(0.95, 1.75);
  dm.position.set(fx, fy + 1.1 * s, fz);
  dm.scale.set(0.7 * s, s, 0.7 * s);
  dm.rotation.set(0, rr(0, 6.28), 0);
  dm.updateMatrix();
  forestTrunks.setMatrixAt(i, dm.matrix);

  dm.position.set(fx, fy + 2.35 * s, fz);
  dm.scale.set(s * rr(0.95, 1.25), s * rr(0.78, 1.05), s * rr(0.95, 1.2));
  dm.rotation.set(rr(-0.2, 0.2), rr(0, 6.28), rr(-0.2, 0.2));
  dm.updateMatrix();
  forestCanopy.setMatrixAt(i, dm.matrix);
  fCol.setHex(fPalette[i % fPalette.length]).multiplyScalar(rr(0.88, 1.12));
  forestCanopy.setColorAt(i, fCol);
}
forestCanopy.instanceColor.needsUpdate = true;
scene.add(forestTrunks, forestCanopy);

// 2. Hero painted leafTex Sims trees framing the kampung!
tree(-6.4, -4.6, 1.22);
tree(5.8, -3.4, 1.26);
tree(0.2, -9.8, 1.38);
tree(-7.8, -10.5, 1.45);
tree(8.8, -9.5, 1.42);

// 3. Curved Banana Trees (pohon pisang) with swaying leaves!
const bananaLeaves = [];
const bananaMat = matte({ color: 0x5c9b30, side: THREE.DoubleSide });
function bananaTree(x, z, sc = 1) {
  const g = group(null, x, groundY(x, z), z);
  g.scale.setScalar(sc);
  cyl(g, 0.09, 0.14, 1.75, matte({ color: 0x6b8c42 }), 0, 0.88, 0, { n: 8 });
  for (let i = 0; i < 6; i++) {
    const yaw = (i / 6) * Math.PI * 2 + rr(-0.2, 0.2);
    const pivot = group(g, 0, 1.72, 0, yaw);
    const leaf = add(pivot, new THREE.PlaneGeometry(0.42, 1.65, 2, 6), bananaMat, 0, 0.18, 0.78, { r: [1.18, 0, 0] });
    const lp = leaf.geometry.attributes.position;
    for (let k = 0; k < lp.count; k++) {
      const ly = lp.getY(k);
      lp.setZ(k, lp.getZ(k) - Math.pow((ly + 0.82) * 0.55, 2) * 0.36);
    }
    leaf.geometry.computeVertexNormals();
    bananaLeaves.push({ pivot, baseRx: 0.0, phase: rr(0, 6.28) });
  }
  blob(g, 1.9, 1.9, 0, 0, 0.42);
}
bananaTree(3.2, -2.1, 1.05);
bananaTree(-5.2, -2.4, 0.96);
bananaTree(4.6, -9.4, 1.12);

// 4. Hundreds of fine swaying grass tufts off the dirt road (InstancedMesh!)
const grassBladeGeo = new THREE.ConeGeometry(0.032, 0.17, 4);
grassBladeGeo.translate(0, 0.085, 0);
const grassMat = matte({ color: 0x6ba638 });
const GRASS_N = 480;
const grassInst = new THREE.InstancedMesh(grassBladeGeo, grassMat, GRASS_N);
const grassMeta = [];
let gIdx = 0;
for (let i = 0; i < GRASS_N; i++) {
  const gx = rr(-11.5, 11.5);
  const gz = rr(-12.0, -2.0); // keep foreground road completely clean!
  if (Math.abs(gx - 0.1) < 1.25 && gz > -5.2) continue; // keep stone stairs clear!
  if (gx < -1.0 && gx > -4.2 && gz > -2.8 && gz < -0.6) continue; // keep warung floor clear
  const gy = groundY(gx, gz);
  const sc = rr(0.75, 1.35);
  grassMeta.push({ x: gx, y: gy, z: gz, s: sc, ph: rr(0, 6.28) });
  dm.position.set(gx, gy, gz);
  dm.scale.set(sc, sc, sc);
  dm.rotation.set(0, rr(0, 6.28), 0);
  dm.updateMatrix();
  grassInst.setMatrixAt(gIdx++, dm.matrix);
}
grassInst.count = gIdx;
scene.add(grassInst);

// 5. Utility poles & catenary sagging power lines!
const poleMat = matte({ color: 0x523b28 });
const wireMat = new THREE.MeshBasicMaterial({ color: 0x202228 });
const poleCoords = [[-5.6, -1.6], [0.85, -1.95], [6.4, -1.7]];
for (const [px, pz] of poleCoords) {
  const py = groundY(px, pz);
  cyl(scene, 0.055, 0.075, 4.4, poleMat, px, py + 2.2, pz, { n: 8 });
  box(scene, 0.95, 0.07, 0.07, poleMat, px, py + 4.1, pz);
}
for (let i = 0; i < poleCoords.length - 1; i++) {
  const [x0, z0] = poleCoords[i], [x1, z1] = poleCoords[i + 1];
  for (const off of [-0.36, 0.36]) {
    const p0 = V(x0, groundY(x0, z0) + 4.12, z0 + off);
    const p2 = V(x1, groundY(x1, z1) + 4.12, z1 + off);
    const mid = V((x0 + x1) * 0.5, Math.min(p0.y, p2.y) - 0.58, (z0 + z1) * 0.5 + off);
    const curve = new THREE.CatmullRomCurve3([p0, mid, p2]);
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.014, 5, false), wireMat));
  }
}

// 6. Puffy drifting clouds, chimney smoke, & distant gliding birds!
const clouds = [];
const cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x9abbd6, emissiveIntensity: 0.25 });
for (let i = 0; i < 6; i++) {
  const cg = group(null, -18 + i * 7.8, 10.2 + rr(-0.8, 1.8), -30 + rr(-4, 4));
  for (let p = 0; p < 4; p++) {
    add(cg, new THREE.SphereGeometry(rr(1.3, 2.2), 12, 10), cloudMat, (p - 1.5) * 1.4, rr(-0.2, 0.5), rr(-0.4, 0.4), { cast: false, recv: false });
  }
  clouds.push({ g: cg, x0: cg.position.x, spd: rr(0.18, 0.32) });
}

const smokePuffs = [...Array(7)].map(() => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: softTex, color: 0xf4f0ea, transparent: true, depthWrite: false }));
  scene.add(m);
  return m;
});

const birds = [...Array(6)].map((_, i) => {
  const bg = group(null, -6 + i * 1.6, 8.8 + rr(-0.8, 1.4), -22 + rr(-3, 2));
  const wingGeo = new THREE.BoxGeometry(0.32, 0.03, 0.12);
  const wL = add(bg, wingGeo, wireMat, -0.16, 0, 0, { cast: false, recv: false });
  const wR = add(bg, wingGeo, wireMat, 0.16, 0, 0, { cast: false, recv: false });
  return { bg, wL, wR, x0: bg.position.x, ph: i * 1.1 };
});

// ---------- 2D NGAT NGAT CHARACTERS (Crisp 768x1024 drawStick!) ----------
const CW = 768, CHH = 1024, S = 720, FY = 960;
function checker(g, x, y, w, h) {
  g.fillStyle = '#2f8a4c'; g.fillRect(x, y, w, h);
  g.fillStyle = 'rgba(10,50,25,0.55)';
  for (let i = x; i < x + w; i += 0.055) g.fillRect(i, y, 0.018, h);
  for (let j = y; j < y + h; j += 0.055) g.fillRect(x, j, w, 0.018);
  g.fillStyle = 'rgba(240,235,160,0.55)';
  for (let i = x + 0.036; i < x + w; i += 0.055) g.fillRect(i, y, 0.005, h);
}
const COSTUME = {
  raka: { base: { cols: ['#e9e4d8', '#e9e4d8'], hat: 'none', belt: false }, over(g) {
    g.save(); g.beginPath(); g.moveTo(-0.125, -0.345); g.lineTo(0.125, -0.345); g.lineTo(0.15, -0.07); g.lineTo(-0.15, -0.07); g.closePath();
    g.save(); g.clip(); checker(g, -0.16, -0.35, 0.32, 0.3); g.restore(); fillStroke(g, null, 0.017); g.restore();
    g.save(); g.translate(0.015, -0.925); g.rotate(0.2); g.beginPath();
    g.moveTo(-0.135, 0.035); g.lineTo(-0.115, -0.075); g.quadraticCurveTo(0, -0.105, 0.115, -0.075); g.lineTo(0.135, 0.035); g.quadraticCurveTo(0, 0, -0.135, 0.035); g.closePath();
    fillStroke(g, '#1c1a20', 0.017); g.restore();
  } },
  sri: { base: { cols: ['#d93a35', '#d93a35'], hat: 'none', belt: false }, over(g) {
    g.beginPath(); g.moveTo(-0.12, -0.36); g.lineTo(0.12, -0.36); g.lineTo(0.19, -0.13); g.quadraticCurveTo(0, -0.09, -0.19, -0.13); g.closePath(); fillStroke(g, '#d93a35', 0.017);
    for (const [x, y] of [[-0.07, -0.55], [0.06, -0.48], [-0.04, -0.4], [0.08, -0.3], [-0.11, -0.22], [0.02, -0.19], [0.13, -0.17]]) {
      for (let i = 0; i < 5; i++) { circle(g, x + Math.cos(i * 1.257) * 0.016, y + Math.sin(i * 1.257) * 0.016, 0.012); g.fillStyle = '#fff1e6'; g.fill(); }
      circle(g, x, y, 0.009); g.fillStyle = '#f2b52a'; g.fill();
    }
    g.beginPath(); g.arc(0, -0.765, 0.196, Math.PI * 1.08, Math.PI * 1.92); g.quadraticCurveTo(0, -0.9, -0.19, -0.812); g.closePath(); fillStroke(g, '#2b1d1a', 0.015);
    for (const [x, y, a] of [[-0.12, -0.935, -0.5], [0, -0.972, 0], [0.12, -0.935, 0.5]]) {
      g.save(); g.translate(x, y); g.rotate(a); rrect(g, -0.055, -0.032, 0.11, 0.064, 0.03); fillStroke(g, '#f48fb1', 0.013);
      line(g, -0.018, -0.032, -0.018, 0.032, 0.008); line(g, 0.018, -0.032, 0.018, 0.032, 0.008); g.restore();
    }
  } },
  darmo: { base: { cols: ['#f7f7f2', '#f7f7f2'], hat: 'none', belt: true }, over(g) {
    for (const s of [-1, 1]) {
      line(g, s * 0.115, -0.6, s * 0.085, -0.53, 0.03, HEAD);
      g.beginPath(); g.moveTo(0, -0.718); g.quadraticCurveTo(s * 0.06, -0.745, s * 0.13, -0.68); g.quadraticCurveTo(s * 0.07, -0.668, 0, -0.695); g.closePath();
      fillStroke(g, '#231815', 0.011);
      g.beginPath(); g.ellipse(s * 0.17, -0.82, 0.028, 0.07, s * -0.35, 0, TAU); g.fillStyle = '#231815'; g.fill();
    }
  } },
};
function makeChar(kind, height = 1.56) {
  const cv = document.createElement('canvas'); cv.width = CW; cv.height = CHH; const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const u = height / S, geo = new THREE.PlaneGeometry(CW * u, CHH * u); geo.translate(0, (FY - CHH / 2) * u, 0);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, color: 0xfff8eb, alphaTest: 0.5, side: THREE.DoubleSide }));
  mesh.castShadow = true; mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
  scene.add(mesh); const shade = blob(scene, 0.9, 0.45, 0, 0, 0.5);
  const c = COSTUME[kind];
  return { mesh, shade,
    set(x, y, z, o = {}) {
      mesh.visible = shade.visible = true; mesh.position.set(x, y, z); shade.position.set(x, y + 0.012, z);
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CHH);
      drawStick(g, { ...c.base, x: CW / 2, y: FY, s: S, shadow: false, ...o });
      g.save(); g.translate(CW / 2, FY); g.scale(S, S); c.over(g); g.restore();
      tex.needsUpdate = true;
    } };
}
const raka = makeChar('raka', 1.56), sri = makeChar('sri', 1.50), darmo = makeChar('darmo', 1.62);
function makeOyen() {
  const cv = document.createElement('canvas'); cv.width = 384; cv.height = 320; const g = cv.getContext('2d');
  g.translate(192, 300); g.lineJoin = g.lineCap = 'round';
  g.beginPath(); g.moveTo(70, -60); g.quadraticCurveTo(160, -70, 130, -180); g.lineWidth = 46; g.strokeStyle = INK; g.stroke(); g.lineWidth = 30; g.strokeStyle = '#f29232'; g.stroke();
  ellipse(g, 15, -70, 88, 68); fillStroke(g, '#f29232', 9);
  for (const x of [-35, 30]) { ellipse(g, x, -10, 26, 17); fillStroke(g, '#fbe3c0', 9); }
  const ear = (pts) => { g.beginPath(); g.moveTo(...pts[0]); pts.slice(1).forEach(p => g.lineTo(...p)); g.closePath(); fillStroke(g, '#f29232', 9); };
  ear([[-115, -190], [-108, -272], [-62, -228]]); ear([[-5, -228], [42, -272], [46, -188]]);
  circle(g, -33, -165, 80); fillStroke(g, '#f29232', 9);
  for (const x of [-62, -4]) { ellipse(g, x, -175, 11, 15); g.fillStyle = INK; g.fill(); circle(g, x - 4, -181, 4); g.fillStyle = '#fff'; g.fill(); }
  ellipse(g, -33, -138, 30, 20); g.fillStyle = '#fbe3c0'; g.fill(); circle(g, -33, -148, 7); g.fillStyle = '#d9607a'; g.fill();
  for (const s of [-1, 1]) for (const d of [-6, 10]) line(g, -33 + s * 32, -140 + d * 0.4, -33 + s * 100, -142 + d, 4);
  for (const x of [-55, -33, -11]) line(g, x, -240, x, -218, 8, '#c4661a');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(0.62, 0.52); geo.translate(0, 0.23, 0);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, color: 0xfff8eb, alphaTest: 0.5, side: THREE.DoubleSide }));
  mesh.castShadow = true; mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
  scene.add(mesh); const shade = blob(scene, 0.55, 0.3, 0, 0, 0.5);
  return { mesh, shade, set(x, y, z) { mesh.visible = shade.visible = true; mesh.position.set(x, y, z); shade.position.set(x, y + 0.012, z); } };
}
const oyen = makeOyen();
const chars = [raka, sri, darmo, oyen];

// ---------- Depth-Aware DoF (razor-sharp 2D edges, soft bokeh hills!) ----------
const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(W, H) });
const dofMat = new THREE.ShaderMaterial({
  uniforms: { col: { value: rt.texture }, dep: { value: rt.depthTexture }, focus: { value: 5.5 }, amount: { value: 11 }, near: { value: cam.near }, far: { value: cam.far } },
  vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }',
  fragmentShader: `uniform sampler2D col, dep; uniform float focus, amount, near, far; varying vec2 v;
    float dist(vec2 p){ float d = texture2D(dep, p).x; return near * far / (far - d * (far - near)); }
    float coc(float z){ return clamp((abs(z - focus) - focus * .16) / (focus * 1.1), 0., 1.) * amount; }
    void main(){ float z = dist(v), r = coc(z); vec3 sum = texture2D(col, v).rgb; float n = 1.;
      for (int i = 1; i < 24; i++) { float a = float(i) * 2.39996, k = sqrt(float(i) / 24.) * r; vec2 p = v + vec2(cos(a), sin(a)) * k / vec2(${W}., ${H}.);
        float zs = dist(p), rs = zs > z ? min(coc(zs), r) : coc(zs); float w = smoothstep(k - 1.5, k + .5, rs); sum += texture2D(col, p).rgb * w; n += w; }
      gl_FragColor = vec4(sum / n, 1.);
      #include <colorspace_fragment>
    }`,
});
const quad = new THREE.Scene(); quad.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), dofMat));
const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

const title = el('title', 'DEMO ALAM HD'), sub = el('sub', '');
const blink = (t, o = 0) => ((t + o) % 2.7) < 0.11 ? 1 : 0;

function renderAt(t) {
  // Continuous smooth eased camera sweeping from wide elevated hillside establishing -> low medium hero shot!
  const k = smooth(0, 1, t / DUR);
  const p0 = V(-1.5, 3.65, 12.0), p1 = V(0.35, 1.25, 5.75);
  const l0 = V(0.2, 2.0, -5.8), l1 = V(-0.05, 1.02, -0.35);
  cam.position.lerpVectors(p0, p1, k);
  cam.lookAt(l0.clone().lerp(l1, k));
  cam.updateMatrixWorld();
  dofMat.uniforms.focus.value = cam.position.distanceTo(V(-0.05, 1.05, 0.35));

  // Secondary motion: gentle breeze in banana leaves & grass tufts!
  for (const b of bananaLeaves) {
    b.pivot.rotation.z = Math.sin(t * 2.1 + b.phase) * 0.055;
    b.pivot.rotation.x = Math.cos(t * 1.6 + b.phase) * 0.03;
  }
  for (let i = 0; i < grassMeta.length; i++) {
    const gm = grassMeta[i];
    dm.position.set(gm.x, gm.y, gm.z);
    dm.scale.set(gm.s, gm.s, gm.s);
    dm.rotation.set(Math.sin(t * 2.4 + gm.ph) * 0.08, gm.ph, Math.cos(t * 2.0 + gm.ph) * 0.06);
    dm.updateMatrix();
    grassInst.setMatrixAt(i, dm.matrix);
  }
  grassInst.instanceMatrix.needsUpdate = true;

  // Clouds, smoke, birds
  for (const c of clouds) c.g.position.x = c.x0 + t * c.spd * 2.2;
  for (let i = 0; i < smokePuffs.length; i++) {
    const m = smokePuffs[i], u = (t * 0.42 + i / smokePuffs.length) % 1;
    m.position.set(-0.6 + Math.sin(t * 1.5 + i) * 0.25 + u * 0.6, groundY(-1.2, -6.5) + 2.55 + u * 2.4, -6.8);
    m.scale.setScalar(0.35 + u * 1.25);
    m.material.opacity = 0.42 * (1 - u) * Math.min(1, u * 4);
    m.lookAt(cam.position);
  }
  for (const b of birds) {
    b.bg.position.x = b.x0 + t * 1.15;
    const flap = Math.sin(t * 9 + b.ph) * 0.55;
    b.wL.rotation.z = flap;
    b.wR.rotation.z = -flap;
  }

  // Crisp 2D characters: smooth breathing bob, natural blinks, waving & simulated lip-sync!
  const talkR = Math.sin(t * 14) > 0.15 ? 'o' : 'grin';
  raka.set(-0.08 + Math.sin(t * 0.9) * 0.04, 0, 0.35, {
    t, bob: Math.sin(t * 3.1) * 0.008, headTilt: Math.sin(t * 1.8) * 0.05,
    arms: { L: [0.32, -0.15], R: [2.05 + Math.sin(t * 5.2) * 0.32, 0.35] },
    face: { blink: blink(t, 0.2), eyes: 'happy', mouth: t > 2.2 && t < 5.5 ? talkR : 'smile' },
  });
  darmo.set(-1.35, 0, -0.45, {
    t, bob: Math.sin(t * 2.7 + 1) * 0.007,
    arms: { L: [0.3, -0.12], R: [0.95, -2.0] },
    face: { blink: blink(t, 1.3), mouth: 'smile', look: [0.6, 0] },
  });
  sri.set(1.18, 0, -0.25, {
    t, bob: Math.sin(t * 3.4 + 2) * 0.008, headTilt: Math.sin(t * 1.4 + 1) * 0.04,
    arms: { L: [0.9, -2.1], R: [0.32, -0.12] },
    face: { blink: blink(t, 2.0), eyes: 'smug', mouth: 'smirk', look: [-0.6, 0] },
  });
  oyen.set(0.55, Math.abs(Math.sin(t * 6.5)) * (t > 4.5 && t < 5.6 ? 0.14 : 0.0), 0.72);
  chars.forEach(c => { c.mesh.rotation.y = Math.atan2(cam.position.x - c.mesh.position.x, cam.position.z - c.mesh.position.z); });

  const lineTxt = t < 2.8 ? 'Alam HD + bukit berundak (InstancedMesh)' : (t < 5.6 ? 'Pohon pisang, rumput, asap & burung bergerak' : 'Karakter 2D drawStick tetap tajam & hidup!');
  show(sub, true); sub.innerHTML = `<span>${lineTxt}</span>`;

  renderer.setRenderTarget(rt); renderer.render(scene, cam);
  renderer.setRenderTarget(null); renderer.render(quad, quadCam);
}

window.renderAt = renderAt;
window.DUR = DUR;
window.ready = true;
