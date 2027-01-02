// @set kampung2
// Ubah PAKAI ke false untuk membandingkan.
const PAKAI = true;
const title = el('title', 'KIT GRAFIK');
if (PAKAI) {
  padangRumput({ x: -1.55, z: .5, lebar: .7, dalam: 8, tinggi: .34, n: 2500 }); padangRumput({ x: 1.55, z: .5, lebar: .7, dalam: 8, tinggi: .34, n: 2500, benih: 5 });
  genangan(-.2, 1.3, 2.3, 2.2);
  berkas(.9, 4.2, -1.2, { warna: 0xbfd4ff, radius: 1.2, kuat: .28 });
  for (const [x, y, z] of [[-1.1, 1.9, -1.5], [1.1, 2.3, -2.6], [-.5, 2.5, -5]]) lentera(x, y, z, 0xffb347, .11);
  grafik({ gaya: 'malam' });
}
window.DUR = 4;
window.renderAt = (t) => {
  mulaiFrame(t, { malam: true });
  cam.position.set(0, 2.3, 5.4 - t * .2); cam.lookAt(0, .9, -3);
  raka.set(-1.1, 0, 0, { t }); pocong.set(1.1, 0, -.8, { t });
  mobil.set(.2, -2.6, .3, { lampu: true });
  akhirFrame();
};
window.ready = true;
