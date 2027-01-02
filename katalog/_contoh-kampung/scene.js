// @set kampung
// Contoh episode di set kampung. Salin folder ini, lalu ubah DUR, karakter, kamera, dan SUBS.
const title = el('title', 'JUDUL EPISODE'), sub = el('sub', '');
const SUBS = [[0.3, 2.4, 'contoh subtitle pertama'], [2.6, 4.8, 'lalu baris kedua']];
window.DUR = 5;
window.renderAt = (t) => {
  mulaiFrame(t, { malam: false });          // malam: true untuk suasana malam
  const k = smooth(0, 5, t);
  cam.position.set(.2 - k * .15, 2.5 - k * .1, 6.8 - k * .65); cam.lookAt(0, 2.05 - k * .2, -4);
  const kedip = (a) => (t > a && t < a + .14 ? { face: 'smile' } : {});
  raka.set(-.7, 0, .7, kedip(1.2)); darmo.set(.8, 0, .2, kedip(2.3)); oyen.set(.1, 0, 1.0);
  show(title, t < 3);
  const s = SUBS.find(([a, b]) => t >= a && t < b);
  show(sub, !!s); if (s) sub.innerHTML = `<span>${s[2]}</span>`;
  akhirFrame();
};
window.ready = true;
