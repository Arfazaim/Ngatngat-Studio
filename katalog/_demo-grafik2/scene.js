// @set kampung2
// air bening, softbox, lampu praktis, uap, dan depth of field (fokus di Raka)
const title = el('title', 'KIT GRAFIK 2');
airBening(-.2, 1.7, 2.6, 1.8);
softbox(-2.5, 2.8, 2.5, { kuat: 5, ke: [0, .5, 0] });
lampuPraktis(.55, 2.35, -.6, { kuat: 8 });
uap(.55, .1, .6, { tinggi: 1.6, lebar: .55, kuat: .45 });
const g = grafik({ gaya: 'malam', dof: { fokus: 5.2, rentang: 1, kabur: 16 } });
window.DUR = 4;
window.renderAt = (t) => {
  mulaiFrame(t, { malam: true });
  cam.position.set(0, 2.3, 5.2); cam.lookAt(0, .8, -1);
  raka.set(-.9, 0, .2, { t }); pocong.set(1, 0, -3.2, { t });
  g.fokus(cam.position.distanceTo(raka.mesh.position));
  akhirFrame();
};
window.ready = true;
