// @set kampung
// kit rumah baru: 4 kombinasi tembok + atap. Kiri belakang, kanan belakang, kiri depan, kanan depan.
const title = el('title', 'KIT RUMAH BARU');
const tanahKatalog = flat(40, 40, relief(rumputTex, 2), 0, -2, .01);
const rumahKit = [
  rumahBaru(-2.1, -4.5, .15, { tembok: 'bata', atap: 'genteng' }),
  rumahBaru(2.1, -4.5, -.15, { tembok: 'cat', atap: 'seng' }),
  rumahBaru(-2.1, .2, .25, { tembok: 'bilik', atap: 'ijuk' }),
  rumahBaru(2.1, .2, -.25, { tembok: 'papan', atap: 'asbes' }),
];
window.DUR = 2;
window.renderAt = (t) => {
  mulaiFrame(t, { malam: false });
  DESA.forEach((o) => o.visible = false);
  cam.position.set(0, 6.2, 11.5); cam.lookAt(0, .6, -2);
  akhirFrame();
};
window.ready = true;
