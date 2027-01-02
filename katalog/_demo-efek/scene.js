// @set kampung
// Demo efek 6 detik: kedip (pos ronda), kabut + bayangan (kebun pisang), kedip lalu muncul (kuburan)
const title = el('title', '');
window.DUR = 6;
window.renderAt = (t) => {
  mulaiFrame(t, { malam: true });
  const babak = Math.min(2, Math.floor(t / 2)), k = t - babak * 2;
  lokasi(['posronda', 'kebunpisang', 'kuburan'][babak]);
  title.textContent = ['LAMPU BERKEDIP', 'BAYANGAN LEWAT', 'TIBA-TIBA MUNCUL'][babak];
  cam.position.set(0, 2.9, 7.6 - k * .35); cam.lookAt(0, 1.2, -2);
  if (babak === 0) { if (k > .6) kedip(t); if (k > 1.3) pocong.set(1.1, 0, .2, { t }); }
  if (babak === 1) { kabutTebal(t); bayangan((k - .5) / .8, -2.5); if (k > 1.4) kuntilanak.set(0, 0, -1.6, { t }); }
  if (babak === 2) { kabutTebal(t, 1.4); if (k < 1) kedip(t, 1.2); else genderuwo.set(0, 0, k > 1.5 ? .6 : -3, { t }); }
  akhirFrame();
};
window.ready = true;
