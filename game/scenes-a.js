// scenes-a.js — TWELVE LANTERNS atlas, scenes 1-4: Lantern Harbor,
// Clockwork Greenhouse, Moonlit Bakery Street, Coral Observatory.
// Each painter draws a rich, seeded night scene; the same seed paints both
// panels identically, then diff-engine heroes carry the differences.
'use strict';
TL.scenes = TL.scenes || [];

TL.scenes.push({
  id: 1, name: 'Lantern Harbor', sub: 'sailboats, paper moons and a tide of light',
  seed: 1101, count: 8, kinds: ['lantern', 'boat', 'flag', 'cat', 'sign', 'star', 'shell', 'balloon'],
  paint(c, r) {
    TL.sky(c, '#141b4d', '#27407a', '#3d6ea5');
    TL.stars(c, r, 150, 210); TL.moon(c, 548, 66, 30);
    // distant hills + lighthouse
    c.fillStyle = '#1d2a55';
    c.beginPath(); c.moveTo(0, 252);
    for (let x = 0; x <= TL.W; x += 40) c.lineTo(x, 236 + Math.sin(x * 0.02) * 16 + r() * 8);
    c.lineTo(TL.W, 300); c.lineTo(0, 300); c.closePath(); c.fill();
    for (let i = 0; i < 70; i++) { c.fillStyle = 'rgba(255,217,122,0.9)'; c.fillRect(r() * TL.W, 238 + r() * 34, 2.6, 3.4); }
    c.fillStyle = '#e8e2d4'; c.fillRect(58, 168, 22, 78);
    c.fillStyle = '#c0392b'; c.fillRect(58, 186, 22, 13); c.fillRect(58, 212, 22, 13);
    c.fillStyle = '#2c2145'; c.beginPath(); c.moveTo(52, 170); c.lineTo(69, 148); c.lineTo(86, 170); c.closePath(); c.fill();
    TL.lantern(c, 69, 162, 8, '#ffc94d', 'round');
    const beam = c.createLinearGradient(69, 162, 330, 120);
    beam.addColorStop(0, 'rgba(255,240,190,0.4)'); beam.addColorStop(1, 'rgba(255,240,190,0)');
    c.fillStyle = beam; c.beginPath(); c.moveTo(69, 158); c.lineTo(340, 104); c.lineTo(340, 168); c.closePath(); c.fill();
    // harbor houses along the quay
    TL.houses(c, r, 292, ['#4a3a6b', '#5d4370', '#3d4a7a', '#6b4a5d'], { hMin: 66, hMax: 118, roof: '#2c2145' });
    TL.water(c, r, 292, '#12294d', '#2c5a8a');
    // moored boats (backdrop fleet)
    for (let i = 0; i < 7; i++) TL.boat(c, 60 + i * 88 + r() * 26, 330 + (i % 3) * 30 + r() * 10, TL.range(r, 0.62, 0.95),
      TL.pick(r, ['#7a3b2e', '#2e5a7a', '#5d4370', '#7a5a2e']), TL.pick(r, ['#fff3d6', '#ffd9e2', '#d6f2ff']));
    // floating lanterns on the water
    for (let i = 0; i < 26; i++) TL.lantern(c, r() * TL.W, 306 + r() * 118, TL.range(r, 4.5, 8.5), TL.pick(r, TL.LANTERN_COLORS), 'round');
    // pier posts + ropes
    c.fillStyle = '#3a2a1e';
    for (let x = 24; x < TL.W; x += 64) c.fillRect(x, 288, 7, 44);
    TL.stringLights(c, r, -6, 96, 320, 66, 44, 13, 10, true);
    TL.stringLights(c, r, 320, 66, TL.W + 6, 102, 46, 13, 10, true);
    TL.stringLights(c, r, -6, 168, TL.W + 6, 150, 52, 17, 7, false);
    TL.crowd(c, r, 288, 16, 8);
  },
});

TL.scenes.push({
  id: 2, name: 'Clockwork Greenhouse', sub: 'gears, glass and glowing orchids',
  seed: 2202, count: 9, kinds: ['flower', 'clock', 'wheel', 'bird', 'lantern', 'mushroom', 'teapot', 'sign', 'cat'],
  paint(c, r) {
    TL.sky(c, '#0d2b33', '#17454a', '#2a6b5e');
    TL.stars(c, r, 70, 150); TL.moon(c, 88, 58, 22, '#e8ffd8');
    // glass dome ribs
    c.strokeStyle = 'rgba(190,240,220,0.34)'; c.lineWidth = 2.4;
    for (let i = 0; i <= 8; i++) {
      c.beginPath(); c.moveTo(i * 80, TL.H);
      c.quadraticCurveTo(TL.W / 2 + (i - 4) * 46, -90, TL.W / 2 + (i - 4) * 26, -30); c.stroke();
    }
    [70, 150, 235, 325].forEach(y => { c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(TL.W / 2, y - 44, TL.W, y); c.stroke(); });
    // clockwork gears on the back wall
    const gear = (x, y, rad, col, teeth) => {
      c.fillStyle = col;
      for (let i = 0; i < teeth; i++) {
        const a = i / teeth * Math.PI * 2;
        c.save(); c.translate(x + Math.cos(a) * rad, y + Math.sin(a) * rad); c.rotate(a);
        c.fillRect(-4, -7, 10, 14); c.restore();
      }
      c.beginPath(); c.arc(x, y, rad, 0, 7); c.fill();
      c.fillStyle = '#12333a'; c.beginPath(); c.arc(x, y, rad * 0.62, 0, 7); c.fill();
      c.strokeStyle = col; c.lineWidth = 5;
      for (let i = 0; i < 4; i++) {
        const a = i / 4 * Math.PI * 2 + 0.4;
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * rad * 0.6, y + Math.sin(a) * rad * 0.6); c.stroke();
      }
      c.fillStyle = '#ffd97a'; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill();
    };
    gear(120, 130, 52, '#b8862e', 12); gear(232, 96, 34, '#8a6a3a', 10);
    gear(512, 118, 46, '#b8862e', 12); gear(414, 82, 27, '#7a9a8a', 9); gear(596, 208, 30, '#8a6a3a', 10);
    TL.clockFace(c, 320, 108, 40, 11, 58, '#b8862e');
    // plant shelves: pots, leaves, orchids in rows
    [238, 308, 378].forEach((y, row) => {
      c.fillStyle = '#4a3421'; c.fillRect(14, y + 16, TL.W - 28, 8);
      for (let x = 34; x < TL.W - 20; x += 42) {
        if (r() < 0.16) continue;
        TL.flowerPot(c, x + r() * 10, y + 8, TL.range(r, 0.72, 1.02), TL.pick(r, TL.LANTERN_COLORS));
      }
      TL.plants(c, r, y + 24, 12, TL.LANTERN_COLORS);
      if (row < 2) TL.stringLights(c, r, 8, y + 34, TL.W - 8, y + 30, 20, 15, 5.5, false);
    });
    // hanging vines + lanterns
    for (let i = 0; i < 16; i++) {
      const x = 24 + i * 40 + r() * 14, len = TL.range(r, 44, 118);
      c.strokeStyle = 'rgba(90,190,130,0.75)'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + 9, len * 0.55, x - 4, len); c.stroke();
      for (let j = 0; j < 6; j++) {
        c.fillStyle = TL.pick(r, ['#3f9e63', '#57b877', '#2e7d4f']);
        c.beginPath(); c.ellipse(x + (j % 2 ? 7 : -7), 12 + j * len / 6, 7, 4, j % 2 ? 0.6 : -0.6, 0, 7); c.fill();
      }
      if (i % 2) TL.lantern(c, x - 4, len + 14, 8, TL.pick(r, TL.LANTERN_COLORS), 'tall');
    }
    TL.groundBand(c, 402, '#1d4a3a', '#123327', r, 'rgba(160,255,200,0.15)');
    TL.plants(c, r, 428, 22, TL.LANTERN_COLORS);
    // watering cans + crates
    for (let i = 0; i < 5; i++) {
      const x = 56 + i * 128 + r() * 30;
      c.fillStyle = '#7a5a34'; c.fillRect(x, 398, 40, 28);
      c.strokeStyle = '#543e22'; c.lineWidth = 2.4; c.strokeRect(x, 398, 40, 28);
      c.beginPath(); c.moveTo(x, 398); c.lineTo(x + 40, 426); c.moveTo(x + 40, 398); c.lineTo(x, 426); c.stroke();
    }
  },
});

TL.scenes.push({
  id: 3, name: 'Moonlit Bakery Street', sub: 'warm windows, croissants and cats on roofs',
  seed: 3303, count: 10, kinds: ['sign', 'cat', 'lantern', 'teapot', 'umbrella', 'hat', 'flower', 'bird', 'flag', 'candle'],
  paint(c, r) {
    TL.sky(c, '#1a1440', '#372a63', '#5d4370');
    TL.stars(c, r, 130, 190); TL.moon(c, 320, 62, 34);
    for (let i = 0; i < 16; i++) TL.lantern(c, r() * TL.W, TL.range(r, 26, 150), TL.range(r, 5, 9.5), TL.pick(r, TL.LANTERN_COLORS), 'tall');
    // far rooftops silhouette
    c.fillStyle = '#241b47';
    let x = -10;
    while (x < TL.W) {
      const w = TL.range(r, 70, 120), h = TL.range(r, 120, 190);
      c.fillRect(x, 300 - h, w, h);
      c.beginPath(); c.moveTo(x - 5, 302 - h); c.lineTo(x + w / 2, 268 - h); c.lineTo(x + w + 5, 302 - h); c.closePath(); c.fill();
      for (let i = 0; i < 12; i++) { c.fillStyle = 'rgba(255,217,122,0.85)'; c.fillRect(x + 8 + r() * (w - 18), 312 - h + r() * (h - 30), 5, 7); c.fillStyle = '#241b47'; }
      x += w + 6;
    }
    TL.houses(c, r, 356, ['#7a4a52', '#8a5a44', '#6b4a6e', '#94624a', '#5d5278'], { hMin: 128, hMax: 196, roof: '#3d2b52' });
    // bakery display windows with bread
    [86, 300, 512].forEach(bx => {
      c.fillStyle = '#ffdf9e'; TL.rr(c, bx - 44, 292, 88, 52, 8); c.fill();
      c.strokeStyle = '#5d3421'; c.lineWidth = 4; c.stroke();
      for (let s = 0; s < 3; s++) {
        c.fillStyle = '#8a5a34'; c.fillRect(bx - 40, 308 + s * 15, 80, 3);
        for (let i = 0; i < 5; i++) {
          c.fillStyle = TL.pick(r, ['#e8a856', '#d98e3a', '#f2c078', '#c97b2e']);
          c.beginPath(); c.ellipse(bx - 30 + i * 15, 303 + s * 15, 6.4, 4.4, 0, 0, 7); c.fill();
        }
      }
      TL.signPost(c, bx, 292, 0.72, 'パン', '#fff3d6');
    });
    TL.groundBand(c, 356, '#4a3a5e', '#2c2145', r, 'rgba(255,220,160,0.2)');
    // cobblestones
    c.strokeStyle = 'rgba(190,170,230,0.3)'; c.lineWidth = 1.6;
    for (let row = 0; row < 4; row++) for (let i = 0; i < 16; i++) {
      c.beginPath(); c.ellipse(i * 42 + (row % 2) * 20, 372 + row * 18, 18, 7, 0, 0, 7); c.stroke();
    }
    // cafe tables with candles + teapots
    [130, 320, 510].forEach(tx => {
      c.fillStyle = '#3a2b52'; c.beginPath(); c.ellipse(tx, 384, 42, 10, 0, 0, 7); c.fill();
      c.fillRect(tx - 3, 384, 6, 34);
      TL.candle(c, tx - 18, 378, 0.8, '#fff3d6');
      TL.teapot(c, tx + 16, 374, 0.85, TL.pick(r, ['#c0392b', '#2471a3', '#148f77']));
      TL.umbrella(c, tx, 352, 1.05, TL.pick(r, TL.LANTERN_COLORS), true);
    });
    TL.stringLights(c, r, -6, 84, 320, 128, 40, 12, 11, true);
    TL.stringLights(c, r, 320, 128, TL.W + 6, 80, 42, 12, 11, true);
    TL.stringLights(c, r, -6, 176, TL.W + 6, 168, 48, 17, 7, false);
    TL.crowd(c, r, 404, 18, 22);
    TL.plants(c, r, 430, 14, ['#ff8fab', '#ffc94d', '#ff6b6b']);
  },
});

TL.scenes.push({
  id: 4, name: 'Coral Observatory', sub: 'a glass dome under a violet sea',
  seed: 4404, count: 10, kinds: ['fish', 'shell', 'coral', 'star', 'lantern', 'boat', 'sign', 'balloon', 'cat', 'flower'],
  paint(c, r) {
    TL.sky(c, '#0a2a52', '#0f4a6e', '#17708a');
    // god rays
    for (let i = 0; i < 7; i++) {
      const x = 40 + i * 92 + r() * 30;
      const g = c.createLinearGradient(x, 0, x + 60, TL.H);
      g.addColorStop(0, 'rgba(160,230,255,0.2)'); g.addColorStop(1, 'rgba(160,230,255,0)');
      c.fillStyle = g;
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 34, 0); c.lineTo(x + 110, TL.H); c.lineTo(x + 30, TL.H); c.closePath(); c.fill();
    }
    // bubbles + plankton sparkle
    for (let i = 0; i < 130; i++) {
      c.strokeStyle = 'rgba(200,240,255,0.55)'; c.lineWidth = 1.2;
      c.beginPath(); c.arc(r() * TL.W, r() * TL.H, TL.range(r, 1.4, 5.5), 0, 7); c.stroke();
    }
    for (let i = 0; i < 90; i++) { c.fillStyle = 'rgba(255,240,190,0.8)'; c.beginPath(); c.arc(r() * TL.W, r() * 330, 1.5, 0, 7); c.fill(); }
    // observatory dome on stilts
    c.fillStyle = '#2c4a6e'; c.fillRect(238, 300, 164, 62);
    c.fillStyle = 'rgba(160,220,255,0.4)';
    c.beginPath(); c.arc(320, 300, 96, Math.PI, 7); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(220,245,255,0.75)'; c.lineWidth = 2.6;
    c.beginPath(); c.arc(320, 300, 96, Math.PI, 7); c.stroke();
    for (let i = -3; i <= 3; i++) {
      c.beginPath(); c.moveTo(320 + i * 27, 300);
      c.quadraticCurveTo(320 + i * 34, 240, 320 + i * 13, 208); c.stroke();
    }
    [246, 272].forEach(y => { c.beginPath(); c.moveTo(320 - Math.sqrt(96 * 96 - (300 - y) ** 2), y); c.lineTo(320 + Math.sqrt(96 * 96 - (300 - y) ** 2), y); c.stroke(); });
    // telescope inside the dome
    c.save(); c.translate(320, 292); c.rotate(-0.62);
    c.fillStyle = '#b8862e'; TL.rr(c, -8, -86, 17, 76, 6); c.fill();
    c.fillStyle = '#8a6420'; c.fillRect(-11, -92, 23, 12);
    c.restore();
    c.strokeStyle = '#5d4a2e'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(320, 296); c.lineTo(296, 330); c.moveTo(320, 296); c.lineTo(346, 330); c.stroke();
    TL.clockFace(c, 320, 336, 19, 9, 20, '#b8862e');
    for (let i = 0; i < 6; i++) { c.fillStyle = '#ffd97a'; TL.rr(c, 252 + i * 24, 316, 13, 17, 4); c.fill(); }
    // fish schools
    for (let s = 0; s < 5; s++) {
      const sx = TL.range(r, 40, 520), sy = TL.range(r, 50, 210), col = TL.pick(r, TL.LANTERN_COLORS), flip = r() < 0.5;
      for (let i = 0; i < 9; i++) TL.fish(c, sx + (i % 3) * 34 + r() * 12, sy + Math.floor(i / 3) * 22 + r() * 8, TL.range(r, 0.42, 0.62), col, flip);
    }
    // jellyfish
    for (let i = 0; i < 6; i++) {
      const x = 50 + i * 108 + r() * 36, y = TL.range(r, 56, 150), col = TL.pick(r, ['#ff8fab', '#b388ff', '#6ecbff']);
      c.fillStyle = col + 'bb';
      c.beginPath(); c.arc(x, y, 17, Math.PI, 7); c.quadraticCurveTo(x, y + 10, x - 17, y); c.fill();
      c.strokeStyle = col; c.lineWidth = 2.2;
      for (let t = -2; t <= 2; t++) {
        c.beginPath(); c.moveTo(x + t * 6, y + 4);
        c.quadraticCurveTo(x + t * 6 + 7, y + 22, x + t * 6 - 3, y + 40); c.stroke();
      }
    }
    // seabed: sand, coral gardens, shells, kelp
    TL.groundBand(c, 378, '#c9a86a', '#8a6f42', r, 'rgba(255,240,200,0.35)');
    for (let i = 0; i < 13; i++) TL.coral(c, 26 + i * 50 + r() * 22, 414 + r() * 14, TL.range(r, 0.8, 1.35), TL.pick(r, ['#ff6b6b', '#ff8fab', '#b388ff', '#ff9f43']));
    for (let i = 0; i < 16; i++) TL.shell(c, r() * TL.W, 398 + r() * 34, TL.range(r, 0.5, 0.9), TL.pick(r, ['#ffd9e2', '#ffe9c4', '#d6f2ff']));
    for (let i = 0; i < 18; i++) {
      const x = r() * TL.W, h = TL.range(r, 60, 150);
      c.strokeStyle = 'rgba(46,160,110,0.8)'; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, TL.H);
      c.quadraticCurveTo(x + 16, TL.H - h * 0.55, x - 8, TL.H - h); c.stroke();
    }
    TL.stringLights(c, r, -6, 120, TL.W + 6, 104, 54, 15, 8.5, true);
  },
});
