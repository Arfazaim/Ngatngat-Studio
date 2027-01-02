// @set kampung
// Katalog Dika dan benda. Still: 0.5 sore, 1.5 sandal, 2.5 pencarian, 3.5 di pohon
const title = el('title', '');
window.DUR = 4;
window.renderAt = (t) => {
  const babak = Math.min(3, Math.floor(t));
  title.textContent = ['DIKA', 'SANDAL', 'PENCARIAN', 'DI POHON'][babak];
  mulaiFrame(t, { malam: babak > 0 });
  if (babak) lokasi('kebunpisang');
  if (babak === 0) {
    cam.position.set(0, 2, 5.6); cam.lookAt(0, .8, 0);
    dika.set(-.6, 0, 1, {}); sri.set(.7, 0, .9, {}); genggam(hp, .7, 0, .9, 1.5, -1, t); kapal.set(-.15, 0, 1.4, { t });
  }
  if (babak === 1) { cam.position.set(0, 1.3, 4.2); cam.lookAt(0, .2, 0); sandal.set(0, 0, 1.2, { t }); }
  if (babak === 2) {
    cam.position.set(0, 2.2, 6.6); cam.lookAt(0, .9, 0);
    darmo.set(-.8, 0, .6, {}); genggam(obor, -.8, 0, .6, 1.62, -1, t);
    sri.set(.05, 0, 0, {}); genggam(panci, .05, 0, 0, 1.5, 1, t);
    raka.set(.85, 0, .7, {}); genggam(senter, .85, 0, .7, 1.55, 1, t);
  }
  if (babak === 3) {
    cam.position.set(0, 1, 6); cam.lookAt(0, 2, -.6);  // dilihat dari bawah
    wewe.set(.6, 1.45, -1.4, { t }); dika.set(-.35, 2.0, -.6, {}); pelepah.set(-.25, 2.22, -.5, { t });
  }
  akhirFrame();
};
window.ready = true;
