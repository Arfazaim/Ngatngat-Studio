// ---------- kit grafik: PBR, instancing, pantulan, bloom, berkas cahaya, color grading ----------
// Mati sampai scene memanggil grafik({...}) SEKALI, di luar renderAt. Scene lama tidak berubah.

// 1. procedural instancing: ribuan bilah rumput dari satu geometri, bergoyang kena angin
const anginU = { value: 0 };
let waktuGrafik = 0;
function padangRumput({ n = 4000, x = 0, z = 0, lebar = 4, dalam = 8, tinggi = .22, benih = 71 } = {}) {
  const r = acakDetail(benih), geo = new THREE.PlaneGeometry(.035, 1, 1, 3).translate(0, .5, 0), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - p.getY(i) * .9));  // ujung runcing
  const mat = new THREE.MeshStandardMaterial({ roughness: .85, side: THREE.DoubleSide });
  mat.onBeforeCompile = (s) => { s.uniforms.angin = anginU; s.vertexShader = 'uniform float angin;\n' + s.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\n transformed.x += sin(angin * 2.2 + instanceMatrix[3].x * 2.0 + instanceMatrix[3].z * 1.3) * .16 * position.y * position.y;'); };
  const m = new THREE.InstancedMesh(geo, mat, n), d = new THREE.Object3D(), c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    d.position.set(x + (r() - .5) * lebar, 0, z + (r() - .5) * dalam); d.rotation.set((r() - .5) * .5, r() * 6.283, (r() - .5) * .5); d.scale.set(1, tinggi * (.5 + r()), 1); d.updateMatrix();
    m.setMatrixAt(i, d.matrix); m.setColorAt(i, c.setHSL(.22 + r() * .09, .55, .22 + r() * .2));
  }
  m.receiveShadow = true; scene.add(m); return m;
}

// 2. PBR: peta normal dan kekasaran dihitung dari tekstur warna yang sudah digambar
function petaPBR(tex, kuat = 2.5) {
  const src = tex.image, w = src.width, h = src.height, asal = src.getContext('2d').getImageData(0, 0, w, h).data;
  const t = (x, y) => { const i = (((y + h) % h) * w + ((x + w) % w)) * 4; return (asal[i] * .3 + asal[i + 1] * .6 + asal[i + 2] * .1) / 255; };
  const buat = (isi) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), img = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) img.data.set(isi(x, y), (y * w + x) * 4);
    g.putImageData(img, 0, 0); const k = new THREE.CanvasTexture(c); k.wrapS = tex.wrapS; k.wrapT = tex.wrapT; k.repeat = tex.repeat; k.offset = tex.offset; k.anisotropy = 8; return k; };
  return {
    normalMap: buat((x, y) => { const dx = (t(x - 1, y) - t(x + 1, y)) * kuat, dy = (t(x, y + 1) - t(x, y - 1)) * kuat, l = Math.hypot(dx, dy, 1); return [(dx / l + 1) * 127.5, (dy / l + 1) * 127.5, (1 / l + 1) * 127.5, 255]; }),
    roughnessMap: buat((x, y) => { const v = 255 * (.95 - t(x, y) * .35); return [v, v, v, 255]; }),
  };
}
// ganti semua bahan Lambert bertekstur menjadi bahan PBR
function jadikanPBR(kuat) {
  const peta = new Map(), bahan = new Map();
  scene.traverse((o) => {
    const m = o.material;
    if (!o.isMesh || !m?.isMeshLambertMaterial || !m.map?.image?.getContext) return;
    if (!bahan.has(m)) {
      if (!peta.has(m.map)) peta.set(m.map, petaPBR(m.map, kuat));
      bahan.set(m, new THREE.MeshStandardMaterial({ map: m.map, color: m.color, side: m.side, transparent: m.transparent, alphaTest: m.alphaTest, metalness: 0, ...peta.get(m.map) }));
    }
    o.material = bahan.get(m);
  });
}

// 3. planar reflection: genangan atau permukaan air yang memantulkan adegan
const genanganSemua = [];
function genangan(x, z, lebar, dalam, { kuat = .75, y = .045 } = {}) {
  const shader = {
    uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, waktu: { value: 0 }, kuat: { value: kuat } },
    vertexShader: 'uniform mat4 textureMatrix; varying vec4 vUv; varying vec2 p; void main(){ vUv = textureMatrix * vec4(position,1.0); p = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float waktu, kuat; uniform vec3 color; varying vec4 vUv; varying vec2 p;
      void main(){ vec2 riak = vec2(sin(p.y*70.0 + waktu*2.0), cos(p.x*50.0 + waktu*1.6)) * .004;
        vec3 c = texture2DProj(tDiffuse, vec4(vUv.xy + riak*vUv.w, vUv.zw)).rgb * color;
        float tepi = 1.0 - smoothstep(.55, 1.0, length(p - .5) * 2.0 + sin(atan(p.y-.5, p.x-.5)*7.0)*.08);
        gl_FragColor = vec4(c, tepi * kuat);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  };
  const m = new Reflector(new THREE.PlaneGeometry(lebar, dalam), { textureWidth: 540, textureHeight: 960, color: 0xaab8c8, shader, clipBias: .003 });
  m.material.transparent = true; m.material.depthWrite = false; m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); scene.add(m); genanganSemua.push(m); return m;
}

// 5. volumetric light (tiruan): kerucut cahaya yang memudar di tepi dan ujung
const berkasSemua = [];
function berkas(x, y, z, { warna = 0xffd9a0, radius = 1.1, kuat = .35 } = {}) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(radius, y, 40, 1, true).translate(0, -y / 2, 0), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { warna: { value: new THREE.Color(warna) }, kuat: { value: kuat }, waktu: anginU },
    vertexShader: 'varying vec3 n, v; varying vec2 p; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); n = normalize(normalMatrix * normal); v = -mv.xyz; p = uv; gl_Position = projectionMatrix * mv; }',
    fragmentShader: `uniform vec3 warna; uniform float kuat, waktu; varying vec3 n, v; varying vec2 p;
      void main(){ float tengah = pow(abs(dot(normalize(n), normalize(v))), 2.0); float debu = .85 + .15 * sin(p.x*60.0 + waktu) * sin(p.y*25.0 - waktu*1.7);
        gl_FragColor = vec4(warna, kuat * tengah * smoothstep(0.0, .5, p.y) * debu);
        #include <colorspace_fragment>
      }`,
  }));
  m.position.set(x, y, z); scene.add(m); berkasSemua.push(m); return m;
}

// 4. emissive bloom: benda yang memancar. MeshBasicMaterial polos yang kecil (bola lampu, lampu mobil) otomatis ikut.
const pancar = (o) => { o.userData.pancar = true; return o; };
function lentera(x, y, z, warna = 0xffb347, r = .07) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshBasicMaterial({ color: warna })); m.position.set(x, y, z); scene.add(m); return pancar(m); }

// 6. color grading: [pengali bayangan, pengali terang, saturasi, kontras, vignette]
const GAYA = {
  sore:  [[1.0, .97, 1.04], [1.07, 1.01, .93], 1.12, 1.06, .28],
  malam: [[.86, .95, 1.18], [.95, 1.0, 1.08], .9, 1.1, .45],
  horor: [[.8, .98, .95], [1.05, .98, .9], .68, 1.18, .62],
};

function grafik({ gaya = 'sore', bloom = .7, pbr = true, kuatNormal = 2.5 } = {}) {
  if (pbr) jadikanPBR(kuatNormal);
  const ukuran = renderer.getDrawingBufferSize(new THREE.Vector2());
  const bingkai = new THREE.FramebufferTexture(ukuran.x, ukuran.y);
  const komposer = () => { const c = new EffectComposer(renderer); c.setPixelRatio(1); c.setSize(ukuran.x, ukuran.y); return c; };

  const pijar = komposer(); pijar.renderToScreen = false;
  pijar.addPass(new RenderPass(scene, cam)); pijar.addPass(new UnrealBloomPass(ukuran.clone(), bloom, .45, 0));

  const [bayang, terang, sat, kontras, vinyet] = GAYA[gaya];
  const akhir = komposer();
  akhir.addPass(new TexturePass(bingkai));
  const warnai = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, tPijar: { value: null }, bayang: { value: V(...bayang) }, terang: { value: V(...terang) }, sat: { value: sat }, kontras: { value: kontras }, vinyet: { value: vinyet } },
    vertexShader: 'varying vec2 p; void main(){ p = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse, tPijar; uniform vec3 bayang, terang; uniform float sat, kontras, vinyet; varying vec2 p;
      void main(){ vec3 c = texture2D(tDiffuse, p).rgb + pow(max(texture2D(tPijar, p).rgb, 0.0), vec3(.4545));
        float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat); c *= mix(bayang, terang, smoothstep(.1, .85, l)); c = (c - .5) * kontras + .5;
        c *= 1.0 - vinyet * smoothstep(.3, .85, length((p - .5) * vec2(.9, 1.0)));
        gl_FragColor = vec4(c, 1.0); }`,
  });
  warnai.uniforms.tPijar.value = pijar.readBuffer.texture;  // diisi sesudahnya: ShaderPass menyalin uniform, tekstur render target tidak bisa disalin
  akhir.addPass(warnai);

  // hanya benda kecil yang otomatis memancar, supaya langit dan bulan tidak membanjiri layar
  const kecil = (o) => { o.geometry.boundingSphere || o.geometry.computeBoundingSphere(); return o.geometry.boundingSphere.radius < .35; };
  // untuk lintasan bloom, semua yang tidak memancar dicat hitam (tetap menutupi cahaya di belakangnya)
  const hitam = new Map(), hitamkan = (m) => { if (!hitam.has(m)) hitam.set(m, new THREE.MeshBasicMaterial({ color: 0, map: m.alphaTest ? m.map : null, alphaTest: m.alphaTest, side: m.side, fog: false })); return hitam.get(m); };
  akhirFrame = ((lama) => () => {
    const t = waktuGrafik;
    anginU.value = t; for (const g of genanganSemua) g.material.uniforms.waktu.value = t;
    lama();
    renderer.copyFramebufferToTexture(bingkai);
    const balik = [], latar = scene.background, kabut = scene.fog;
    scene.background = null;
    const warnaLama = renderer.getClearColor(new THREE.Color()), alfaLama = renderer.getClearAlpha(); renderer.setClearColor(0, 1);  // langit tidak ikut memancar
    scene.traverse((o) => {
      if (!o.visible || !(o.isMesh || o.isSprite || o.isPoints || o.isLine)) return;
      const m = o.material;
      if (o.userData.pancar || (o.isMesh && !o.isInstancedMesh && m.isMeshBasicMaterial && !m.map && !m.transparent && kecil(o))) return;
      if (o.isMesh && !m.transparent && !genanganSemua.includes(o) && !Array.isArray(m)) { balik.push([o, 'material', m]); o.material = hitamkan(m); }
      else { balik.push([o, 'visible', true]); o.visible = false; }
    });
    pijar.render();
    for (const [o, k, v] of balik) o[k] = v;
    scene.background = latar; scene.fog = kabut; renderer.setClearColor(warnaLama, alfaLama);
    akhir.render();
  })(akhirFrame);
}
// waktu frame terakhir, diambil dari mulaiFrame
mulaiFrame = ((lama) => (t, o) => { waktuGrafik = t; lama(t, o); })(mulaiFrame);
