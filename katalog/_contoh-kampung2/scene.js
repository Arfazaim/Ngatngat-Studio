// @set kampung2
// Desa kedua. Still: 0.5 pandangan biasa, 1.5 denah dari atas, 2.5 alun-alun malam
window.DUR = 3;
const title = el('title', '');
window.renderAt = (t) => {
  const babak = Math.min(2, Math.floor(t));
  title.textContent = ['DESA BARU', 'DARI ATAS', 'ALUN-ALUN'][babak];
  mulaiFrame(t, { malam: babak === 2 });
  if (babak === 0) { cam.position.set(.2, 3.6, 8.5); cam.lookAt(0, 1.2, -8); raka.set(-.8, 0, .6, {}); sri.set(.8, 0, .2, {}); }
  if (babak === 1) { cam.position.set(0, 66, 30); cam.lookAt(0, 0, -20); }
  if (babak === 2) { cam.position.set(1.2, 2.2, -6.8); cam.lookAt(-.8, 1.6, -15); raka.set(.7, 0, -10.6, {}); kuntilanak.set(-1.2, 0, -13.2, { t }); }
  if (babak === 1) { scene.fog.near = 120; scene.fog.far = 260; }
  akhirFrame();
};
window.ready = true;
