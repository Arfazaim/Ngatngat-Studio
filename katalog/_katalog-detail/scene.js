// @set kampung2
// katalog lokasi kaya detail: still 1 = warung dekat, 3 = desa ramai (siang), 5 = desa ramai (malam)
const title = el('title', 'KATALOG DETAIL');
lampuPraktis(.9, 2.6, .4, { kuat: 3, jarak: 6 });
const g = grafik({ gaya: 'warung', dof: { fokus: 5, rentang: 2.5, kabur: 8 } });
window.DUR = 6;
window.renderAt = (t) => {
  const malam = t >= 4;
  mulaiFrame(t, { malam });
  if (t < 2) { lokasi('warungdekat'); cam.position.set(0, 2.0, 5.0); cam.lookAt(0, 1.35, -1.6); raka.set(-.55, 0, .2, { t }); oyen.set(.7, 0, .1); g.fokus(5); }
  else { lokasi('desaramai'); cam.position.set(0, 4.2, 8.2); cam.lookAt(0, .6, -6); raka.set(-.4, 0, .6, { t }); sri.set(.7, 0, -1.5, { t }); g.fokus(9); }
  akhirFrame();
};
window.ready = true;
