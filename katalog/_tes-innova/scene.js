// @set kampung2
// 4 animasi berjalan Innova Reborn: 0-3 masuk kampung, 3-6 rem mendadak, 6-9 belok alun-alun, 9-12 melintas malam
const title = el('title', '1. MELAJU MASUK KAMPUNG');
const innova = await muatInnova();
const tinggiJembatan = (z) => .13 * Math.max(0, 1 - Math.max(0, Math.abs(z + 4.5) - 1.1) / .65);
const easeOut = (u) => 1 - Math.pow(1 - Math.min(1, Math.max(0, u)), 3);
const easeIO = (u) => { const c = Math.min(1, Math.max(0, u)); return c < .5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2; };

window.DUR = 12;
window.renderAt = (t) => {
  const malam = t >= 9;
  mulaiFrame(t, { malam });

  if (t < 3) {
    // 1. Melaju masuk kampung melewati jembatan menuju kamera
    title.textContent = '1. MELAJU MASUK KAMPUNG';
    const u = t / 3;
    const z = -13.5 + u * 15.8;
    const getar = Math.abs(Math.sin(t * 16)) * .016;
    innova.set(.18, z, 0, { lampu: true, y: tinggiJembatan(z) + getar, tunduk: Math.sin(t * 12) * .005 });
    const lambaian = z > -2 ? Math.sin(t * 14) * .35 : 0;
    raka.set(-1.12, 0, .5, { arms: z > -2 ? { L: [.3, .1], R: [-2.4 + lambaian, -.3] } : undefined, mouth: z > -2 ? 'O' : 'smile' });
    oyen.set(1.18, 0, .9);
    cam.position.set(-.25 + u * .2, 2.35, 7.6 + u * 1.5);
    cam.lookAt(0, .95, Math.min(1.5, z + 1.0));
  } else if (t < 6) {
    // 2. Meluncur cepat lalu rem mendadak depan warung Pak Darmo
    title.textContent = '2. REM MENDADAK DI WARUNG';
    const lt = t - 3;
    const p = easeOut(lt / 2.0);
    const z = -1.8 - p * 7.8; // maju ke arah warung (arah -Z = Math.PI)
    const mengerem = lt > 1.15 && lt < 2.25;
    const henti = Math.max(0, lt - 1.85);
    // Hidung mobil menunduk saat ngerem lalu memantul balik saat berhenti
    const tunduk = lt < 1.15 ? 0 : lt < 1.95 ? ((lt - 1.15) / .8) * .058 : Math.exp(-henti * 6) * Math.cos(henti * 14) * .058;
    const getar = lt < 1.9 ? Math.abs(Math.sin(lt * 18)) * .014 * (1 - p) : 0;
    innova.set(.45, z, Math.PI, { lampu: true, rem: mengerem, y: tinggiJembatan(z) + getar, tunduk });
    raka.set(-1.35, 0, -8.3, { mouth: lt > 1.4 ? 'O' : 'smile', arms: lt > 1.4 ? { L: [-1.8, -.4], R: [-1.8, .4] } : undefined });
    darmo.set(-2.2, 0, -9.0, { mouth: lt > 1.6 ? 'O' : 'smile' });
    cam.position.set(4.1 - p * .35, 2.85, -1.2 - p * 2.2);
    cam.lookAt(-.45, .95, z - .6);
  } else if (t < 9) {
    // 3. Berbelok mulus di alun-alun beringin menuju jalan cabang kanan
    title.textContent = '3. BELOK DI ALUN-ALUN';
    const u = (t - 6) / 3;
    const s = easeIO(u);
    const p0x = 0, p0z = -10.2, p1x = 0, p1z = -17.0, p2x = 9.8, p2z = -17.0;
    const x = (1 - s) * (1 - s) * p0x + 2 * (1 - s) * s * p1x + s * s * p2x;
    const z = (1 - s) * (1 - s) * p0z + 2 * (1 - s) * s * p1z + s * s * p2z;
    const dx = 2 * (1 - s) * (p1x - p0x) + 2 * s * (p2x - p1x);
    const dz = 2 * (1 - s) * (p1z - p0z) + 2 * s * (p2z - p1z);
    const arah = Math.atan2(dx, dz);
    const miring = -Math.sin(Math.PI * s) * .045;
    const getar = Math.abs(Math.sin(t * 15)) * .014;
    innova.set(x, z, arah, { lampu: true, y: getar, miring });
    const a = Math.sin(t * 7) * .3;
    raka.set(-2.2, Math.abs(Math.sin(t * 7)) * .025, -13.8, { legs: { L: [.12 + a, -.05], R: [.12 - a, -.05] } });
    cam.position.set(-3.0 + s * 3.8, 3.25, -6.0 - s * 4.5);
    cam.lookAt(x * .85, .95, z);
  } else {
    // 4. Melaju malam hari melewati jembatan dengan sorot lampu terang
    title.textContent = '4. MELINTAS MALAM HARI';
    const u = (t - 9) / 3;
    const z = -14.5 + u * 16.5;
    const getar = Math.abs(Math.sin(t * 17)) * .016;
    innova.set(.18, z, 0, { lampu: true, y: tinggiJembatan(z) + getar, tunduk: Math.sin(t * 11) * .005 });
    raka.set(-1.12, 0, .3, { mouth: z > -5 ? 'O' : 'smile' });
    cam.position.set(-.2, 2.3, 7.4 + u * 1.1);
    cam.lookAt(.05, .9, Math.min(1.6, z + 1.0));
  }

  akhirFrame();
};
window.ready = true;
