// ---------- efek horor: kabutTebal(t) | kedip(t) | bayangan(k) ----------
// Panggil di antara mulaiFrame dan akhirFrame (sesudah lokasi()). Hilang sendiri di frame berikutnya.
const gelap = document.createElement('div'); gelap.style.cssText = 'position:absolute;inset:0;background:#02030a;opacity:0';
document.getElementById('ui').prepend(gelap);  // di bawah judul & subtitle

const kabutSp = [...Array(16)].map((_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex, color: 0xb9c8ec, transparent: true, depthWrite: false })); s.visible = false; scene.add(s); return { s, i }; });
function kabutTebal(t, tebal = 1) {
  for (const { s, i } of kabutSp) {
    s.visible = true; s.position.set(((i * 2.3 + t * (.35 + (i % 3) * .15)) % 12) - 6, .62 + (i % 4) * .1, 2 - (i % 8) * 1.3);
    s.scale.set(4.2, 1.15, 1); s.material.opacity = Math.min(.6, .26 * tebal);
  }
}

// lampu dan seluruh gambar meredup tersendat (deterministik dari t)
const lampuLokasi = Object.values(LOKASI).flatMap(({ g }) => g.children.filter((o) => o.isLight).map((l) => (l.userData.asal = l.intensity, l)));
function kedip(t, kuat = 1) {
  const n = Math.sin(Math.floor(t * 14) * 78.233) * 43758.5453, acak = n - Math.floor(n);
  const redup = acak > .62 ? kuat * (acak > .85 ? 1 : .55) : 0;
  gelap.style.opacity = redup * .75;
  for (const l of [...lampuLokasi, ...porch, ...lamps.map(([l]) => l)]) l.intensity *= 1 - redup;
}

// siluet melintas cepat; k 0..1 = posisi dari kiri ke kanan
const siluet = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, opacity: .8, map: paint(256, 512, (g) => {
  g.filter = 'blur(9px)'; g.fillStyle = '#000';
  g.fill(new Path2D('M128 40 C175 40 190 90 175 135 C215 165 225 300 235 480 L190 440 L165 495 L128 450 L95 500 L75 440 L25 475 C35 300 45 170 82 135 C66 90 82 40 128 40 Z'));
}) }));
siluet.visible = false; scene.add(siluet);
function bayangan(k, z = -3, tinggi = 2.3) {
  if (k <= 0 || k >= 1) return;
  siluet.visible = true; siluet.position.set(-4 + k * 8, tinggi / 2 + Math.sin(k * 9) * .06, z); siluet.scale.set(tinggi / 2, tinggi, 1);
}

const cahayaEfek = cahaya;
cahaya = (n) => {
  gelap.style.opacity = 0; siluet.visible = false; for (const { s } of kabutSp) s.visible = false;
  for (const l of lampuLokasi) l.intensity = l.userData.asal;
  cahayaEfek(n);
};
