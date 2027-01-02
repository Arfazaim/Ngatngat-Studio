// @set posronda
// Versi malam di dalam Pos Ronda (pakai komponen & karakter bersama, siap dipakai episode ronda/horor/komedi).
const title = el('title', 'JAGA POS RONDA MALAM'), sub = el('sub', '');
const SUBS = [
  [0.3, 2.5, 'Jam satu malam, jaga pos ronda sambil ngopi hangat.'],
  [2.7, 4.9, 'Sunyi di luar... cuma suara jangkrik dan angin malam.'],
];
window.DUR = 5;

window.renderAt = (t) => {
  mulaiFrame(t, { malam: true }); // malam: true untuk suasana malam di dalam pos ronda!
  const k = smooth(0, 5, t);
  cam.position.set(-0.12 + k * 0.18, 1.92 - k * 0.06, 4.95 - k * 0.45);
  cam.lookAt(0, 1.38 - k * 0.04, -2.5);

  const blink = (off) => ((t + off) % 2.9 < 0.12 ? 1 : 0);
  // Karakter utama dari shared/sets/karakter.js berdiri di atas dek kayu Pos Ronda (y = 0.25)
  raka.set(-0.70, 0.25, -0.52, {
    t,
    arms: { L: [0.35, -0.15], R: [1.05, -0.5] },
    face: { blink: blink(0.2), mouth: 'smile', look: [0.5, 0] },
  });
  darmo.set(0.76, 0.25, -0.58, {
    t,
    arms: { L: [0.95, -0.4], R: [0.35, -0.15] },
    face: { blink: blink(1.4), mouth: 'grin', look: [-0.5, 0] },
  });
  // Oyen duduk manis di bagian depan dek kayu, bersih di bawah kotak subtitle
  oyen.set(0.02, 0.25, 0.65);

  show(title, t < 3.0);
  const s = SUBS.find(([a, b]) => t >= a && t < b);
  show(sub, !!s); if (s) sub.innerHTML = `<span>${s[2]}</span>`;
  akhirFrame();
};
window.ready = true;
