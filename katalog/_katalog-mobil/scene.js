// @set kampung2
// 0-1 s siang dari depan, 1-2 s dari belakang, 2-3 s malam dengan lampu
const title = el('title', 'MPV DAN SUV');
window.DUR = 3;
window.renderAt = (t) => {
  mulaiFrame(t, { malam: t >= 2 });
  cam.position.set(0, 2.9, 8.2); cam.lookAt(0, .7, 0);
  const arah = t < 1 ? .65 : t < 2 ? Math.PI - .65 : .45, lampu = t >= 2;
  mobil.set(-.05, 2.4, arah, { lampu }); suv.set(.1, -.4, arah, { lampu });
  akhirFrame();
};
window.ready = true;
