// @set kampung2
// 0-2 s Wewe di kebun pisang, 2-3 s hening lalu jumpscare
const title = el('title', 'WEWE GOMBEL');
window.DUR = 3.5;
window.renderAt = (t) => {
  mulaiFrame(t, { malam: true });
  lokasi('kebunpisang');
  const d = Math.min(1, t / 2);
  cam.position.set(0, 2.2, 5.5 - d * 2.2); cam.lookAt(0, 1.35, -1);
  wewe.set(0, 0, -.6, { t });
  kabutTebal(t, 1);
  if (t > 1.2) kedip(t, .7);
  title.style.display = t < 2.3 ? '' : 'none';
  jumpscare((t - 2.3) / 1.1, t);
  akhirFrame();
};
window.ready = true;
