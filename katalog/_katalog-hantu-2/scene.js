// @set kampung
// Katalog hantu di set malam. Still: 0.4 (semua), 1.5 2.5 3.5 4.5 (close-up wajah)
const title = el('title', 'HANTU GELOMBANG 2');
const nama = (teks, x, y, z) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: paint(384, 96, (g) => { g.fillStyle = '#fbf0cf'; g.fillRect(0, 0, 384, 96); label(g, teks, 192, 52, 50, '#3a2416'); }), depthTest: false, toneMapped: false })); s.position.set(x, y, z); s.scale.set(.95, .24, 1); s.renderOrder = 10; scene.add(s); return s; };
const DAFTAR = [[sundelbolong, 'sundel bolong', -.95, -3.2], [wewe, 'wewe gombel', 1.0, -3.4], [susterngesot, 'suster ngesot', -.75, 1.6], [banaspati, 'banaspati', .75, 1.8]];
const PAPAN = DAFTAR.map(([, teks, x, z]) => nama(teks, x, .08, z + .25));
window.DUR = 5;
window.renderAt = (t) => {
  mulaiFrame(t, { malam: true });
  cam.position.set(0, 5.4, 9.6); cam.lookAt(0, .7, -.8);
  for (const [h, , x, z] of DAFTAR) h.set(x, 0, z, { t });
  const fokus = t >= 1 && DAFTAR[Math.min(3, Math.floor(t) - 1)];
  for (const p of PAPAN) p.visible = !fokus;
  title.style.display = fokus ? "none" : "";
  if (fokus) { const [h] = fokus, p = h.mesh.position, y = p.y + h.kepala; cam.position.set(p.x, y + .25, p.z + Math.max(1.5, h.kepala * 1.7)); cam.lookAt(p.x, y - .1, p.z); }
  akhirFrame();
};
window.ready = true;
