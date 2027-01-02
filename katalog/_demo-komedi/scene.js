// @set kampung
// Demo: 0-2 pantat membesar, 2-4 hanyut, 4-6 burung digidaw. Still: 1.5, 3, 5
const title = el('title', '');
window.DUR = 6;
window.renderAt = (t) => {
  const babak = Math.min(2, Math.floor(t / 2)), k = t - babak * 2;
  title.textContent = ['APANTAT', 'HANYUT', 'DIGIDAW'][babak];
  mulaiFrame(t, {});
  cam.position.set(0, 2.2, 6); cam.lookAt(0, .9, 0);
  if (babak === 0) { darmo.set(0, 0, 1, {}); pantatBesar(0, 1, k / 1.5, t); }
  if (babak === 1) { const a = hanyut(-.8 + k * .8, 1, t); sri.set(a.x, a.y, 1, {}); }
  if (babak === 2) { burungDigidaw.set(-.6, 0, 1.2, { t }); burungKumis.set(.65, 0, .8, { t: t + .3 }); }
  akhirFrame();
};
window.ready = true;
