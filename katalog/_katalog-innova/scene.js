// @set kampung2
// 0-1 s depan, 1-2 s serong depan, 2-3 s serong belakang (asap), 3-4 s samping
const cumi = cumiDarat(await muatModel('innova', { buang: ['group_24'] }));  // group_24 = kotak studio bawaan berkas
window.DUR = 4;
window.renderAt = (t) => {
  mulaiFrame(t, {});
  const i = Math.floor(t);
  if (i === 0) { cam.position.set(0, .8, 4.6); cam.lookAt(0, .55, 0); }
  else { cam.position.set(0, 2.1, 7); cam.lookAt(0, .7, 0); }
  cumi.set(i === 3 ? .75 : i === 2 ? -.2 : 0, i === 0 ? .6 : .8, [0, .65, Math.PI - .7, Math.PI / 2][i], { t, asap: i === 0 ? 0 : 1 });
  akhirFrame();
};
window.ready = true;
