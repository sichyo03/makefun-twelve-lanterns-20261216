// paint-kit.js — shared canvas painting primitives for TWELVE LANTERNS.
// Every scene painter is built from these: seeded randomness, night skies,
// lanterns, houses with lit windows, string lights, crowds, plants and the
// "hero" objects that carry the differences. One job: drawing vocabulary.
'use strict';

const TL = window.TL = window.TL || {};
TL.W = 640; TL.H = 440;

// Deterministic RNG (mulberry32) so both panels paint byte-identical bases.
TL.rng = function (seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
TL.pick = (r, arr) => arr[Math.floor(r() * arr.length) % arr.length];
TL.range = (r, lo, hi) => lo + r() * (hi - lo);

const PAL = TL.PAL = {
  gold: '#ffc94d', amber: '#ff9f43', coral: '#ff6b6b', rose: '#ff8fab',
  teal: '#2ec4b6', mint: '#95d5b2', sky: '#6ecbff', violet: '#b388ff',
  cream: '#fff3d6', paper: '#f7e8c3', ink: '#1b1f3b', deep: '#12142e',
};
TL.LANTERN_COLORS = ['#ffc94d', '#ff6b6b', '#2ec4b6', '#ff8fab', '#6ecbff', '#b388ff', '#ff9f43', '#95d5b2'];

function rr(c, x, y, w, h, rad) {
  c.beginPath();
  c.moveTo(x + rad, y);
  c.arcTo(x + w, y, x + w, y + h, rad); c.arcTo(x + w, y + h, x, y + h, rad);
  c.arcTo(x, y + h, x, y, rad); c.arcTo(x, y, x + w, y, rad);
  c.closePath();
}
TL.rr = rr;

TL.sky = function (c, top, mid, bot) {
  const g = c.createLinearGradient(0, 0, 0, TL.H);
  g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bot);
  c.fillStyle = g; c.fillRect(0, 0, TL.W, TL.H);
};
TL.stars = function (c, r, n, ymax) {
  for (let i = 0; i < n; i++) {
    const x = r() * TL.W, y = r() * (ymax || 240), s = 0.6 + r() * 1.9;
    c.globalAlpha = 0.35 + r() * 0.65;
    c.fillStyle = r() < 0.2 ? '#ffe9a8' : '#ffffff';
    c.beginPath(); c.arc(x, y, s, 0, 7); c.fill();
    if (s > 2.1) { c.fillRect(x - s * 2.4, y - 0.6, s * 4.8, 1.2); c.fillRect(x - 0.6, y - s * 2.4, 1.2, s * 4.8); }
  }
  c.globalAlpha = 1;
};
TL.moon = function (c, x, y, rad, tint) {
  const g = c.createRadialGradient(x, y, rad * 0.4, x, y, rad * 3.4);
  g.addColorStop(0, 'rgba(255,240,190,0.55)'); g.addColorStop(1, 'rgba(255,240,190,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, rad * 3.4, 0, 7); c.fill();
  c.fillStyle = tint || '#fff2c4'; c.beginPath(); c.arc(x, y, rad, 0, 7); c.fill();
  c.fillStyle = 'rgba(210,180,110,0.5)';
  [[-0.35, -0.2, 0.22], [0.3, 0.35, 0.16], [0.15, -0.45, 0.12], [-0.1, 0.5, 0.1]].forEach(([dx, dy, s]) => {
    c.beginPath(); c.arc(x + dx * rad, y + dy * rad, s * rad, 0, 7); c.fill();
  });
};
// A glowing paper lantern with ribs, caps and a tassel.
TL.lantern = function (c, x, y, s, color, shape) {
  const glow = c.createRadialGradient(x, y, 2, x, y, s * 2.6);
  glow.addColorStop(0, color + 'cc'); glow.addColorStop(0.35, color + '44'); glow.addColorStop(1, color + '00');
  c.fillStyle = glow; c.beginPath(); c.arc(x, y, s * 2.6, 0, 7); c.fill();
  c.save(); c.translate(x, y);
  const w = shape === 'tall' ? s * 0.72 : shape === 'round' ? s : s * 0.88;
  const h = shape === 'tall' ? s * 1.25 : shape === 'round' ? s * 0.92 : s * 1.05;
  const body = c.createRadialGradient(-w * 0.3, -h * 0.35, 2, 0, 0, h * 1.15);
  body.addColorStop(0, '#fff8e1'); body.addColorStop(0.45, color); body.addColorStop(1, color);
  c.fillStyle = body;
  c.beginPath(); c.ellipse(0, 0, w, h, 0, 0, 7); c.fill();
  c.strokeStyle = 'rgba(90,40,10,0.35)'; c.lineWidth = 1;
  for (let i = -2; i <= 2; i++) {
    c.beginPath(); c.ellipse(0, 0, Math.max(2, w * Math.abs(Math.cos(i * 0.52))), h, 0, 0, 7); c.stroke();
  }
  c.beginPath(); c.ellipse(0, 0, w, h * 0.34, 0, 0, 7); c.stroke();
  c.fillStyle = '#7a3b12';
  c.fillRect(-w * 0.42, -h - 3, w * 0.84, 5); c.fillRect(-w * 0.42, h - 2, w * 0.84, 5);
  c.strokeStyle = '#c0392b'; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(0, h + 3); c.lineTo(0, h + 12); c.stroke();
  c.fillStyle = '#e74c3c';
  for (let i = -2; i <= 2; i++) c.fillRect(i * 2.2 - 0.8, h + 12, 1.6, 9);
  c.restore();
};
// A sagging string of small lanterns / bulbs between two points.
TL.stringLights = function (c, r, x0, y0, x1, y1, sag, n, size, lanterns) {
  c.strokeStyle = 'rgba(20,16,40,0.75)'; c.lineWidth = 1.6;
  c.beginPath();
  for (let i = 0; i <= 24; i++) {
    const t = i / 24, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    i ? c.lineTo(x, y) : c.moveTo(x, y);
  }
  c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    const col = TL.LANTERN_COLORS[(i + Math.floor(r() * 3)) % TL.LANTERN_COLORS.length];
    if (lanterns) TL.lantern(c, x, y + size * 1.15, size, col, i % 3 ? 'round' : 'tall');
    else {
      const g = c.createRadialGradient(x, y + 5, 1, x, y + 5, size * 2.2);
      g.addColorStop(0, col); g.addColorStop(1, col + '00');
      c.fillStyle = g; c.beginPath(); c.arc(x, y + 5, size * 2.2, 0, 7); c.fill();
      c.fillStyle = '#fff6d8'; c.beginPath(); c.arc(x, y + 5, size * 0.55, 0, 7); c.fill();
    }
  }
};
// Row of houses/shops with roofs, lit windows, awnings, signs.
TL.houses = function (c, r, yBase, palette, opts) {
  opts = opts || {};
  let x = -14;
  while (x < TL.W + 20) {
    const w = TL.range(r, 62, 108), h = TL.range(r, opts.hMin || 90, opts.hMax || 170);
    const col = TL.pick(r, palette), y = yBase - h;
    c.fillStyle = col; c.fillRect(x, y, w, h);
    c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(x + w - 9, y, 9, h);
    // roof
    c.fillStyle = opts.roof || '#3a2b52';
    c.beginPath(); c.moveTo(x - 6, y + 2); c.lineTo(x + w / 2, y - TL.range(r, 16, 34)); c.lineTo(x + w + 6, y + 2); c.closePath(); c.fill();
    if (r() < 0.55) { c.fillStyle = '#2c2145'; c.fillRect(x + w * 0.68, y - 26, 10, 24); }
    // windows
    const cols = Math.max(2, Math.floor(w / 24)), rows = Math.max(2, Math.floor(h / 34));
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const wx = x + 9 + i * ((w - 18) / Math.max(1, cols - 1)) - 6, wy = y + 14 + j * ((h - 44) / Math.max(1, rows - 1));
      const lit = r() < 0.72;
      c.fillStyle = lit ? TL.pick(r, ['#ffd97a', '#ffe9a8', '#ffb35c', '#fff3c4']) : '#232743';
      rr(c, wx, wy, 12, 16, 3); c.fill();
      c.strokeStyle = 'rgba(30,20,50,0.7)'; c.lineWidth = 1.4; c.stroke();
      c.beginPath(); c.moveTo(wx + 6, wy); c.lineTo(wx + 6, wy + 16); c.moveTo(wx, wy + 8); c.lineTo(wx + 12, wy + 8); c.stroke();
      if (lit && r() < 0.3) { c.fillStyle = 'rgba(120,60,40,0.85)'; c.fillRect(wx, wy, 5, 16); }
    }
    // door + awning + sign
    const dx = x + w * TL.range(r, 0.25, 0.6);
    c.fillStyle = '#2a1f3d'; rr(c, dx, yBase - 34, 18, 34, 7); c.fill();
    c.fillStyle = '#ffd97a'; c.beginPath(); c.arc(dx + 13, yBase - 17, 2, 0, 7); c.fill();
    if (r() < 0.8) {
      const aw = TL.pick(r, TL.LANTERN_COLORS);
      for (let s = 0; s < 6; s++) {
        c.fillStyle = s % 2 ? '#fff3d6' : aw;
        c.beginPath();
        c.moveTo(x + 4 + s * (w - 8) / 6, yBase - 42); c.lineTo(x + 4 + (s + 1) * (w - 8) / 6, yBase - 42);
        c.lineTo(x + 1 + (s + 1) * (w - 8) / 6, yBase - 30); c.lineTo(x + 1 + s * (w - 8) / 6, yBase - 30);
        c.closePath(); c.fill();
      }
    }
    if (r() < 0.7) {
      c.fillStyle = '#fff3d6'; rr(c, x + w - 30, y + 8, 24, 15, 3); c.fill();
      c.fillStyle = '#7a3b12'; c.font = 'bold 10px Georgia,serif'; c.textAlign = 'center';
      c.fillText(String(1 + Math.floor(r() * 89)), x + w - 18, y + 19.5);
    }
    x += w + TL.range(r, 2, 10);
  }
};
// Silhouette crowd: heads, shoulders, hats, some holding lanterns.
TL.crowd = function (c, r, yBase, n, spread) {
  for (let i = 0; i < n; i++) {
    const x = r() * TL.W, s = TL.range(r, 0.75, 1.25), y = yBase + r() * (spread || 26);
    const col = TL.pick(r, ['#1c1e38', '#26204a', '#33254f', '#1a2a44', '#3d2b4f']);
    c.fillStyle = col;
    c.beginPath(); c.arc(x, y - 20 * s, 6.5 * s, 0, 7); c.fill();           // head
    c.beginPath(); c.ellipse(x, y - 2 * s, 10 * s, 13 * s, 0, Math.PI, 7); c.fill(); // shoulders
    c.fillRect(x - 10 * s, y - 3 * s, 20 * s, 8 * s);
    if (r() < 0.4) { // hat
      c.fillRect(x - 9 * s, y - 27 * s, 18 * s, 3 * s);
      c.fillRect(x - 5.5 * s, y - 34 * s, 11 * s, 8 * s);
    }
    if (r() < 0.34) TL.lantern(c, x + 15 * s, y - 24 * s, 6.5 * s, TL.pick(r, TL.LANTERN_COLORS), 'round');
    if (r() < 0.22) { c.fillStyle = 'rgba(255,220,150,0.9)'; c.beginPath(); c.arc(x, y - 20 * s, 2, 0, 7); c.fill(); }
  }
};
TL.tree = function (c, r, x, y, s, leaf, trunk) {
  c.strokeStyle = trunk || '#3a2a1e'; c.lineWidth = 5 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 4 * s, y - 34 * s, x - 2 * s, y - 58 * s); c.stroke();
  c.lineWidth = 3 * s;
  [[-24, -78], [22, -84], [0, -98], [-34, -58], [34, -62]].forEach(([dx, dy]) => {
    c.beginPath(); c.moveTo(x - 2 * s, y - 56 * s); c.quadraticCurveTo(x + dx * 0.5 * s, y + dy * 0.8 * s, x + dx * s, y + dy * s); c.stroke();
  });
  for (let i = 0; i < 46; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 44 * s;
    const lx = x + Math.cos(a) * d, ly = y - 82 * s + Math.sin(a) * d * 0.72;
    c.fillStyle = TL.pick(r, leaf);
    c.globalAlpha = 0.75 + r() * 0.25;
    c.beginPath(); c.arc(lx, ly, TL.range(r, 6, 13) * s, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
  for (let i = 0; i < 7; i++) TL.lantern(c, x + TL.range(r, -42, 42) * s, y + TL.range(r, -104, -52) * s, 5.5 * s, TL.pick(r, TL.LANTERN_COLORS), 'round');
};
TL.plants = function (c, r, yBase, n, colors) {
  for (let i = 0; i < n; i++) {
    const x = r() * TL.W, y = yBase + r() * 30, s = TL.range(r, 0.7, 1.4);
    c.strokeStyle = '#2e6b46'; c.lineWidth = 2;
    for (let b = -2; b <= 2; b++) {
      c.beginPath(); c.moveTo(x, y);
      c.quadraticCurveTo(x + b * 5 * s, y - 14 * s, x + b * 8 * s, y - TL.range(r, 16, 28) * s); c.stroke();
    }
    if (r() < 0.75) {
      const col = TL.pick(r, colors || TL.LANTERN_COLORS), fx = x + TL.range(r, -8, 8), fy = y - TL.range(r, 18, 30) * s;
      c.fillStyle = col;
      for (let p = 0; p < 5; p++) {
        const a = p / 5 * Math.PI * 2;
        c.beginPath(); c.arc(fx + Math.cos(a) * 4.5 * s, fy + Math.sin(a) * 4.5 * s, 3.6 * s, 0, 7); c.fill();
      }
      c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(fx, fy, 2.6 * s, 0, 7); c.fill();
    }
  }
};
TL.booksRow = function (c, r, x, y, w, h) {
  let bx = x;
  while (bx < x + w - 8) {
    const bw = TL.range(r, 7, 13), bh = h * TL.range(r, 0.78, 1);
    c.fillStyle = TL.pick(r, ['#c0392b', '#2471a3', '#1e8449', '#b7950b', '#7d3c98', '#ca6f1e', '#148f77', '#922b21']);
    if (r() < 0.12) { c.save(); c.translate(bx, y); c.rotate(0.22); c.fillRect(0, -bh, bw, bh); c.restore(); }
    else c.fillRect(bx, y - bh, bw, bh);
    c.fillStyle = 'rgba(255,243,214,0.85)'; c.fillRect(bx + 1.5, y - bh + 5, bw - 3, 2.4);
    c.fillRect(bx + 1.5, y - 9, bw - 3, 2);
    bx += bw + 1.6;
  }
  c.fillStyle = '#5d4037'; c.fillRect(x - 4, y, w + 8, 5);
};
TL.bunting = function (c, r, x0, y0, x1, y1, sag, n) {
  c.strokeStyle = 'rgba(20,16,40,0.8)'; c.lineWidth = 1.6;
  c.beginPath();
  for (let i = 0; i <= 24; i++) {
    const t = i / 24, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    i ? c.lineTo(x, y) : c.moveTo(x, y);
  }
  c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    c.fillStyle = TL.LANTERN_COLORS[i % TL.LANTERN_COLORS.length];
    c.beginPath(); c.moveTo(x - 8, y); c.lineTo(x + 8, y); c.lineTo(x, y + 17); c.closePath(); c.fill();
  }
};
TL.fireworks = function (c, r, n) {
  for (let i = 0; i < n; i++) {
    const x = TL.range(r, 60, TL.W - 60), y = TL.range(r, 36, 150), col = TL.pick(r, TL.LANTERN_COLORS);
    for (let k = 0; k < 26; k++) {
      const a = k / 26 * Math.PI * 2, d = TL.range(r, 20, 46);
      c.strokeStyle = col; c.globalAlpha = 0.85; c.lineWidth = 2;
      c.beginPath(); c.moveTo(x + Math.cos(a) * d * 0.35, y + Math.sin(a) * d * 0.35);
      c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); c.stroke();
      c.fillStyle = '#fff6d8'; c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 1.8, 0, 7); c.fill();
    }
    c.globalAlpha = 1;
  }
};
TL.groundBand = function (c, y, colTop, colBot, r, speck) {
  const g = c.createLinearGradient(0, y, 0, TL.H);
  g.addColorStop(0, colTop); g.addColorStop(1, colBot);
  c.fillStyle = g; c.fillRect(0, y, TL.W, TL.H - y);
  if (r) for (let i = 0; i < 260; i++) {
    c.fillStyle = speck || 'rgba(255,230,170,0.16)';
    c.fillRect(r() * TL.W, y + r() * (TL.H - y), TL.range(r, 2, 9), 1.8);
  }
};
TL.water = function (c, r, y, deep, lite) {
  const g = c.createLinearGradient(0, y, 0, TL.H);
  g.addColorStop(0, lite); g.addColorStop(1, deep);
  c.fillStyle = g; c.fillRect(0, y, TL.W, TL.H - y);
  for (let i = 0; i < 190; i++) {
    const wy = y + 4 + r() * (TL.H - y - 8);
    c.strokeStyle = r() < 0.3 ? 'rgba(255,205,110,0.75)' : 'rgba(190,230,255,0.4)';
    c.lineWidth = 1.8;
    const wx = r() * TL.W, len = TL.range(r, 8, 34) * (0.5 + (wy - y) / 90);
    c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + len, wy); c.stroke();
  }
};
TL.boat = function (c, x, y, s, hull, sail) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#4a2f1d'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(0, -6); c.lineTo(0, -52); c.stroke();
  c.fillStyle = sail;
  c.beginPath(); c.moveTo(2, -50); c.quadraticCurveTo(30, -34, 26, -10); c.lineTo(2, -10); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.75)';
  c.beginPath(); c.moveTo(-2, -46); c.quadraticCurveTo(-22, -32, -19, -11); c.lineTo(-2, -11); c.closePath(); c.fill();
  c.fillStyle = hull;
  c.beginPath(); c.moveTo(-34, -8); c.lineTo(36, -8); c.lineTo(26, 8); c.lineTo(-24, 8); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,243,214,0.9)'; c.fillRect(-34, -11, 70, 4);
  TL.lantern(c, 0, -58, 6, '#ffc94d', 'round');
  c.restore();
};
TL.signPost = function (c, x, y, s, text, bg) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#4a2f1d'; c.fillRect(-3, -6, 6, 44);
  c.fillStyle = bg || '#fff3d6'; rr(c, -30, -38, 60, 34, 6); c.fill();
  c.strokeStyle = '#7a3b12'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#5d2c0c'; c.font = 'bold 21px Georgia,serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(text, 0, -20);
  c.restore();
};
TL.clockFace = function (c, x, y, rad, hh, mm, rim) {
  c.fillStyle = rim || '#7a3b12'; c.beginPath(); c.arc(x, y, rad + 5, 0, 7); c.fill();
  c.fillStyle = '#fff6dc'; c.beginPath(); c.arc(x, y, rad, 0, 7); c.fill();
  c.fillStyle = '#3a2b52';
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    c.beginPath(); c.arc(x + Math.sin(a) * rad * 0.82, y - Math.cos(a) * rad * 0.82, i % 3 ? 1.8 : 3, 0, 7); c.fill();
  }
  const ha = ((hh % 12) + mm / 60) / 12 * Math.PI * 2, ma = mm / 60 * Math.PI * 2;
  c.strokeStyle = '#2c2145'; c.lineCap = 'round';
  c.lineWidth = 4.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(ha) * rad * 0.52, y - Math.cos(ha) * rad * 0.52); c.stroke();
  c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(ma) * rad * 0.78, y - Math.cos(ma) * rad * 0.78); c.stroke();
  c.fillStyle = '#c0392b'; c.beginPath(); c.arc(x, y, 3.6, 0, 7); c.fill();
};
TL.cat = function (c, x, y, s, col) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = col; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(14, -4); c.quadraticCurveTo(30, -8, 27, -26); c.stroke();
  c.fillStyle = col;
  c.beginPath(); c.ellipse(0, -8, 17, 11, 0, 0, 7); c.fill();
  c.beginPath(); c.arc(-15, -17, 9.5, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-22, -23); c.lineTo(-21, -33); c.lineTo(-15, -26); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-13, -26); c.lineTo(-9, -34); c.lineTo(-6, -24); c.closePath(); c.fill();
  c.fillRect(-13, -2, 5, 8); c.fillRect(8, -2, 5, 8);
  c.fillStyle = '#ffd97a';
  c.beginPath(); c.arc(-18, -18, 1.9, 0, 7); c.arc(-12, -18, 1.9, 0, 7); c.fill();
  c.restore();
};
TL.bird = function (c, x, y, s, col, flip) {
  c.save(); c.translate(x, y); c.scale(s * (flip ? -1 : 1), s);
  c.fillStyle = col;
  c.beginPath(); c.ellipse(0, 0, 15, 10, -0.25, 0, 7); c.fill();
  c.beginPath(); c.arc(13, -8, 7.5, 0, 7); c.fill();
  c.fillStyle = '#ff9f43';
  c.beginPath(); c.moveTo(19, -9); c.lineTo(29, -6); c.lineTo(19, -3); c.closePath(); c.fill();
  c.fillStyle = 'rgba(0,0,0,0.22)';
  c.beginPath(); c.ellipse(-2, -2, 10, 6, -0.5, 0, 7); c.fill();
  c.fillStyle = col;
  c.beginPath(); c.moveTo(-13, 2); c.lineTo(-27, -4); c.lineTo(-25, 7); c.lineTo(-13, 7); c.closePath(); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(15, -10, 2.4, 0, 7); c.fill();
  c.fillStyle = '#1b1f3b'; c.beginPath(); c.arc(15.6, -10, 1.2, 0, 7); c.fill();
  c.restore();
};
TL.flowerPot = function (c, x, y, s, col) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#2e6b46'; c.lineWidth = 2.4;
  [[-9, -26], [0, -34], [9, -25]].forEach(([dx, dy]) => {
    c.beginPath(); c.moveTo(0, -8); c.quadraticCurveTo(dx * 0.4, -18, dx, dy); c.stroke();
    c.fillStyle = col;
    for (let p = 0; p < 5; p++) {
      const a = p / 5 * Math.PI * 2;
      c.beginPath(); c.arc(dx + Math.cos(a) * 5, dy + Math.sin(a) * 5, 4.2, 0, 7); c.fill();
    }
    c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(dx, dy, 3, 0, 7); c.fill();
  });
  c.fillStyle = '#b85c38';
  c.beginPath(); c.moveTo(-13, -10); c.lineTo(13, -10); c.lineTo(9, 10); c.lineTo(-9, 10); c.closePath(); c.fill();
  c.fillStyle = '#9c4a2c'; c.fillRect(-15, -15, 30, 6);
  c.restore();
};
TL.teapot = function (c, x, y, s, col) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = col;
  c.beginPath(); c.ellipse(0, 0, 19, 14, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-16, -4); c.quadraticCurveTo(-30, -12, -27, -20); c.quadraticCurveTo(-19, -13, -13, -9); c.closePath(); c.fill();
  c.strokeStyle = col; c.lineWidth = 4.5;
  c.beginPath(); c.arc(19, -2, 9, -1.2, 1.2); c.stroke();
  c.fillStyle = 'rgba(0,0,0,0.2)'; c.beginPath(); c.ellipse(0, -12, 10, 4, 0, 0, 7); c.fill();
  c.fillStyle = '#ffd97a'; c.beginPath(); c.arc(0, -16, 3.6, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.8)';
  for (let i = -1; i <= 1; i++) { c.beginPath(); c.arc(i * 9, 1, 2.6, 0, 7); c.fill(); }
  c.restore();
};
TL.umbrella = function (c, x, y, s, col, striped) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#3a2b1e'; c.lineWidth = 3; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, -4); c.lineTo(0, 26); c.quadraticCurveTo(0, 34, 8, 32); c.stroke();
  for (let i = 0; i < 6; i++) {
    c.fillStyle = striped && i % 2 ? '#fff3d6' : col;
    c.beginPath(); c.moveTo(0, -16);
    const a0 = Math.PI + i * Math.PI / 6, a1 = Math.PI + (i + 1) * Math.PI / 6;
    c.arc(0, -4, 34, a0, a1); c.closePath(); c.fill();
  }
  c.strokeStyle = 'rgba(30,20,50,0.5)'; c.lineWidth = 1.4;
  c.beginPath(); c.arc(0, -4, 34, Math.PI, 7); c.stroke();
  c.fillStyle = '#ffd97a'; c.beginPath(); c.arc(0, -40, 3, 0, 7); c.fill();
  c.restore();
};
TL.balloon = function (c, x, y, s, col, striped) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = 'rgba(240,240,255,0.75)'; c.lineWidth = 1.4;
  c.beginPath(); c.moveTo(0, 20); c.quadraticCurveTo(6, 34, 0, 48); c.stroke();
  const g = c.createRadialGradient(-7, -10, 3, 0, 0, 26);
  g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, col); g.addColorStop(1, col);
  c.fillStyle = g;
  c.beginPath(); c.ellipse(0, 0, 19, 23, 0, 0, 7); c.fill();
  if (striped) {
    c.save(); c.beginPath(); c.ellipse(0, 0, 19, 23, 0, 0, 7); c.clip();
    c.fillStyle = 'rgba(255,255,255,0.75)';
    [-12, 0, 12].forEach(dx => c.fillRect(dx - 3.4, -24, 6.8, 48));
    c.restore();
  }
  c.fillStyle = col;
  c.beginPath(); c.moveTo(-4, 21); c.lineTo(4, 21); c.lineTo(0, 27); c.closePath(); c.fill();
  c.restore();
};
TL.fish = function (c, x, y, s, col, flip) {
  c.save(); c.translate(x, y); c.scale(s * (flip ? -1 : 1), s);
  c.fillStyle = col;
  c.beginPath(); c.ellipse(0, 0, 21, 11, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-18, 0); c.lineTo(-32, -11); c.lineTo(-32, 11); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.55)';
  [-8, 0, 8].forEach(dx => { c.beginPath(); c.ellipse(dx, 0, 3, 9, 0, 0, 7); c.fill(); });
  c.fillStyle = '#fff'; c.beginPath(); c.arc(13, -3, 3.4, 0, 7); c.fill();
  c.fillStyle = '#1b1f3b'; c.beginPath(); c.arc(14, -3, 1.7, 0, 7); c.fill();
  c.restore();
};
TL.mushroom = function (c, x, y, s, col, dots) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#f7e8c3'; rr(c, -6, -12, 12, 18, 5); c.fill();
  c.fillStyle = col;
  c.beginPath(); c.arc(0, -10, 20, Math.PI, 7); c.quadraticCurveTo(0, -2, -20, -10); c.closePath(); c.fill();
  if (dots) {
    c.fillStyle = 'rgba(255,255,255,0.92)';
    [[-11, -20, 3.4], [2, -27, 4.2], [12, -18, 3], [-3, -15, 2.4]].forEach(([dx, dy, rad]) => {
      c.beginPath(); c.arc(dx, dy, rad, 0, 7); c.fill();
    });
  }
  c.restore();
};
TL.candle = function (c, x, y, s, col) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const g = c.createRadialGradient(0, -24, 2, 0, -24, 34);
  g.addColorStop(0, 'rgba(255,205,110,0.85)'); g.addColorStop(1, 'rgba(255,205,110,0)');
  c.fillStyle = g; c.beginPath(); c.arc(0, -24, 34, 0, 7); c.fill();
  c.fillStyle = col; rr(c, -8, -14, 16, 30, 3); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.65)'; c.fillRect(-8, -14, 5, 30);
  c.fillStyle = '#ff9f43';
  c.beginPath(); c.ellipse(0, -24, 5, 10, 0, 0, 7); c.fill();
  c.fillStyle = '#fff3c4';
  c.beginPath(); c.ellipse(0, -21, 2.6, 5.5, 0, 0, 7); c.fill();
  c.restore();
};
TL.hat = function (c, x, y, s, col, band) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = col;
  c.beginPath(); c.ellipse(0, 6, 27, 7, 0, 0, 7); c.fill();
  rr(c, -15, -24, 30, 30, 6); c.fill();
  c.fillStyle = band || '#c0392b'; c.fillRect(-15, -4, 30, 8);
  c.fillStyle = '#ffd97a'; c.beginPath(); c.arc(11, 0, 3.4, 0, 7); c.fill();
  c.restore();
};
TL.kite = function (c, x, y, s, colA, colB) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = 'rgba(240,240,255,0.7)'; c.lineWidth = 1.4;
  c.beginPath(); c.moveTo(0, 26); c.quadraticCurveTo(-12, 44, 2, 62); c.stroke();
  const quad = (pts, fill) => { c.fillStyle = fill; c.beginPath(); pts.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.closePath(); c.fill(); };
  quad([[0, -28], [19, 0], [0, 0]], colA); quad([[0, -28], [0, 0], [-19, 0]], colB);
  quad([[0, 0], [19, 0], [0, 28]], colB); quad([[0, 0], [0, 28], [-19, 0]], colA);
  c.strokeStyle = 'rgba(30,20,50,0.55)'; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(0, -28); c.lineTo(19, 0); c.lineTo(0, 28); c.lineTo(-19, 0); c.closePath(); c.stroke();
  c.restore();
};
TL.shell = function (c, x, y, s, col) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = col;
  c.beginPath(); c.moveTo(0, 14);
  c.quadraticCurveTo(-24, 6, -20, -12); c.quadraticCurveTo(-12, -24, 0, -24);
  c.quadraticCurveTo(12, -24, 20, -12); c.quadraticCurveTo(24, 6, 0, 14); c.fill();
  c.strokeStyle = 'rgba(120,50,60,0.55)'; c.lineWidth = 1.8;
  for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(0, 13); c.lineTo(i * 9, -20 + Math.abs(i) * 3); c.stroke(); }
  c.restore();
};
TL.wheel = function (c, x, y, s, col) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = col; c.lineWidth = 5;
  c.beginPath(); c.arc(0, 0, 22, 0, 7); c.stroke();
  c.lineWidth = 3.4;
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 21, Math.sin(a) * 21); c.stroke();
  }
  c.fillStyle = '#ffd97a'; c.beginPath(); c.arc(0, 0, 5.5, 0, 7); c.fill();
  c.restore();
};
TL.book = function (c, x, y, s, col, title) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-0.06);
  c.fillStyle = col; rr(c, -17, -24, 34, 48, 4); c.fill();
  c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(-17, -24, 6, 48);
  c.fillStyle = '#fff3d6'; rr(c, -7, -17, 19, 22, 2); c.fill();
  c.fillStyle = '#7a3b12'; c.font = 'bold 13px Georgia,serif'; c.textAlign = 'center';
  c.fillText(title || 'A', 2.5, -1);
  c.fillStyle = 'rgba(255,243,214,0.9)'; c.fillRect(-7, 10, 19, 2.6); c.fillRect(-7, 16, 19, 2.6);
  c.restore();
};
TL.flag = function (c, x, y, s, col, flip) {
  c.save(); c.translate(x, y); c.scale(s * (flip ? -1 : 1), s);
  c.strokeStyle = '#e8dcc0'; c.lineWidth = 3.4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-16, 26); c.lineTo(-16, -28); c.stroke();
  c.fillStyle = col;
  c.beginPath(); c.moveTo(-16, -28);
  c.quadraticCurveTo(2, -34, 22, -26); c.quadraticCurveTo(4, -18, -16, -12);
  c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.9)';
  c.beginPath(); c.arc(2, -22, 4.6, 0, 7); c.fill();
  c.restore();
};
TL.star = function (c, x, y, s, col) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const g = c.createRadialGradient(0, 0, 2, 0, 0, 34);
  g.addColorStop(0, 'rgba(255,230,150,0.8)'); g.addColorStop(1, 'rgba(255,230,150,0)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, 34, 0, 7); c.fill();
  c.fillStyle = col || '#ffd97a';
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? 9 : 21;
    i ? c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad) : c.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  c.closePath(); c.fill();
  c.restore();
};
TL.pumpkin = function (c, x, y, s, col) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = col;
  [-11, 0, 11].forEach(dx => { c.beginPath(); c.ellipse(dx, 0, 13, 16, 0, 0, 7); c.fill(); });
  c.strokeStyle = 'rgba(120,50,10,0.5)'; c.lineWidth = 1.8;
  [-11, 11].forEach(dx => { c.beginPath(); c.ellipse(dx, 0, 7, 15, 0, 0, 7); c.stroke(); });
  c.fillStyle = '#2e6b46'; rr(c, -3, -23, 7, 10, 3); c.fill();
  c.fillStyle = '#3a2410';
  c.beginPath(); c.moveTo(-9, -4); c.lineTo(-4, -10); c.lineTo(-1, -4); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(9, -4); c.lineTo(4, -10); c.lineTo(1, -4); c.closePath(); c.fill();
  c.beginPath(); c.arc(0, 3, 8, 0.15 * Math.PI, 0.85 * Math.PI); c.lineWidth = 3; c.strokeStyle = '#3a2410'; c.stroke();
  c.restore();
};
TL.snowman = function (c, x, y, s, scarf) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#f4f8ff';
  c.beginPath(); c.arc(0, 8, 17, 0, 7); c.fill();
  c.beginPath(); c.arc(0, -16, 12, 0, 7); c.fill();
  c.strokeStyle = '#5d4037'; c.lineWidth = 3; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-14, -2); c.lineTo(-28, -14); c.moveTo(14, -2); c.lineTo(28, -16); c.stroke();
  c.fillStyle = scarf; c.fillRect(-11, -7, 22, 6); c.fillRect(5, -2, 6, 15);
  c.fillStyle = '#1b1f3b';
  c.beginPath(); c.arc(-4, -19, 1.9, 0, 7); c.arc(4, -19, 1.9, 0, 7); c.fill();
  c.fillStyle = '#ff7b39';
  c.beginPath(); c.moveTo(0, -16); c.lineTo(13, -14); c.lineTo(0, -12.5); c.closePath(); c.fill();
  c.fillStyle = '#1b1f3b';
  [4, 12].forEach(dy => { c.beginPath(); c.arc(0, dy, 2.2, 0, 7); c.fill(); });
  c.restore();
};
TL.tent = function (c, x, y, s, col, striped) {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (let i = 0; i < 5; i++) {
    c.fillStyle = striped && i % 2 ? '#fff3d6' : col;
    c.beginPath(); c.moveTo(0, -34);
    c.lineTo(-32 + i * 13, 18); c.lineTo(-19 + i * 13, 18); c.closePath(); c.fill();
  }
  c.fillStyle = '#2a1f3d';
  c.beginPath(); c.moveTo(0, -14); c.lineTo(11, 18); c.lineTo(-11, 18); c.closePath(); c.fill();
  TL.lantern(c, 0, -40, 5.5, '#ffc94d', 'round');
  c.restore();
};
TL.coral = function (c, x, y, s, col) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = col; c.lineCap = 'round';
  const branch = (bx, by, ang, len, w, depth) => {
    const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
    c.lineWidth = w; c.beginPath(); c.moveTo(bx, by); c.lineTo(ex, ey); c.stroke();
    c.fillStyle = col; c.beginPath(); c.arc(ex, ey, w * 0.75, 0, 7); c.fill();
    if (depth > 0) { branch(ex, ey, ang - 0.55, len * 0.72, w * 0.72, depth - 1); branch(ex, ey, ang + 0.5, len * 0.72, w * 0.72, depth - 1); }
  };
  branch(0, 16, -Math.PI / 2, 20, 7, 3);
  c.restore();
};
TL.puppet = function (c, x, y, s, col) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 1.2;
  [[-18, -6], [18, -6], [0, -22]].forEach(([dx, dy]) => {
    c.beginPath(); c.moveTo(dx, dy); c.lineTo(dx * 0.4, -58); c.stroke();
  });
  c.fillStyle = '#f2c99a'; c.beginPath(); c.arc(0, -24, 10, 0, 7); c.fill();
  c.fillStyle = col; rr(c, -11, -14, 22, 28, 7); c.fill();
  c.strokeStyle = col; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-9, -8); c.lineTo(-19, 4); c.moveTo(9, -8); c.lineTo(19, -2); c.stroke();
  c.beginPath(); c.moveTo(-5, 13); c.lineTo(-8, 27); c.moveTo(5, 13); c.lineTo(10, 26); c.stroke();
  c.fillStyle = '#ffd97a'; c.beginPath(); c.arc(0, 0, 3.4, 0, 7); c.fill();
  c.fillStyle = '#1b1f3b';
  c.beginPath(); c.arc(-3.6, -26, 1.7, 0, 7); c.arc(3.6, -26, 1.7, 0, 7); c.fill();
  c.strokeStyle = '#b85c38'; c.lineWidth = 1.8;
  c.beginPath(); c.arc(0, -21, 4, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
  c.restore();
};
TL.suitcase = function (c, x, y, s, col, stickers) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#4a2f1d'; c.lineWidth = 4;
  c.beginPath(); c.arc(0, -18, 10, Math.PI, 7); c.stroke();
  c.fillStyle = col; rr(c, -24, -16, 48, 36, 6); c.fill();
  c.fillStyle = 'rgba(0,0,0,0.22)'; c.fillRect(-24, -2, 48, 4);
  c.fillStyle = '#ffd97a'; c.fillRect(-4, -6, 8, 9);
  if (stickers) TL.LANTERN_COLORS.slice(0, 4).forEach((sc, i) => {
    c.fillStyle = sc; c.beginPath(); c.arc(-15 + i * 10, i % 2 ? 12 : -10, 4, 0, 7); c.fill();
  });
  c.restore();
};
TL.cactus = function (c, x, y, s, col, flower) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = col;
  rr(c, -8, -38, 16, 52, 8); c.fill();
  rr(c, -22, -26, 9, 22, 4.5); c.fill(); c.fillRect(-22, -10, 15, 8);
  rr(c, 13, -32, 9, 24, 4.5); c.fill(); c.fillRect(7, -14, 15, 8);
  c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 1.4;
  [-3, 3].forEach(dx => { c.beginPath(); c.moveTo(dx, -34); c.lineTo(dx, 10); c.stroke(); });
  if (flower) {
    c.fillStyle = '#ff8fab';
    for (let p = 0; p < 5; p++) {
      const a = p / 5 * Math.PI * 2;
      c.beginPath(); c.arc(Math.cos(a) * 5, -42 + Math.sin(a) * 5, 4.4, 0, 7); c.fill();
    }
    c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(0, -42, 3, 0, 7); c.fill();
  }
  c.restore();
};
