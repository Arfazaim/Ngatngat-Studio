// @komponen
// Katalog semua komponen bersama, untuk dicek setelah mengubah shared/komponen.js
const cam = new THREE.PerspectiveCamera(40, W / H, .2, 100);
cam.position.set(0, 8.5, 19); cam.lookAt(0, 1.4, -2);
scene.background = new THREE.Color(0xbfe0f5); scene.fog = null;
Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 14, bottom: -12, far: 50 }); sun.shadow.camera.updateProjectionMatrix();
sun.position.set(-9, 14, 9); sun.intensity = 2.4;
flat(60, 60, relief(rumputTex, 2), 0, 0, 0);
const nama = (teks, x, z) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: paint(384, 96, (g) => { g.fillStyle = '#fbf0cf'; g.fillRect(0, 0, 384, 96); g.font = '700 46px Poppins'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3a2416'; g.fillText(teks, 192, 52, 360); }), depthTest: false })); s.position.set(x, .2, z); s.scale.set(1.5, .38, 1); scene.add(s); };
rumah(-2.1, -9.5, .3, '#e8d9b5', '#b8502f'); nama('rumah', -2.1, -7.2);
pohon([[2.3, -6.5, 1.3]]); nama('pohon', 2.3, -5.2);
pisang(-2.3, -2.2, 1); nama('pisang + daun', -2.3, -1.2);
jemuran(1.7, -1.8); nama('jemuran + kain', 1.7, -.8);
flat(3.2, 2.2, gloss({ map: teksturAir() }, 80, 0x99bbcc), -2.2, 1.8, .03); nama('air', -2.2, 3.2);
for (const [i, m] of [bahanKayu(), bahanKain('#d93a35', 'bunga'), bahanKain('#2f8a4c', 'kotak'), relief(genteng('#b8502f'), 8), relief(temboktex('#a9cfc0'), 1)].entries()) box(scene, .8, .8, .8, m, .6 + (i % 3) * 1.05, .42, 1.2 + Math.floor(i / 3) * 1.3);
nama('kayu · kain · genteng', 1.65, 3.7);
pagar(-1.1, 6, 4.5); nama('pagar', -1.1, 6.6);
scatter(tuft, white(), 250, (d) => { d.position.set(rr(.4, 2.8), 0, rr(4.6, 6)); d.scale.setScalar(rr(1.2, 2)); }, GREENS); nama('rumput', 1.6, 6.6);
window.DUR = 1;
window.renderAt = () => renderer.render(scene, cam);
window.ready = true;
