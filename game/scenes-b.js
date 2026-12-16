// scenes-b.js — TWELVE LANTERNS atlas, scenes 5-8: Rainy Book Market,
// Rooftop Garden, Night Train Platform, Puppet Theatre.
// Rich seeded backdrops; identical on both panels before heroes are added.
'use strict';

TL.scenes.push({
  id: 5, name: 'Rainy Book Market', sub: 'umbrellas over a thousand spines',
  seed: 5505, count: 11, kinds: ['book', 'umbrella', 'sign', 'cat', 'lantern', 'teapot', 'hat', 'candle', 'bird', 'flower', 'suitcase'],
  paint(c, r) {
    TL.sky(c, '#232a4d', '#3a4470', '#54628c');
    TL.moon(c, 566, 58, 24, '#e8ecff');
    TL.houses(c, r, 318, ['#4a4266', '#5d4a5e', '#3d4a6e', '#66506a'], { hMin: 110, hMax: 178, roof: '#2c2a4d' });
    // market stalls: striped canopies over book tables
    [16, 172, 328, 484].forEach((sx, si) => {
      const aw = TL.LANTERN_COLORS[si % TL.LANTERN_COLORS.length];
      for (let s = 0; s < 8; s++) {
        c.fillStyle = s % 2 ? '#fff3d6' : aw;
        c.beginPath();
        c.moveTo(sx + s * 18, 196); c.lineTo(sx + (s + 1) * 18, 196);
        c.lineTo(sx + (s + 1) * 18 + 7, 226); c.lineTo(sx + s * 18 + 7, 226);
        c.closePath(); c.fill();
      }
      c.fillStyle = '#3a2a1e'; c.fillRect(sx + 4, 226, 5, 92); c.fillRect(sx + 138, 226, 5, 92);
      c.fillStyle = '#5d4037'; c.fillRect(sx, 316, 148, 10);
      TL.booksRow(c, r, sx + 8, 316, 62, 52);
      TL.booksRow(c, r, sx + 78, 316, 60, 44);
      TL.booksRow(c, r, sx + 8, 262, 132, 30);
      TL.lantern(c, sx + 74, 240, 9, TL.pick(r, TL.LANTERN_COLORS), 'round');
      TL.signPost(c, sx + 128, 300, 0.62, String(2 + si * 3), '#fff3d6');
    });
    TL.groundBand(c, 326, '#3a4066', '#232743', r, 'rgba(190,220,255,0.28)');
    // puddles with lantern reflections
    for (let i = 0; i < 12; i++) {
      const x = r() * TL.W, y = 344 + r() * 82;
      c.fillStyle = 'rgba(140,190,240,0.35)';
      c.beginPath(); c.ellipse(x, y, TL.range(r, 26, 58), 7, 0, 0, 7); c.fill();
      c.fillStyle = TL.pick(r, TL.LANTERN_COLORS) + '88';
      c.beginPath(); c.ellipse(x + TL.range(r, -16, 16), y, 9, 3, 0, 0, 7); c.fill();
      c.strokeStyle = 'rgba(220,240,255,0.6)'; c.lineWidth = 1.3;
      c.beginPath(); c.ellipse(x, y, 12 + r() * 10, 3.4, 0, 0, 7); c.stroke();
    }
    // rain streaks
    c.strokeStyle = 'rgba(200,228,255,0.42)'; c.lineWidth = 1.4;
    for (let i = 0; i < 240; i++) {
      const x = r() * (TL.W + 60) - 30, y = r() * TL.H;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x - 5, y + 15); c.stroke();
    }
    TL.stringLights(c, r, -6, 78, 320, 112, 38, 12, 10, true);
    TL.stringLights(c, r, 320, 112, TL.W + 6, 74, 40, 12, 10, true);
    TL.crowd(c, r, 392, 15, 30);
    [110, 300, 500].forEach(x => TL.umbrella(c, x + r() * 30, 366, 0.95, TL.pick(r, TL.LANTERN_COLORS), r() < 0.5));
  },
});

TL.scenes.push({
  id: 6, name: 'Rooftop Garden', sub: 'tomatoes, telescopes and city stars',
  seed: 6606, count: 11, kinds: ['flower', 'cat', 'lantern', 'bird', 'kite', 'teapot', 'mushroom', 'star', 'hat', 'sign', 'balloon'],
  paint(c, r) {
    TL.sky(c, '#191238', '#33255e', '#5d4370');
    TL.stars(c, r, 170, 230); TL.moon(c, 96, 64, 27);
    // city skyline with hundreds of windows
    let x = -8;
    while (x < TL.W) {
      const w = TL.range(r, 44, 84), h = TL.range(r, 90, 215), y = 318 - h;
      c.fillStyle = TL.pick(r, ['#241b47', '#2c214f', '#1e1a3e', '#33254f']);
      c.fillRect(x, y, w, h);
      if (r() < 0.5) { c.fillRect(x + w * 0.3, y - 16, w * 0.36, 16); }
      if (r() < 0.4) { c.strokeStyle = '#171233'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y - 30); c.stroke(); c.fillStyle = '#ff6b6b'; c.beginPath(); c.arc(x + w / 2, y - 32, 3, 0, 7); c.fill(); }
      for (let wy = y + 10; wy < 306; wy += 15) for (let wx = x + 7; wx < x + w - 8; wx += 14) {
        c.fillStyle = r() < 0.62 ? TL.pick(r, ['#ffd97a', '#ffe9a8', '#ffb35c', '#bfe8ff']) : '#171233';
        c.fillRect(wx, wy, 7, 9);
      }
      x += w + TL.range(r, 3, 12);
    }
    // rooftop deck
    TL.groundBand(c, 318, '#4a3560', '#2e2145', r, 'rgba(255,220,170,0.18)');
    c.strokeStyle = 'rgba(200,170,240,0.35)'; c.lineWidth = 2;
    for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 80, 318); c.lineTo(i * 80 - 30, TL.H); c.stroke(); }
    [348, 384, 418].forEach(y => { c.beginPath(); c.moveTo(0, y); c.lineTo(TL.W, y); c.stroke(); });
    // planter boxes with tomato vines + flowers
    [24, 196, 368, 520].forEach(px => {
      c.fillStyle = '#6b4a2e'; c.fillRect(px, 356, 104, 34);
      c.strokeStyle = '#4a3018'; c.lineWidth = 2.4; c.strokeRect(px, 356, 104, 34);
      c.beginPath(); c.moveTo(px, 373); c.lineTo(px + 104, 373); c.stroke();
      for (let i = 0; i < 5; i++) {
        const vx = px + 12 + i * 21;
        c.strokeStyle = '#2e7d4f'; c.lineWidth = 2.6;
        c.beginPath(); c.moveTo(vx, 358); c.quadraticCurveTo(vx + 8, 322, vx - 3, 296); c.stroke();
        for (let j = 0; j < 6; j++) {
          c.fillStyle = TL.pick(r, ['#3f9e63', '#57b877', '#2e7d4f']);
          c.beginPath(); c.ellipse(vx + (j % 2 ? 9 : -9), 348 - j * 10, 8, 4.6, j % 2 ? 0.6 : -0.6, 0, 7); c.fill();
        }
        for (let j = 0; j < 3; j++) { c.fillStyle = '#e74c3c'; c.beginPath(); c.arc(vx + TL.range(r, -9, 9), 300 + r() * 44, 4.6, 0, 7); c.fill(); }
      }
      TL.flowerPot(c, px + 52, 352, 0.9, TL.pick(r, TL.LANTERN_COLORS));
    });
    // pergola with vines + string lights
    c.fillStyle = '#4a3421';
    [150, 470].forEach(px => c.fillRect(px, 150, 10, 170));
    c.fillRect(128, 140, 384, 11);
    for (let i = 0; i < 12; i++) c.fillRect(140 + i * 33, 128, 8, 24);
    for (let i = 0; i < 60; i++) {
      c.fillStyle = TL.pick(r, ['#3f9e63', '#57b877', '#ff8fab', '#2e7d4f']);
      c.beginPath(); c.arc(132 + r() * 376, 122 + r() * 34, TL.range(r, 5, 10), 0, 7); c.fill();
    }
    TL.stringLights(c, r, 152, 156, 320, 190, 30, 9, 8.5, true);
    TL.stringLights(c, r, 320, 190, 476, 156, 30, 9, 8.5, true);
    TL.stringLights(c, r, -6, 96, 150, 146, 34, 7, 9, true);
    TL.stringLights(c, r, 482, 146, TL.W + 6, 92, 34, 7, 9, true);
    // telescope + watering can + bench
    c.save(); c.translate(566, 330); c.rotate(-0.7);
    c.fillStyle = '#b8862e'; TL.rr(c, -7, -62, 15, 56, 5); c.fill();
    c.restore();
    c.strokeStyle = '#5d4a2e'; c.lineWidth = 4.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(566, 334); c.lineTo(546, 366); c.moveTo(566, 334); c.lineTo(588, 366); c.stroke();
    c.fillStyle = '#5d4037'; c.fillRect(258, 398, 124, 9); c.fillRect(258, 378, 124, 8);
    c.fillRect(266, 386, 8, 34); c.fillRect(366, 386, 8, 34);
    TL.plants(c, r, 434, 20, TL.LANTERN_COLORS);
    TL.crowd(c, r, 412, 6, 14);
  },
});

TL.scenes.push({
  id: 7, name: 'Night Train Platform', sub: 'the 11:58 to somewhere warm',
  seed: 7707, count: 12, kinds: ['suitcase', 'clock', 'sign', 'lantern', 'cat', 'hat', 'book', 'umbrella', 'bird', 'flag', 'candle', 'wheel'],
  paint(c, r) {
    TL.sky(c, '#101736', '#232a52', '#3a4470');
    TL.stars(c, r, 110, 150); TL.moon(c, 584, 54, 23);
    // station roof trusses
    c.fillStyle = '#1c2044'; c.fillRect(0, 0, TL.W, 44);
    c.strokeStyle = 'rgba(160,180,240,0.5)'; c.lineWidth = 3;
    for (let x = 0; x <= TL.W; x += 80) {
      c.beginPath(); c.moveTo(x, 44); c.lineTo(x + 40, 6); c.lineTo(x + 80, 44); c.stroke();
      c.beginPath(); c.moveTo(x, 44); c.lineTo(x, 96); c.stroke();
    }
    c.fillStyle = '#ffd97a'; c.font = 'bold 21px Georgia,serif'; c.textAlign = 'center';
    c.fillText('· NIGHT LINE · PLATFORM 12 ·', TL.W / 2, 30);
    // the train: locomotive + carriages with lit windows
    const trainY = 168;
    c.fillStyle = '#274b63'; TL.rr(c, -16, trainY, 470, 118, 14); c.fill();
    c.fillStyle = '#1a3648'; c.fillRect(-16, trainY + 84, 470, 34);
    c.fillStyle = '#ffc94d'; c.fillRect(-16, trainY + 76, 470, 7);
    for (let i = 0; i < 9; i++) {
      const wx = 14 + i * 50;
      c.fillStyle = '#ffe9a8'; TL.rr(c, wx, trainY + 20, 36, 44, 9); c.fill();
      c.strokeStyle = '#12283a'; c.lineWidth = 3; c.stroke();
      if (r() < 0.8) { // passenger silhouette
        c.fillStyle = '#4a3a5e';
        c.beginPath(); c.arc(wx + 18, trainY + 44, 8.5, 0, 7); c.fill();
        c.beginPath(); c.ellipse(wx + 18, trainY + 66, 13, 10, 0, Math.PI, 7); c.fill();
        if (r() < 0.5) { c.fillRect(wx + 8, trainY + 33, 20, 4); c.fillRect(wx + 12, trainY + 26, 12, 8); }
      }
      if (r() < 0.4) { c.fillStyle = 'rgba(160,80,60,0.8)'; c.fillRect(wx, trainY + 20, 9, 44); }
    }
    // locomotive nose + chimney + headlamp
    c.fillStyle = '#1f4258'; TL.rr(c, 452, trainY + 26, 150, 92, 16); c.fill();
    c.fillStyle = '#ffc94d'; c.fillRect(452, trainY + 76, 150, 7);
    c.fillStyle = '#12283a'; c.fillRect(540, trainY - 16, 26, 44);
    c.fillStyle = 'rgba(240,244,255,0.75)';
    for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(556 + i * 13 + r() * 8, trainY - 26 - i * 9, 8 + i * 2.6, 0, 7); c.fill(); }
    TL.lantern(c, 592, trainY + 58, 13, '#ffc94d', 'round');
    c.fillStyle = '#ffe9a8'; TL.rr(c, 470, trainY + 40, 40, 34, 8); c.fill();
    c.fillStyle = '#c0392b'; c.beginPath(); c.arc(486, trainY + 98, 7, 0, 7); c.fill();
    // wheels + rails + sleepers
    for (let i = 0; i < 8; i++) TL.wheel(c, 42 + i * 76, trainY + 128, 0.92, '#2c2a3a');
    c.fillStyle = '#14142a'; c.fillRect(0, trainY + 146, TL.W, 26);
    c.strokeStyle = '#9aa8c8'; c.lineWidth = 3.4;
    [trainY + 150, trainY + 164].forEach(y => { c.beginPath(); c.moveTo(0, y); c.lineTo(TL.W, y); c.stroke(); });
    c.fillStyle = '#3a2c22';
    for (let x = 6; x < TL.W; x += 34) c.fillRect(x, trainY + 148, 20, 20);
    // platform
    TL.groundBand(c, 356, '#4a4266', '#2c2847', r, 'rgba(255,230,170,0.2)');
    c.fillStyle = '#ffc94d';
    for (let x = 4; x < TL.W; x += 44) c.fillRect(x, 362, 26, 6);
    // benches, luggage pile, departure board
    [70, 300, 512].forEach(bx => {
      c.fillStyle = '#5d4037'; c.fillRect(bx, 402, 108, 9); c.fillRect(bx, 380, 108, 8);
      c.fillRect(bx + 6, 388, 8, 34); c.fillRect(bx + 94, 388, 8, 34);
    });
    TL.suitcase(c, 214, 408, 0.95, '#7d3c98', true);
    TL.suitcase(c, 246, 414, 0.8, '#148f77', false);
    c.fillStyle = '#14142e'; TL.rr(c, 258, 52, 124, 74, 7); c.fill();
    c.strokeStyle = '#ffc94d'; c.lineWidth = 2.6; c.stroke();
    c.fillStyle = '#ffd97a'; c.font = 'bold 14px monospace'; c.textAlign = 'left';
    ['23:58  MOON BAY', '00:24  LANTERN PT', '01:10  STARFALL'].forEach((t, i) => c.fillText(t, 268, 76 + i * 20));
    TL.clockFace(c, 150, 92, 30, 11, 58, '#7a3b12');
    TL.clockFace(c, 496, 92, 30, 11, 58, '#7a3b12');
    TL.stringLights(c, r, -6, 104, 320, 134, 30, 13, 8, true);
    TL.stringLights(c, r, 320, 134, TL.W + 6, 104, 30, 13, 8, true);
    TL.crowd(c, r, 404, 14, 24);
  },
});

TL.scenes.push({
  id: 8, name: 'Puppet Theatre', sub: 'velvet curtains and wooden heroes',
  seed: 8808, count: 12, kinds: ['puppet', 'star', 'lantern', 'hat', 'candle', 'flag', 'bird', 'cat', 'sign', 'balloon', 'flower', 'teapot'],
  paint(c, r) {
    TL.sky(c, '#2a1030', '#451a4a', '#5e2456');
    // painted backdrop: castle, hills, painted stars
    TL.stars(c, r, 90, 200);
    TL.moon(c, 320, 74, 30, '#ffe9c4');
    c.fillStyle = '#3d2b5e';
    c.beginPath(); c.moveTo(0, 300);
    for (let x = 0; x <= TL.W; x += 46) c.lineTo(x, 272 + Math.sin(x * 0.016) * 22);
    c.lineTo(TL.W, 360); c.lineTo(0, 360); c.closePath(); c.fill();
    // castle centre-back
    c.fillStyle = '#5d4378';
    c.fillRect(272, 196, 96, 104); c.fillRect(244, 224, 34, 76); c.fillRect(362, 224, 34, 76);
    c.fillStyle = '#7d3c6e';
    [[320, 150, 58], [261, 192, 26], [379, 192, 26]].forEach(([x, y, w]) => {
      c.beginPath(); c.moveTo(x - w, y + 48); c.lineTo(x, y); c.lineTo(x + w, y + 48); c.closePath(); c.fill();
    });
    TL.flag(c, 320, 148, 0.8, '#ffc94d', false);
    for (let i = 0; i < 14; i++) { c.fillStyle = '#ffd97a'; TL.rr(c, 256 + r() * 128, 216 + r() * 66, 9, 13, 4); c.fill(); }
    c.fillStyle = '#2c1a3e'; TL.rr(c, 304, 256, 32, 44, 14); c.fill();
    // painted trees + houses flanking
    TL.tree(c, r, 120, 330, 1.05, ['#4a3a7a', '#5d4a8a', '#6b5a9e'], '#2c1a3e');
    TL.tree(c, r, 524, 330, 1.05, ['#4a3a7a', '#5d4a8a', '#6b5a9e'], '#2c1a3e');
    TL.houses(c, r, 336, ['#5e3a5e', '#6b4466'], { hMin: 52, hMax: 84, roof: '#3d2145' });
    // stage floor boards
    TL.groundBand(c, 336, '#8a5a34', '#5d3a1e', r, 'rgba(255,220,160,0.22)');
    c.strokeStyle = 'rgba(60,36,16,0.65)'; c.lineWidth = 2.4;
    for (let i = 0; i <= 10; i++) { c.beginPath(); c.moveTo(i * 64, 336); c.lineTo(i * 64 - 26, TL.H); c.stroke(); }
    // footlights
    for (let i = 0; i < 11; i++) TL.lantern(c, 36 + i * 57, 424, 8.5, TL.LANTERN_COLORS[i % TL.LANTERN_COLORS.length], 'round');
    // velvet curtains with folds + gold fringe, both sides and valance
    const curtain = (x0, w, dir) => {
      for (let i = 0; i < 9; i++) {
        const fx = x0 + dir * i * (w / 9);
        const g = c.createLinearGradient(fx, 0, fx + dir * w / 9, 0);
        g.addColorStop(0, '#6e1226'); g.addColorStop(0.5, '#a81c3c'); g.addColorStop(1, '#5e0f22');
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(fx, 0); c.lineTo(fx + dir * w / 9, 0);
        c.quadraticCurveTo(fx + dir * (w / 9 + 16), 210, fx + dir * 10, TL.H);
        c.lineTo(fx - dir * 8, TL.H);
        c.quadraticCurveTo(fx - dir * 4, 210, fx, 0);
        c.closePath(); c.fill();
      }
      c.fillStyle = '#ffc94d';
      for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(x0 + dir * (8 + i * 11), TL.H - 8, 3.4, 0, 7); c.fill(); }
    };
    curtain(0, 86, 1); curtain(TL.W, 86, -1);
    // valance swags across the top
    for (let s = 0; s < 5; s++) {
      const x = s * 128;
      const g = c.createLinearGradient(x, 0, x, 74);
      g.addColorStop(0, '#a81c3c'); g.addColorStop(1, '#6e1226');
      c.fillStyle = g;
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 128, 0);
      c.quadraticCurveTo(x + 64, 88, x, 0); c.closePath(); c.fill();
      c.strokeStyle = '#ffc94d'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(x + 4, 4); c.quadraticCurveTo(x + 64, 86, x + 124, 4); c.stroke();
      TL.star(c, x + 64, 34, 0.62, '#ffd97a');
    }
    // puppet cast on strings (backdrop troupe)
    TL.puppet(c, 176, 306, 1.05, '#148f77');
    TL.puppet(c, 464, 306, 1.05, '#ca6f1e');
    TL.puppet(c, 320, 322, 0.9, '#7d3c98');
    // props: crates, barrels, masks on the wings
    [104, 500].forEach(px => {
      c.fillStyle = '#7a5a34'; c.fillRect(px, 384, 44, 36);
      c.strokeStyle = '#543e22'; c.lineWidth = 2.4; c.strokeRect(px, 384, 44, 36);
      c.beginPath(); c.moveTo(px, 384); c.lineTo(px + 44, 420); c.stroke();
      c.fillStyle = '#8a6a42'; c.beginPath(); c.ellipse(px + 22, 372, 17, 13, 0, 0, 7); c.fill();
      c.strokeStyle = '#543e22'; c.beginPath(); c.ellipse(px + 22, 372, 17, 13, 0, 0, 7); c.stroke();
    });
    TL.stringLights(c, r, 92, 96, 320, 128, 34, 9, 7.5, false);
    TL.stringLights(c, r, 320, 128, 548, 96, 34, 9, 7.5, false);
  },
});
