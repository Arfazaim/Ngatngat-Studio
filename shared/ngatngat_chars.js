// Shared 2.5D character rig for Ngat Ngat: wraps drawStick (stick-figure) onto Three.js CanvasTexture planes.
// Expects global drawStick, circle, ellipse, fillStroke, line, rrect, INK, TAU (from stick-figure lib.js + chars.js).

export function makeStickBillboard(THREE, scene, {
  cw = 512, ch = 640, worldH = 1.68, anchorY = 0.04,
} = {}) {
  const cv = document.createElement('canvas');
  cv.width = cw;
  cv.height = ch;
  const ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const worldW = worldH * (cw / ch);
  const geo = new THREE.PlaneGeometry(worldW, worldH);
  // Pivot at bottom-center so plane stands upright on ground at y = 0
  geo.translate(0, worldH * 0.5 - anchorY, 0);

  const mat = new THREE.MeshLambertMaterial({
    map: tex,
    alphaTest: 0.45,
    side: THREE.DoubleSide,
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
    cv, ctx, tex, mesh,
    draw(fn) {
      ctx.clearRect(0, 0, cw, ch);
      fn(ctx, cw, ch);
      tex.needsUpdate = true;
    },
    place(x, y, z, camPos) {
      mesh.position.set(x, y, z);
      // Billboard ONLY around Y axis to stay upright in 2.5D
      mesh.rotation.set(0, Math.atan2(camPos.x - x, camPos.z - z), 0);
    },
  };
}

function drawSarung(ctx, { x = 0, y = -0.34, wTop = 0.25, wBot = 0.31, h = 0.24, base = '#267342', dark = '#164728', hi = '#4ba86a', lw = 0.017 }) {
  const path = () => {
    ctx.beginPath();
    ctx.moveTo(x - wTop / 2, y);
    ctx.lineTo(x + wTop / 2, y);
    ctx.lineTo(x + wBot / 2, y + h);
    ctx.quadraticCurveTo(x, y + h + 0.02, x - wBot / 2, y + h);
    ctx.closePath();
  };
  path();
  ctx.fillStyle = base;
  ctx.fill();
  ctx.save();
  path();
  ctx.clip();
  ctx.fillStyle = dark;
  for (let i = -3; i <= 3; i++) ctx.fillRect(x + i * 0.07 - 0.012, y - 0.02, 0.024, h + 0.06);
  for (let j = 0; j < 4; j++) ctx.fillRect(x - 0.3, y + 0.03 + j * 0.065, 0.6, 0.02);
  ctx.fillStyle = hi;
  for (let i = -2; i <= 2; i += 2) ctx.fillRect(x + i * 0.07 - 0.005, y - 0.02, 0.01, h + 0.06);
  ctx.fillStyle = 'rgba(10,10,20,0.22)';
  ctx.fillRect(x + 0.04, y - 0.02, 0.25, h + 0.08);
  ctx.restore();
  path();
  fillStroke(ctx, null, lw);
}

function drawPeci(ctx, hx, hy, hr, lw = 0.017) {
  ctx.save();
  ctx.translate(hx + 0.015, hy - hr * 0.72);
  ctx.rotate(0.16);
  const p = () => {
    ctx.beginPath();
    ctx.moveTo(-hr * 0.88, 0.03);
    ctx.lineTo(-hr * 0.78, -0.14);
    ctx.quadraticCurveTo(0, -0.18, hr * 0.78, -0.14);
    ctx.lineTo(hr * 0.88, 0.03);
    ctx.quadraticCurveTo(0, 0.06, -hr * 0.88, 0.03);
    ctx.closePath();
  };
  p();
  fillStroke(ctx, '#1b1b24', lw);
  ctx.beginPath();
  ctx.moveTo(-hr * 0.55, -0.11);
  ctx.quadraticCurveTo(0, -0.135, hr * 0.55, -0.11);
  ctx.lineWidth = 0.01;
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.stroke();
  ctx.restore();
}

function drawHairRollers(ctx, hx, hy, hr, lw = 0.016) {
  // Back hair bun + 3 colourful curlers on top of Mbak Sri's head
  ctx.save();
  ctx.translate(hx, hy);
  const rollers = [
    [-0.11, -hr * 0.92, -0.35, '#f06c9b'],
    [0.0, -hr * 1.02, 0.04, '#5ec4e6'],
    [0.11, -hr * 0.90, 0.38, '#f06c9b'],
  ];
  for (const [rx, ry, rot, col] of rollers) {
    ctx.save();
    ctx.translate(rx, ry);
    ctx.rotate(rot);
    rrect(ctx, -0.055, -0.038, 0.11, 0.076, 0.025);
    fillStroke(ctx, col, lw);
    line(ctx, -0.025, -0.035, -0.025, 0.035, 0.008);
    line(ctx, 0.025, -0.035, 0.025, 0.035, 0.008);
    ctx.restore();
  }
  ctx.restore();
}

function drawDaster(ctx, lw = 0.017) {
  const p = () => {
    ctx.beginPath();
    ctx.moveTo(-0.13, -0.59);
    ctx.quadraticCurveTo(0, -0.54, 0.13, -0.59);
    ctx.lineTo(0.18, -0.11);
    ctx.quadraticCurveTo(0, -0.08, -0.18, -0.11);
    ctx.closePath();
  };
  p();
  ctx.fillStyle = '#cf323a';
  ctx.fill();
  ctx.save();
  p();
  ctx.clip();
  const flowers = [[-0.07, -0.47], [0.06, -0.44], [-0.02, -0.35], [-0.1, -0.25], [0.08, -0.23], [0.0, -0.16]];
  for (const [fx, fy] of flowers) {
    for (let a = 0; a < 5; a++) {
      const ang = (a / 5) * TAU;
      circle(ctx, fx + Math.cos(ang) * 0.017, fy + Math.sin(ang) * 0.017, 0.012);
      ctx.fillStyle = '#fff3cf';
      ctx.fill();
    }
    circle(ctx, fx, fy, 0.009);
    ctx.fillStyle = '#f5b82e';
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(25,10,25,0.22)';
  ctx.fillRect(0.05, -0.62, 0.2, 0.56);
  ctx.restore();
  p();
  fillStroke(ctx, null, lw);
}

function drawMustache(ctx, hx, hy, turn = 0, lw = 0.012) {
  const mx = hx + turn * 0.06;
  const my = hy + 0.048;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(mx, my - 0.012);
  ctx.quadraticCurveTo(mx - 0.05, my - 0.03, mx - 0.088, my + 0.012);
  ctx.quadraticCurveTo(mx - 0.045, my + 0.024, mx, my + 0.008);
  ctx.quadraticCurveTo(mx + 0.045, my + 0.024, mx + 0.088, my + 0.012);
  ctx.quadraticCurveTo(mx + 0.05, my - 0.03, mx, my - 0.012);
  ctx.closePath();
  fillStroke(ctx, '#1e191f', lw);
  ctx.restore();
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
    cols: ['#d8ded8', '#d8ded8'],
    ...opts,
  };
  drawStick(ctx, o);
  inCharTransform(ctx, o, s, () => {
    drawSarung(ctx, { y: opts.sitting ? -0.35 : -0.34, h: opts.sitting ? 0.21 : 0.24, wBot: opts.sitting ? 0.34 : 0.30 });
    ctx.save();
    ctx.translate(0, -0.765);
    ctx.rotate(o.headTilt || 0);
    ctx.translate(0, 0.765);
    drawPeci(ctx, 0, -0.765, 0.19);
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
    cols: ['#cf323a', '#cf323a'],
    ...opts,
  };
  drawStick(ctx, o);
  inCharTransform(ctx, o, s, () => {
    drawDaster(ctx);
    ctx.save();
    ctx.translate(0, -0.765);
    ctx.rotate(o.headTilt || 0);
    ctx.translate(0, 0.765);
    drawHairRollers(ctx, 0, -0.765, 0.19);
    ctx.restore();
  });
}

export function drawPakDarmo(ctx, cw, ch, opts = {}) {
  const s = opts.s || 415;
  const o = {
    x: cw * 0.5,
    y: ch - 32,
    s,
    hat: 'none',
    belt: false,
    shadow: false,
    cols: ['#f2eee2', '#f2eee2'],
    ...opts,
  };
  drawStick(ctx, o);
  inCharTransform(ctx, o, s, () => {
    // Singlet neckline cutout + dark sarung celana
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, -0.585, 0.055, 0, Math.PI, false);
    ctx.fillStyle = '#e5cfa8';
    ctx.fill();
    line(ctx, -0.055, -0.585, 0.055, -0.585, 0.015);
    ctx.restore();
    drawSarung(ctx, { y: -0.34, h: 0.23, wTop: 0.26, wBot: 0.29, base: '#2c3d59', dark: '#1b2638', hi: '#465e85' });
    ctx.save();
    ctx.translate(0, -0.765);
    ctx.rotate(o.headTilt || 0);
    ctx.translate(0, 0.765);
    drawMustache(ctx, 0, -0.765, (o.face && o.face.turn) || 0);
    ctx.restore();
  });
}

export function drawOyen(ctx, cw, ch, { hiss = false, flip = 1, t = 0 } = {}) {
  ctx.save();
  ctx.translate(cw * 0.5, ch - 26);
  ctx.scale(290 * flip, 290);
  const lw = 0.022;

  // Tail (puffed & curved up when hissing)
  ctx.beginPath();
  if (hiss) {
    ctx.moveTo(-0.22, -0.36);
    ctx.quadraticCurveTo(-0.44, -0.68, -0.32, -0.82 + Math.sin(t * 24) * 0.03);
  } else {
    ctx.moveTo(-0.2, -0.26);
    ctx.quadraticCurveTo(-0.42, -0.44, -0.35, -0.62 + Math.sin(t * 4) * 0.04);
  }
  ctx.lineWidth = hiss ? 0.085 : 0.055;
  ctx.strokeStyle = INK;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.lineWidth = hiss ? 0.052 : 0.03;
  ctx.strokeStyle = '#ec882a';
  ctx.stroke();

  // Legs
  for (const lx of [-0.15, -0.05, 0.08, 0.17]) {
    line(ctx, lx, -0.2, lx + (hiss ? (lx < 0 ? -0.03 : 0.03) : 0), -0.02, 0.042, INK);
    line(ctx, lx, -0.2, lx + (hiss ? (lx < 0 ? -0.03 : 0.03) : 0), -0.02, 0.022, '#f49a3c');
  }

  // Arched or normal cat body
  ctx.beginPath();
  if (hiss) {
    ctx.ellipse(-0.02, -0.34, 0.24, 0.17, -0.15, 0, TAU);
  } else {
    ctx.ellipse(-0.02, -0.27, 0.23, 0.13, 0, 0, TAU);
  }
  fillStroke(ctx, '#ec882a', lw);

  // Cream chest
  ellipse(ctx, 0.14, -0.28, 0.08, 0.09, 0.2);
  ctx.fillStyle = '#fde6c2';
  ctx.fill();

  // Head
  const hx = 0.21, hy = hiss ? -0.47 : -0.44;
  // Ears
  for (const ex of [-0.09, 0.08]) {
    ctx.beginPath();
    ctx.moveTo(hx + ex - 0.05, hy - 0.06);
    ctx.lineTo(hx + ex + (ex < 0 ? -0.04 : 0.04), hy - 0.22);
    ctx.lineTo(hx + ex + 0.06, hy - 0.06);
    ctx.closePath();
    fillStroke(ctx, '#ec882a', lw);
  }
  circle(ctx, hx, hy, 0.145);
  fillStroke(ctx, '#ec882a', lw);

  // Tabby forehead stripes
  for (const sx of [-0.04, 0, 0.04]) line(ctx, hx + sx, hy - 0.125, hx + sx * 0.6, hy - 0.075, 0.014, '#a84712');

  // Muzzle
  ellipse(ctx, hx + 0.03, hy + 0.04, 0.07, 0.055);
  ctx.fillStyle = '#fde6c2';
  ctx.fill();

  // Eyes
  for (const ex of [-0.045, 0.065]) {
    ellipse(ctx, hx + ex, hy - 0.01, 0.028, hiss ? 0.033 : 0.028);
    fillStroke(ctx, hiss ? '#fff69b' : '#ffffff', 0.012);
    ellipse(ctx, hx + ex + 0.004, hy - 0.01, hiss ? 0.008 : 0.015, 0.019);
    ctx.fillStyle = INK;
    ctx.fill();
  }

  // Nose & mouth
  circle(ctx, hx + 0.025, hy + 0.025, 0.014);
  ctx.fillStyle = '#e05b6d';
  ctx.fill();
  if (hiss) {
    ellipse(ctx, hx + 0.025, hy + 0.068, 0.034, 0.028);
    fillStroke(ctx, '#731e2b', 0.012);
    // Tiny fangs
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(hx + 0.005, hy + 0.046);
    ctx.lineTo(hx + 0.015, hy + 0.068);
    ctx.lineTo(hx + 0.023, hy + 0.046);
    ctx.fill();
  }
  ctx.restore();
}
