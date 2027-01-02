// @set kampung
// Katalog lokasi malam. Still: 0.5 pos ronda, 1.5 kebun pisang, 2.5 kuburan
const title = el('title', '');
const ISI = [['posronda', 'POS RONDA', pocong, [1.1, 0, .2]], ['kebunpisang', 'KEBUN PISANG', kuntilanak, [0, 0, -1.6]], ['kuburan', 'KUBURAN', genderuwo, [0, 0, -3]]];
window.DUR = 3;
window.renderAt = (t) => {
  const [nama, teks, hantu, [x, y, z]] = ISI[Math.min(2, Math.floor(t))];
  title.textContent = teks;
  mulaiFrame(t, { malam: true });
  lokasi(nama);
  cam.position.set(0, 2.9, 7.6 - (t % 1) * .6); cam.lookAt(0, 1.2, -2);
  hantu.set(x, y, z, { t });
  akhirFrame();
};
window.ready = true;
