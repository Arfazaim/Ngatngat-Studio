// Shared 2.5D character rig for Ngat Ngat — calibrated to benchmark gaji-gorengan.mp4.
// Uses MeshBasicMaterial + scene light tint so white heads stay crisp (#f6f2ea) while casting real 3D silhouette shadows via customDepthMaterial.

export function makeStickBillboard(THREE, scene, {
  cw = 512, ch = 640, worldH = 1.68, anchorY = 0.04, tint = 0xfffaf2,
} = {}) {
  const cv = document.createElement('canvas');
  cv.width = cw;
  cv.height = ch;
  const ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const worldW = worldH * (cw / ch);
  const geo = new THREE.PlaneGeometry(worldW, worldH);
  geo.translate(0, worldH * 0.5 - anchorY, 0);

  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    color: tint,
    alphaTest: 0.45,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = false;
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    map: tex,
    alphaTest: 0.45,
  });
  scene.add(mesh);

  return {
    cv, ctx, tex, mesh, mat,
    setTint(hex) {
      mat.color.set(hex);
    },
    draw(fn) {
      ctx.clearRect(0, 0, cw, ch);
      fn(ctx, cw, ch);
      tex.needsUpdate = true;
    },
    place(x, y, z, camPos) {
      mesh.position.set(x, y, z);
      mesh.rotation.set(0, Math.atan2(camPos.x - x, camPos.z - z), 0);
    },
  };
}

function drawSarung(ctx, { x = 0, y = -0.34, wTop = 0.255, wBot = 0.29, h = 0.245, base = '#2e8b47', dark = '#1a572b', hi = '#d8f2dc', lw = 0.017 }) {
  const path = () => {
    ctx.beginPath();
    ctx.moveTo(x - wTop / 2, y);
    ctx.lineTo(x + wTop / 2, y);
    ctx.lineTo(x + wBot / 2, y + h);
    ctx.lineTo(x - wBot / 2, y + h);
    ctx.closePath();
  };
  path();
  ctx.fillStyle = base;
  ctx.fill();
  ctx.save();
  path();
  ctx.clip();
  ctx.fillStyle = dark;
  for (let i = -2; i <= 2; i++) ctx.fillRect(x + i * 0.068 - 0.014, y - 0.02, 0.028, h + 0.06);
  for (let j = 0; j < 4; j++) ctx.fillRect(x - 0.3, y + 0.03 + j * 0.062, 0.6, 0.022);
  // Crisp white/pale-green plaid pinstripes like gaji-gorengan.mp4!
  ctx.fillStyle = hi;
  for (let i = -2; i <= 2; i++) ctx.fillRect(x + i * 0.068 + 0.018, y - 0.02, 0.007, h + 0.06);
  for (let j = 0; j < 3; j++) ctx.fillRect(x - 0.3, y + 0.056 + j * 0.062, 0.6, 0.006);
  ctx.fillStyle = 'rgba(15,15,25,0.16)';
  ctx.fillRect(x + 0.04, y - 0.02, 0.25, h + 0.08);
  ctx.restore();
  path();
  fillStroke(ctx, null, lw);
}

function drawPeci(ctx, hx, hy, hr, lw = 0.017) {
  ctx.save();
  ctx.translate(hx + 0.012, hy - hr * 0.72);
  ctx.rotate(0.11);
  const p = () => {
    ctx.beginPath();
    ctx.moveTo(-hr * 0.90, 0.04);
    ctx.lineTo(-hr * 0.80, -0.14);
    ctx.quadraticCurveTo(0, -0.18, hr * 0.80, -0.14);
    ctx.lineTo(hr * 0.90, 0.04);
    ctx.quadraticCurveTo(0, 0.06, -hr * 0.90, 0.04);
    ctx.closePath();
  };
  p();
  fillStroke(ctx, '#1b1a20', lw);
  ctx.restore();
}

function drawMbakSriHairAndRollers(ctx, hx, hy, hr, lw = 0.016) {
  // Black curved hair cap over forehead + 3 pink striped hair rollers (matching gaji-gorengan.mp4!)
  ctx.save();
  ctx.translate(hx, hy);
  ctx.beginPath();
  ctx.arc(0, 0, hr + 0.008, Math.PI + 0.34, -0.34, false);
  ctx.quadraticCurveTo(0, -hr * 0.48, -(hr + 0.008) * Math.cos(0.34), -(hr + 0.008) * Math.sin(0.34));
  ctx.closePath();
  fillStroke(ctx, '#1f1a1e', lw);

  const rollers = [
    [-0.115, -hr * 0.82, -0.42],
    [0.0, -hr * 0.96, 0.0],
    [0.115, -hr * 0.82, 0.42],
  ];
  for (const [rx, ry, rot] of rollers) {
    ctx.save();
    ctx.translate(rx, ry);
    ctx.rotate(rot);
    rrect(ctx, -0.056, -0.036, 0.112, 0.072, 0.026);
    fillStroke(ctx, '#f27999', lw);
    line(ctx, -0.022, -0.033, -0.022, 0.033, 0.010);
    line(ctx, 0.022, -0.033, 0.022, 0.033, 0.010);
    ctx.restore();
  }
  ctx.restore();
}

function drawDaster(ctx, lw = 0.017) {
  const p = () => {
    ctx.beginPath();
    ctx.moveTo(-0.125, -0.59);
    ctx.quadraticCurveTo(0, -0.54, 0.125, -0.59);
    ctx.lineTo(0.185, -0.11);
    ctx.quadraticCurveTo(0, -0.085, -0.185, -0.11);
    ctx.closePath();
  };
  p();
  ctx.fillStyle = '#d93430';
  ctx.fill();
  ctx.save();
  p();
  ctx.clip();
  const flowers = [[-0.065, -0.48], [0.06, -0.43], [-0.02, -0.34], [-0.095, -0.23], [0.08, -0.22], [0.0, -0.15]];
  for (const [fx, fy] of flowers) {
    for (let a = 0; a < 5; a++) {
      const ang = (a / 5) * TAU;
      circle(ctx, fx + Math.cos(ang) * 0.018, fy + Math.sin(ang) * 0.018, 0.013);
      ctx.fillStyle = '#fff7e0';
      ctx.fill();
    }
    circle(ctx, fx, fy, 0.010);
    ctx.fillStyle = '#f5a623';
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(25,10,20,0.16)';
  ctx.fillRect(0.05, -0.62, 0.2, 0.56);
  ctx.restore();
  p();
  fillStroke(ctx, null, lw);
}

function drawPakDarmoSideHair(ctx, hx, hy, hr, lw = 0.015) {
  // Balding top with black side-temple hair tufts like gaji-gorengan.mp4!
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(hx + s * (hr * 0.90), hy - hr * 0.22, 0.032, 0.068, s * 0.22, 0, TAU);
    fillStroke(ctx, '#1e191f', lw);
  }
}

function drawMustache(ctx, hx, hy, turn = 0, lw = 0.012) {
  const mx = hx + turn * 0.06;
  const my = hy + 0.050;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(mx, my - 0.014);
  ctx.quadraticCurveTo(mx - 0.055, my - 0.034, mx - 0.095, my + 0.014);
  ctx.quadraticCurveTo(mx - 0.048, my + 0.026, mx, my + 0.008);
  ctx.quadraticCurveTo(mx + 0.048, my + 0.026, mx + 0.095, my + 0.014);
  ctx.quadraticCurveTo(mx + 0.055, my - 0.034, mx, my - 0.014);
  ctx.closePath();
  fillStroke(ctx, '#1e191f', lw);
  ctx.restore();
}

function drawTears(ctx, hx, hy, turn = 0) {
  const ey = hy + 0.028;
  for (const side of [-1, 1]) {
    const x = hx + side * 0.078 + turn * 0.06;
    ellipse(ctx, x + side * 0.014, ey, 0.018, 0.013, side * 0.25);
    ctx.fillStyle = '#9fe2ff';
    ctx.fill();
    ctx.lineWidth = 0.006;
    ctx.strokeStyle = INK;
    ctx.stroke();
    circle(ctx, x + side * 0.011, ey - 0.003, 0.005);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }
}

function inCharTransform(ctx, o, s, fn) {
  ctx.save();
  ctx.translate(o.x, o.y);
  ctx.scale(s * (o.flip || 1), s * (o.squash || 1));
  ctx.rotate(o.lean || 0);
  ctx.translate(0, o.bob || 0);
  fn();
  ctx.restore();
}

export function drawRaka(ctx, cw, ch, opts = {}) {
  const s = opts.s || 410;
  const o = {
    x: cw * 0.5,
    y: ch - 32,
    s,
    hat: 'none',
    belt: false,
    shadow: false,
    cols: ['#eee6d5', '#eee6d5'],
    ...opts,
  };
  drawStick(ctx, o);
  inCharTransform(ctx, o, s, () => {
    if (opts.noSarung) {
      rrect(ctx, -0.135, -0.34, 0.125, 0.14, 0.03);
      fillStroke(ctx, '#263859', 0.016);
      rrect(ctx, 0.01, -0.34, 0.125, 0.14, 0.03);
      fillStroke(ctx, '#263859', 0.016);
    } else {
      drawSarung(ctx, { y: opts.sitting ? -0.35 : -0.34, h: opts.sitting ? 0.21 : 0.245, wBot: opts.sitting ? 0.33 : 0.295 });
    }
    ctx.save();
    ctx.translate(0, -0.765);
    ctx.rotate(o.headTilt || 0);
    ctx.translate(0, 0.765);
    drawPeci(ctx, 0, -0.765, 0.19);
    if (opts.sweat) {
      ctx.beginPath();
      ctx.moveTo(0.14, -0.86);
      ctx.quadraticCurveTo(0.175, -0.81, 0.14, -0.785);
      ctx.quadraticCurveTo(0.105, -0.81, 0.14, -0.86);
      fillStroke(ctx, '#7fd4ff', 0.012);
    }
    ctx.restore();
  });
}

export function drawMbakSri(ctx, cw, ch, opts = {}) {
  const s = opts.s || 400;
  const o = {
    x: cw * 0.5,
    y: ch - 32,
    s,
    hat: 'none',
    belt: false,
    shadow: false,
    cols: ['#d93430', '#d93430'],
    ...opts,
  };
  drawStick(ctx, o);
  inCharTransform(ctx, o, s, () => {
    drawDaster(ctx);
    ctx.save();
    ctx.translate(0, -0.765);
    ctx.rotate(o.headTilt || 0);
    ctx.translate(0, 0.765);
    if (opts.pale) {
      ctx.save();
      circle(ctx, 0, -0.765, 0.182);
      ctx.fillStyle = 'rgba(150, 185, 225, 0.28)';
      ctx.fill();
      ctx.restore();
      ctx.beginPath();
      ctx.moveTo(0.135, -0.83);
      ctx.quadraticCurveTo(0.168, -0.785, 0.135, -0.76);
      ctx.quadraticCurveTo(0.102, -0.785, 0.135, -0.83);
      fillStroke(ctx, '#8fd8ff', 0.011);
    }
    drawMbakSriHairAndRollers(ctx, 0, -0.765, 0.19);
    if (opts.tears) drawTears(ctx, 0, -0.765, (o.face && o.face.turn) || 0);
    ctx.restore();
  });
}

export function drawPakDarmo(ctx, cw, ch, opts = {}) {
  const s = opts.s || 415;
  const propFn = opts.screwdriver ? (c, k, hp, ang) => {
    if (k !== 'R') return;
    c.save();
    c.translate(hp[0], hp[1]);
    c.rotate(ang - 0.5);
    line(c, 0, 0, 0, -0.17, 0.016, '#8d99a6');
    rrect(c, -0.024, -0.06, 0.048, 0.09, 0.018);
    fillStroke(c, '#e04235', 0.014);
    c.restore();
  } : opts.prop;
  const o = {
    x: cw * 0.5,
    y: ch - 32,
    s,
    hat: 'none',
    belt: true,
    shadow: false,
    cols: ['#f7f5ee', '#f7f5ee'],
    ...opts,
    prop: propFn,
  };
  drawStick(ctx, o);
  inCharTransform(ctx, o, s, () => {
    // Deep singlet U-neck scoop
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, -0.585, 0.062, 0.065, 0, 0, Math.PI, false);
    ctx.fillStyle = '#ead8bc';
    ctx.fill();
    ctx.lineWidth = 0.015;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(0, -0.765);
    ctx.rotate(o.headTilt || 0);
    ctx.translate(0, 0.765);
    drawPakDarmoSideHair(ctx, 0, -0.765, 0.19);
    if (opts.creepySmile) {
      // Unnaturally wide tight-toothed grin for Eps 2 morning twist!
      const hy = -0.765, my = hy + 0.088;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-0.125, my - 0.025);
      ctx.quadraticCurveTo(0, my + 0.055, 0.125, my - 0.025);
      ctx.quadraticCurveTo(0, my + 0.105, -0.125, my - 0.025);
      ctx.closePath();
      fillStroke(ctx, '#f8f9fb', 0.011);
      ctx.clip();
      ctx.strokeStyle = '#1b1a20';
      ctx.lineWidth = 0.006;
      for (let i = -5; i <= 5; i++) {
        const tx = i * 0.021;
        ctx.beginPath(); ctx.moveTo(tx, my - 0.04); ctx.lineTo(tx, my + 0.12); ctx.stroke();
      }
      ctx.restore();
    }
    drawMustache(ctx, 0, -0.765, (o.face && o.face.turn) || 0);
    if (opts.tears) drawTears(ctx, 0, -0.765, (o.face && o.face.turn) || 0);
    ctx.restore();
  });
}

export function drawOyen(ctx, cw, ch, { hiss = false, sleeping = false, flip = 1, t = 0 } = {}) {
  ctx.save();
  ctx.translate(cw * 0.5, ch - 26);
  ctx.scale(300 * flip, 300);
  const lw = 0.020;

  // Tail
  ctx.beginPath();
  if (hiss) {
    ctx.moveTo(0.14, -0.22);
    ctx.quadraticCurveTo(0.36, -0.54, 0.28, -0.72 + Math.sin(t * 24) * 0.03);
  } else {
    ctx.moveTo(0.14, -0.14);
    ctx.quadraticCurveTo(0.34, -0.22, 0.30, -0.44 + Math.sin(t * 4) * 0.03);
  }
  ctx.lineWidth = hiss ? 0.080 : 0.056;
  ctx.strokeStyle = INK;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.lineWidth = hiss ? 0.048 : 0.032;
  ctx.strokeStyle = '#ee8526';
  ctx.stroke();

  // Sitting plump tabby body (front-3/4 sitting posture like gaji-gorengan.mp4!)
  ellipse(ctx, 0, -0.20, 0.16, 0.15);
  fillStroke(ctx, '#ee8526', lw);
  // Dark tabby side stripes
  line(ctx, -0.13, -0.23, -0.07, -0.22, 0.015, '#8a3e0d');
  line(ctx, 0.07, -0.22, 0.13, -0.23, 0.015, '#8a3e0d');
  // White/cream chest patch
  ellipse(ctx, -0.01, -0.19, 0.075, 0.085);
  ctx.fillStyle = '#fff5e4';
  ctx.fill();

  // Cute round white front paws
  for (const px of [-0.07, 0.05]) {
    ellipse(ctx, px, -0.045, 0.052, 0.034);
    fillStroke(ctx, '#fff5e4', 0.016);
  }

  // Head + pointy ears with pink insides
  const hx = -0.01, hy = hiss ? -0.44 : -0.41;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(hx + s * 0.04, hy - 0.11);
    ctx.lineTo(hx + s * 0.145, hy - 0.24);
    ctx.lineTo(hx + s * 0.155, hy - 0.05);
    ctx.closePath();
    fillStroke(ctx, '#ee8526', lw);
    ctx.beginPath();
    ctx.moveTo(hx + s * 0.065, hy - 0.115);
    ctx.lineTo(hx + s * 0.13, hy - 0.20);
    ctx.lineTo(hx + s * 0.135, hy - 0.08);
    ctx.closePath();
    ctx.fillStyle = '#f28c8c';
    ctx.fill();
  }
  circle(ctx, hx, hy, 0.155);
  fillStroke(ctx, '#ee8526', lw);

  // Forehead tabby stripes
  for (const sx of [-0.038, 0, 0.038]) line(ctx, hx + sx, hy - 0.13, hx + sx * 0.7, hy - 0.075, 0.015, '#592608');

  // Cream muzzle + whiskers
  ellipse(ctx, hx, hy + 0.048, 0.068, 0.048);
  ctx.fillStyle = '#fff5e4';
  ctx.fill();
  for (const s of [-1, 1]) {
    line(ctx, hx + s * 0.11, hy + 0.02, hx + s * 0.20, hy + 0.01, 0.009);
    line(ctx, hx + s * 0.11, hy + 0.045, hx + s * 0.20, hy + 0.055, 0.009);
  }

  // Eyes
  for (const s of [-1, 1]) {
    const ex = hx + s * 0.058;
    if (sleeping) {
      ctx.beginPath();
      ctx.arc(ex, hy - 0.01, 0.025, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.lineWidth = 0.016;
      ctx.strokeStyle = INK;
      ctx.stroke();
    } else if (hiss) {
      ellipse(ctx, ex, hy - 0.01, 0.030, 0.034);
      fillStroke(ctx, '#fff69b', 0.012);
      ellipse(ctx, ex, hy - 0.01, 0.009, 0.022);
      ctx.fillStyle = INK;
      ctx.fill();
    } else {
      circle(ctx, ex, hy - 0.01, 0.020);
      ctx.fillStyle = INK;
      ctx.fill();
      circle(ctx, ex - 0.005, hy - 0.016, 0.006);
      ctx.fillStyle = '#fff';
      ctx.fill();
    }
  }

  // Pink nose & mouth
  circle(ctx, hx, hy + 0.032, 0.015);
  ctx.fillStyle = '#e36474';
  ctx.fill();
  if (hiss) {
    ellipse(ctx, hx, hy + 0.068, 0.032, 0.024);
    fillStroke(ctx, '#731e2b', 0.012);
  } else {
    ctx.beginPath();
    ctx.arc(hx - 0.016, hy + 0.050, 0.016, 0, Math.PI * 0.85);
    ctx.moveTo(hx + 0.016 + 0.016, hy + 0.050);
    ctx.arc(hx + 0.016, hy + 0.050, 0.016, 0.15 * Math.PI, Math.PI);
    ctx.lineWidth = 0.010;
    ctx.strokeStyle = INK;
    ctx.stroke();
  }
  ctx.restore();
}

// ============================================================
// SI JANGKUNG — Entity for "Jangan Menyahut" 3-Episode Series
// Tall (~2x Raka), floating 5cm off ground, damp ragged grey-white cloth,
// sideways-bent neck, long arms with pointed dragging fingers, eyeless/noseless,
// wide tight-toothed grin, and 16Hz trembling/jittery ink outline!
// ============================================================
function jHash(seed, k) {
  const x = Math.sin(seed * 127.1 + k * 311.7) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

function jitterFillStroke(ctx, pathFn, fillStyle, lw, seed, amp = 0.0045) {
  if (fillStyle) {
    pathFn();
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  for (let pass = 0; pass < 2; pass++) {
    ctx.save();
    ctx.translate(jHash(seed, pass * 7 + 1) * amp, jHash(seed, pass * 7 + 2) * amp);
    pathFn();
    ctx.lineWidth = lw * (pass === 0 ? 1.0 : 0.68);
    ctx.strokeStyle = pass === 0 ? INK : 'rgba(18,16,22,0.78)';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  }
}

export function drawSiJangkung(ctx, cw, ch, {
  t = 0,
  flip = 1,
  neckTilt = 1.05,
  backView = false,
  upsideDown = false,
  shadowHead = false,
  lowerOnly = false,
  upperOnly = false,
  mouthOpen = 0.0,
  gripSide = 0, // -1 or 1 to extend one bony hand sideways (e.g. gripping sheet edge)
} = {}) {
  const seed = Math.floor(t * 16) + 1;
  ctx.save();
  if (upsideDown) {
    ctx.translate(cw * 0.5, 24);
    ctx.scale(295 * flip, -295);
  } else {
    // Leaves ~46px (~7-8cm in 3.1m worldH) empty below toes so feet clearly float off ground!
    ctx.translate(cw * 0.5, ch - 48);
    ctx.scale(295 * flip, 295);
  }
  const lw = 0.013;
  const skin = '#c9cfd8';
  const skinDark = '#8b93a1';

  if (!upperOnly) {
    // 1. Thin skeletal pale legs + pointed drooping feet clearly floating above ground
    for (const [idx, sx] of [[0, -0.072], [1, 0.072]]) {
      const sway = Math.sin(t * 1.6 + idx * 1.5) * 0.010;
      const kneeX = sx * 0.96 + sway * 0.4;
      const ankleX = sx + sway;
      const legShape = () => {
        ctx.beginPath();
        ctx.moveTo(sx - 0.018, -0.50);
        ctx.lineTo(sx + 0.018, -0.50);
        ctx.lineTo(kneeX + 0.014, -0.25);
        ctx.lineTo(ankleX + 0.011, -0.085);
        ctx.lineTo(ankleX + (idx === 0 ? -0.010 : 0.022), 0.005); // pointed dangling toes!
        ctx.lineTo(ankleX - 0.013, -0.075);
        ctx.lineTo(kneeX - 0.014, -0.25);
        ctx.closePath();
      };
      jitterFillStroke(ctx, legShape, skin, 0.011, seed + idx * 5, 0.003);
      // Subtle ankle/shin shadow line
      ctx.save();
      legShape();
      ctx.clip();
      ctx.fillStyle = 'rgba(35, 42, 58, 0.25)';
      ctx.fillRect(sx, -0.52, 0.04, 0.55);
      ctx.restore();
    }
  }

  // 2. Extra-long arms with razor-pointed fingers
  if (!lowerOnly || gripSide !== 0) {
    for (const [idx, side] of [[0, -1], [1, 1]]) {
      if (lowerOnly && gripSide !== side) continue;
      const shX = side * 0.145, shY = -1.62;
      const gripping = gripSide === side;
      const elX = gripping ? side * 0.34 : side * (0.21 + Math.sin(t * 1.3 + idx) * 0.01);
      const elY = gripping ? -1.24 : -0.96;
      const wrX = gripping ? side * 0.52 : side * (0.24 + Math.sin(t * 1.3 + idx) * 0.015);
      const wrY = gripping ? -1.12 : (upperOnly ? -0.88 : -0.22);

      const armPath = () => {
        ctx.beginPath();
        ctx.moveTo(shX, shY);
        ctx.lineTo(elX, elY);
        ctx.lineTo(wrX, wrY);
      };
      jitterFillStroke(ctx, armPath, null, 0.025, seed + 30 + idx);
      ctx.save();
      armPath();
      ctx.lineWidth = 0.013;
      ctx.strokeStyle = skinDark;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();

      for (let f = -1.5; f <= 1.5; f += 1) {
        const fx = wrX + (gripping ? side * 0.135 : f * 0.018 + side * 0.012);
        const fy = wrY + (gripping ? f * 0.028 : 0.18 - Math.abs(f) * 0.018);
        const fPath = () => {
          ctx.beginPath();
          ctx.moveTo(wrX + (gripping ? 0 : f * 0.008), wrY);
          ctx.lineTo(fx, fy);
        };
        jitterFillStroke(ctx, fPath, null, 0.011, seed + 40 + idx * 4 + f);
      }
    }
  }

  // 3. Tall tattered grey-white shroud, damp & organically frayed at bottom hem
  const topY = lowerOnly ? -0.92 : -1.68;
  const botY = upperOnly ? -0.82 : -0.32;
  const robePath = () => {
    ctx.beginPath();
    ctx.moveTo(-0.145, topY);
    ctx.quadraticCurveTo(0, topY - 0.03, 0.145, topY);
    ctx.lineTo(0.20, (topY + botY) * 0.5);
    ctx.lineTo(0.215, botY);
    if (upperOnly) {
      ctx.lineTo(-0.215, botY);
    } else {
      // Organic uneven wet torn cloth strips (not uniform zigzags!)
      ctx.quadraticCurveTo(0.19, botY + 0.09, 0.165, botY + 0.10);
      ctx.lineTo(0.14, botY - 0.01);
      ctx.quadraticCurveTo(0.10, botY + 0.05, 0.065, botY + 0.13);
      ctx.lineTo(0.035, botY + 0.02);
      ctx.quadraticCurveTo(-0.01, botY + 0.06, -0.035, botY + 0.01);
      ctx.quadraticCurveTo(-0.075, botY + 0.12, -0.105, botY + 0.11);
      ctx.lineTo(-0.135, botY - 0.01);
      ctx.quadraticCurveTo(-0.175, botY + 0.08, -0.20, botY + 0.07);
      ctx.lineTo(-0.215, botY);
    }
    ctx.lineTo(-0.20, (topY + botY) * 0.5);
    ctx.closePath();
  };
  const gRobe = ctx.createLinearGradient(0, topY, 0, botY + 0.13);
  gRobe.addColorStop(0, shadowHead ? '#586170' : '#c6cbd3');
  gRobe.addColorStop(0.58, shadowHead ? '#474f5e' : '#a9b0bc');
  gRobe.addColorStop(0.82, '#626a78');
  gRobe.addColorStop(1.0, '#363c46'); // wet dark soaked bottom hem!
  jitterFillStroke(ctx, robePath, gRobe, lw, seed + 60, 0.0035);

  ctx.save();
  robePath();
  ctx.clip();
  ctx.strokeStyle = 'rgba(25,30,40,0.26)';
  ctx.lineWidth = 0.007;
  for (const cx of [-0.11, -0.02, 0.07, 0.13]) {
    ctx.beginPath();
    ctx.moveTo(cx * 0.75, topY + 0.06);
    ctx.lineTo(cx * 1.1, botY + 0.12);
    ctx.stroke();
  }
  ctx.restore();

  // 4. Crooked broken neck + Head bent sideways (skipped when lowerOnly so head stays hidden!)
  if (!lowerOnly) {
    const neckBaseX = 0, neckBaseY = -1.69;
    const tilt = neckTilt + jHash(seed, 99) * 0.022;
    ctx.save();
    ctx.translate(neckBaseX, neckBaseY);
    ctx.rotate(tilt);

    const neckPath = () => {
      ctx.beginPath();
      ctx.moveTo(-0.036, 0.02);
      ctx.lineTo(-0.028, -0.15);
      ctx.lineTo(0.028, -0.15);
      ctx.lineTo(0.036, 0.02);
      ctx.closePath();
    };
    jitterFillStroke(ctx, neckPath, shadowHead ? '#252b38' : skinDark, 0.012, seed + 70);

    const hx = 0, hy = -0.31, hr = 0.185;
    const headPath = () => {
      ctx.beginPath();
      ctx.ellipse(hx, hy, hr * 0.92, hr * 1.08, 0, 0, TAU);
    };
    jitterFillStroke(ctx, headPath, shadowHead ? '#1b212e' : '#d8dde5', lw, seed + 80);

    if (!backView) {
      // NO EYES. NO NOSE. Only an unnaturally wide grin packed with small tight teeth!
      const mw = hr * 1.48;
      const my = hy + 0.046;
      const openH = 0.074 + mouthOpen * 0.045;
      const smilePath = () => {
        ctx.beginPath();
        ctx.moveTo(hx - mw * 0.5, my - 0.046);
        ctx.quadraticCurveTo(hx, my + openH * 0.55, hx + mw * 0.5, my - 0.046);
        ctx.quadraticCurveTo(hx, my + openH * 1.55, hx - mw * 0.5, my - 0.046);
        ctx.closePath();
      };
      jitterFillStroke(ctx, smilePath, '#eef1f6', 0.013, seed + 90, 0.003);

      ctx.save();
      smilePath();
      ctx.clip();
      ctx.strokeStyle = '#16161d';
      ctx.lineWidth = 0.0065;
      ctx.beginPath();
      ctx.moveTo(hx - mw * 0.52, my + openH * 0.42);
      ctx.quadraticCurveTo(hx, my + openH * 0.98, hx + mw * 0.52, my + openH * 0.42);
      ctx.stroke();
      for (let i = -7; i <= 7; i++) {
        const tx = hx + (i / 7.5) * (mw * 0.48);
        ctx.beginPath();
        ctx.moveTo(tx, my - 0.08);
        ctx.lineTo(tx, my + openH * 1.6);
        ctx.stroke();
      }
      ctx.restore();
      jitterFillStroke(ctx, smilePath, null, 0.012, seed + 91, 0.0025);
    }

    // Stringy thin black hair covering half the head (and full dark draped mass if backView!)
    const downX = Math.sin(tilt) * (upsideDown ? -1 : 1);
    const downY = Math.cos(tilt) * (upsideDown ? -1 : 1);
    if (backView) {
      const capPath = () => {
        ctx.beginPath();
        ctx.ellipse(hx, hy - 0.02, hr * 0.96, hr * 1.06, 0, 0, TAU);
      };
      jitterFillStroke(ctx, capPath, '#121319', 0.011, seed + 105, 0.003);
      // Long wet ragged strands hanging straight down past the broken neck
      for (let i = 0; i < 15; i++) {
        const u = (i / 14) * 2 - 1;
        const sx = hx + u * hr * 0.86;
        const sy = hy + 0.02;
        const len = 0.24 + (i % 3) * 0.08 + Math.abs(Math.sin(i * 2.1)) * 0.06;
        const jitt = jHash(seed, 110 + i) * 0.014;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(sx + downX * len * 0.5 + jitt, sy + downY * len * 0.5, sx + downX * len + jitt * 1.2, sy + downY * len);
        ctx.lineWidth = 0.024 - (i % 2) * 0.006;
        ctx.strokeStyle = '#0f1016';
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
      }
    } else {
      for (let i = 0; i < 11; i++) {
        const ang = -Math.PI * 0.95 + (i / 10) * Math.PI * 0.78;
        const sx = hx + Math.cos(ang) * hr * 0.90;
        const sy = hy + Math.sin(ang) * hr * 1.04;
        const len = 0.24 + (i % 3) * 0.065;
        const jitt = jHash(seed, 110 + i) * 0.014;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(
          sx + downX * len * 0.48 + jitt,
          sy + downY * len * 0.48,
          sx + downX * len + jitt * 1.3,
          sy + downY * len,
        );
        ctx.lineWidth = 0.012;
        ctx.strokeStyle = '#0e0f14';
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
      }
    }

    ctx.restore();
  }
  ctx.restore();
}
