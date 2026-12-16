// scenes-c.js — TWELVE LANTERNS atlas, scenes 9-12: Snowy Clock Square,
// Desert Caravan Camp, Firefly Forest Shrine, Grand Festival Finale.
// The finale stacks every motif of the atlas into one dense celebration.
'use strict';

TL.scenes.push({
  id: 9, name: 'Snowy Clock Square', sub: 'midnight bells and skating lanterns',
  seed: 9909, count: 13, kinds: ['snowman', 'clock', 'lantern', 'cat', 'hat', 'sign', 'umbrella', 'bird', 'star', 'flower', 'suitcase', 'candle', 'flag'],
  paint(c, r) {
    TL.sky(c, '#1c2a52', '#33507e', '#5a7cae');
    TL.stars(c, r, 90, 170); TL.moon(c, 104, 60, 26, '#f4f8ff');
    // clock tower centre
    c.fillStyle = '#4a4266'; c.fillRect(284, 118, 72, 218);
    c.fillStyle = '#3a3452'; c.fillRect(284, 118, 14, 218);
    c.fillStyle = '#2c4a6e';
    c.beginPath(); c.moveTo(272, 122); c.lineTo(320, 52); c.lineTo(368, 122); c.closePath(); c.fill();
    c.fillStyle = '#f4f8ff';
    c.beginPath(); c.moveTo(272, 122); c.lineTo(320, 52); c.lineTo(368, 122); c.lineTo(348, 122); c.lineTo(320, 74); c.lineTo(292, 122); c.closePath(); c.fill();
    TL.flag(c, 320, 50, 0.85, '#e74c3c', false);
    TL.clockFace(c, 320, 168, 34, 11, 59, '#7a3b12');
    for (let i = 0; i < 4; i++) { c.fillStyle = '#ffd97a'; TL.rr(c, 306, 222 + i * 27, 28, 17, 7); c.fill(); }
    c.fillStyle = '#2c2145'; TL.rr(c, 300, 292, 40, 44, 16); c.fill();
    TL.wreath = null;
    // snow-capped houses both sides
    TL.houses(c, r, 336, ['#5d5278', '#6b5a7a', '#4a5a7e', '#7a5a6e'], { hMin: 96, hMax: 158, roof: '#33507e' });
    // snowy ground + ice rink sheen
    TL.groundBand(c, 336, '#e8f0fc', '#b9cdea', r, 'rgba(255,255,255,0.85)');
    c.fillStyle = 'rgba(170,210,245,0.65)';
    c.beginPath(); c.ellipse(320, 398, 196, 30, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2;
    for (let i = 0; i < 9; i++) {
      c.beginPath(); c.ellipse(320 + TL.range(r, -60, 60), 398 + TL.range(r, -12, 12), TL.range(r, 30, 90), 9, 0, 0.2, 2.6); c.stroke();
    }
    // pine trees with snow + baubles
    const pine = (x, y, s) => {
      c.fillStyle = '#4a3421'; c.fillRect(x - 4 * s, y - 14 * s, 8 * s, 16 * s);
      [0, 1, 2].forEach(t => {
        const w = (46 - t * 11) * s, ty = y - 12 * s - t * 30 * s;
        c.fillStyle = '#1e5a44';
        c.beginPath(); c.moveTo(x - w, ty); c.lineTo(x, ty - 42 * s); c.lineTo(x + w, ty); c.closePath(); c.fill();
        c.fillStyle = 'rgba(244,248,255,0.9)';
        c.beginPath(); c.moveTo(x - w * 0.55, ty - 20 * s); c.lineTo(x, ty - 42 * s); c.lineTo(x + w * 0.55, ty - 20 * s);
        c.quadraticCurveTo(x, ty - 12 * s, x - w * 0.55, ty - 20 * s); c.fill();
      });
      for (let i = 0; i < 12; i++) {
        c.fillStyle = TL.pick(r, TL.LANTERN_COLORS);
        c.beginPath(); c.arc(x + TL.range(r, -30, 30) * s, y - TL.range(r, 18, 96) * s, 3.2 * s, 0, 7); c.fill();
      }
      TL.star(c, x, y - 112 * s, 0.55 * s, '#ffd97a');
    };
    pine(66, 352, 1.1); pine(574, 352, 1.1); pine(180, 344, 0.8); pine(464, 344, 0.8);
    // falling snow
    for (let i = 0; i < 260; i++) {
      c.fillStyle = `rgba(255,255,255,${0.45 + r() * 0.55})`;
      c.beginPath(); c.arc(r() * TL.W, r() * TL.H, TL.range(r, 1.2, 3.4), 0, 7); c.fill();
    }
    TL.stringLights(c, r, -6, 92, 320, 128, 40, 13, 10, true);
    TL.stringLights(c, r, 320, 128, TL.W + 6, 88, 42, 13, 10, true);
    TL.bunting(c, r, 66, 238, 284, 208, 30, 9);
    TL.bunting(c, r, 356, 208, 574, 238, 30, 9);
    TL.crowd(c, r, 404, 13, 24);
    TL.snowman(c, 140, 398, 0.95, '#2471a3');
    TL.snowman(c, 502, 402, 0.85, '#e74c3c');
  },
});

TL.scenes.push({
  id: 10, name: 'Desert Caravan Camp', sub: 'spice tents under a river of stars',
  seed: 10110, count: 14, kinds: ['tent', 'cactus', 'lantern', 'cat', 'sign', 'teapot', 'hat', 'wheel', 'flag', 'star', 'bird', 'suitcase', 'flower', 'candle'],
  paint(c, r) {
    TL.sky(c, '#1a1440', '#4a2a5e', '#8a4a5e');
    TL.stars(c, r, 220, 260);
    // milky way band
    for (let i = 0; i < 160; i++) {
      const t = r(), x = t * TL.W, y = 30 + t * 120 + (r() - 0.5) * 56;
      c.fillStyle = `rgba(230,235,255,${0.25 + r() * 0.6})`;
      c.beginPath(); c.arc(x, y, TL.range(r, 0.8, 2.2), 0, 7); c.fill();
    }
    TL.moon(c, 556, 66, 30, '#ffe9c4');
    // dunes
    const dune = (y, col, amp) => {
      c.fillStyle = col; c.beginPath(); c.moveTo(0, TL.H);
      for (let x = 0; x <= TL.W; x += 32) c.lineTo(x, y + Math.sin(x * 0.011 + y) * amp + Math.sin(x * 0.004) * amp * 0.7);
      c.lineTo(TL.W, TL.H); c.closePath(); c.fill();
    };
    dune(268, '#7a4a52', 17); dune(312, '#9c6248', 15); dune(362, '#c98a56', 13);
    // oasis pool
    c.fillStyle = '#2a7a9e';
    c.beginPath(); c.ellipse(118, 404, 96, 22, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(190,240,255,0.8)'; c.lineWidth = 2;
    for (let i = 0; i < 7; i++) { c.beginPath(); c.ellipse(118 + TL.range(r, -50, 50), 404 + TL.range(r, -8, 8), TL.range(r, 14, 40), 4.5, 0, 0, 7); c.stroke(); }
    for (let i = 0; i < 8; i++) TL.lantern(c, 44 + r() * 150, 396 + r() * 18, 5.5, TL.pick(r, TL.LANTERN_COLORS), 'round');
    // palm trees
    const palm = (x, y, s, lean) => {
      c.strokeStyle = '#6b4a2e'; c.lineWidth = 7 * s; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + lean * 22 * s, y - 62 * s, x + lean * 44 * s, y - 108 * s); c.stroke();
      const tx = x + lean * 44 * s, ty = y - 108 * s;
      c.strokeStyle = '#2e7d4f'; c.lineWidth = 4.4 * s;
      for (let i = 0; i < 8; i++) {
        const a = Math.PI * (0.08 + i * 0.12);
        c.beginPath(); c.moveTo(tx, ty);
        c.quadraticCurveTo(tx + Math.cos(a) * 44 * s, ty - Math.sin(a) * 34 * s - 8, tx + Math.cos(a) * 62 * s, ty - Math.sin(a) * 20 * s + 20 * s);
        c.stroke();
      }
      c.fillStyle = '#e8a856';
      for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(tx + TL.range(r, -9, 9), ty + 8 + r() * 8, 4 * s, 0, 7); c.fill(); }
    };
    palm(52, 398, 1.05, 1); palm(196, 392, 0.85, -1); palm(588, 386, 0.95, -1);
    // caravan tents row
    TL.tent(c, 300, 338, 1.5, '#ca6f1e', true);
    TL.tent(c, 428, 348, 1.25, '#922b6e', true);
    TL.tent(c, 540, 340, 1.35, '#148f77', false);
    TL.tent(c, 196, 356, 1.05, '#7d3c98', true);
    // camels (silhouette with saddle blankets)
    const camel = (x, y, s, blanket) => {
      c.save(); c.translate(x, y); c.scale(s, s);
      c.fillStyle = '#8a5f3a';
      c.beginPath(); c.ellipse(0, -26, 30, 15, 0, 0, 7); c.fill();
      c.beginPath(); c.arc(-12, -40, 12, 0, 7); c.arc(10, -41, 11, 0, 7); c.fill();
      c.strokeStyle = '#8a5f3a'; c.lineWidth = 9; c.lineCap = 'round';
      c.beginPath(); c.moveTo(24, -34); c.quadraticCurveTo(40, -52, 44, -66); c.stroke();
      c.fillStyle = '#8a5f3a'; c.beginPath(); c.ellipse(49, -68, 10, 6.5, 0.3, 0, 7); c.fill();
      c.lineWidth = 6;
      [[-20, 0], [-11, 2], [16, 2], [25, 0]].forEach(([dx, dy]) => {
        c.beginPath(); c.moveTo(dx, -16); c.lineTo(dx + dy, 16); c.stroke();
      });
      c.fillStyle = blanket; TL.rr(c, -17, -48, 34, 19, 4); c.fill();
      c.fillStyle = 'rgba(255,243,214,0.9)';
      for (let i = 0; i < 4; i++) c.fillRect(-14 + i * 8.5, -44, 4.5, 11);
      TL.lantern(c, 56, -58, 6, '#ffc94d', 'round');
      c.restore();
    };
    camel(112, 352, 0.92, '#c0392b'); camel(486, 398, 0.78, '#2471a3');
    // campfire + crates + spice sacks
    const fire = (x, y) => {
      const g = c.createRadialGradient(x, y - 12, 3, x, y - 12, 56);
      g.addColorStop(0, 'rgba(255,170,70,0.75)'); g.addColorStop(1, 'rgba(255,170,70,0)');
      c.fillStyle = g; c.beginPath(); c.arc(x, y - 12, 56, 0, 7); c.fill();
      c.strokeStyle = '#5d3a1e'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - 17, y); c.lineTo(x + 15, y - 7); c.moveTo(x + 17, y); c.lineTo(x - 15, y - 7); c.stroke();
      ['#e74c3c', '#ff9f43', '#ffd97a'].forEach((col, i) => {
        c.fillStyle = col;
        c.beginPath(); c.ellipse(x + (i - 1) * 6, y - 15 - i * 3, 8 - i * 2, 15 - i * 3.4, (i - 1) * 0.24, 0, 7); c.fill();
      });
      for (let i = 0; i < 12; i++) { c.fillStyle = '#ffcf7a'; c.beginPath(); c.arc(x + TL.range(r, -16, 16), y - 26 - r() * 34, 1.7, 0, 7); c.fill(); }
    };
    fire(356, 416); fire(84, 356);
    for (let i = 0; i < 7; i++) {
      const x = 250 + i * 52 + r() * 18, y = 402 + (i % 2) * 16;
      c.fillStyle = TL.pick(r, ['#c98a56', '#a8743f', '#8a5f3a']);
      c.beginPath(); c.ellipse(x, y, 15, 12, 0, 0, 7); c.fill();
      c.fillStyle = TL.pick(r, ['#e74c3c', '#f2c078', '#57b877', '#b388ff']);
      c.beginPath(); c.ellipse(x, y - 10, 11, 5, 0, 0, 7); c.fill();
    }
    TL.cactus(c, 40, 330, 0.9, '#1e8449', true);
    TL.cactus(c, 616, 322, 0.8, '#148f77', false);
    TL.stringLights(c, r, 196, 286, 356, 262, 30, 8, 8, true);
    TL.stringLights(c, r, 356, 262, 540, 274, 30, 9, 8, true);
    TL.crowd(c, r, 424, 10, 12);
    // sand sparkle
    for (let i = 0; i < 200; i++) { c.fillStyle = 'rgba(255,230,180,0.35)'; c.fillRect(r() * TL.W, 330 + r() * 104, 2.6, 1.6); }
  },
});

TL.scenes.push({
  id: 11, name: 'Firefly Forest Shrine', sub: 'stone lanterns and a thousand green sparks',
  seed: 11111, count: 16, kinds: ['lantern', 'mushroom', 'cat', 'bird', 'flower', 'sign', 'star', 'candle', 'flag', 'teapot', 'hat', 'umbrella', 'book', 'pumpkin', 'shell', 'kite'],
  paint(c, r) {
    TL.sky(c, '#0a2418', '#123a28', '#1e5a3c');
    TL.stars(c, r, 80, 160); TL.moon(c, 320, 58, 25, '#eaffd8');
    // layered forest silhouettes
    [0.5, 0.75, 1].forEach((depth, li) => {
      c.fillStyle = ['#123a28', '#0e2f20', '#09241a'][li];
      let x = -20;
      while (x < TL.W + 20) {
        const w = TL.range(r, 46, 86) * depth + 22, h = TL.range(r, 130, 230) * depth + 40, y = 368;
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + w / 2, y - h); c.lineTo(x + w, y); c.closePath(); c.fill();
        c.fillRect(x + w / 2 - 4, y - 22, 8, 26);
        x += w * 0.72;
      }
    });
    // shrine gate (torii) centre
    c.fillStyle = '#b03a2e';
    c.fillRect(238, 128, 164, 15); c.fillRect(254, 168, 132, 11);
    c.fillRect(266, 128, 17, 208); c.fillRect(357, 128, 17, 208);
    c.fillStyle = '#8a2a20'; c.fillRect(238, 128, 164, 5);
    TL.lantern(c, 320, 196, 15, '#ffc94d', 'tall');
    TL.signPost(c, 320, 252, 0.9, '森', '#fff3d6');
    // shrine building behind the gate
    c.fillStyle = '#4a3421'; c.fillRect(272, 262, 96, 74);
    c.fillStyle = '#2c4a3a';
    c.beginPath(); c.moveTo(254, 266); c.lineTo(320, 222); c.lineTo(386, 266); c.closePath(); c.fill();
    c.fillStyle = '#ffd97a'; TL.rr(c, 298, 288, 44, 48, 6); c.fill();
    c.strokeStyle = '#7a3b12'; c.lineWidth = 3; c.stroke();
    c.beginPath(); c.moveTo(320, 288); c.lineTo(320, 336); c.stroke();
    // stone lanterns lining the path
    const stoneLantern = (x, y, s) => {
      c.fillStyle = '#6e7a72';
      c.fillRect(x - 4 * s, y - 30 * s, 8 * s, 32 * s);
      c.fillRect(x - 12 * s, y + 2 * s, 24 * s, 6 * s);
      TL.rr(c, x - 11 * s, y - 48 * s, 22 * s, 19 * s, 3); c.fill();
      c.fillStyle = '#ffd97a'; TL.rr(c, x - 6.5 * s, y - 44 * s, 13 * s, 11 * s, 2); c.fill();
      c.fillStyle = '#5a665e';
      c.beginPath(); c.moveTo(x - 16 * s, y - 48 * s); c.lineTo(x, y - 64 * s); c.lineTo(x + 16 * s, y - 48 * s); c.closePath(); c.fill();
    };
    [86, 176, 464, 554].forEach((x, i) => stoneLantern(x, 384 + (i % 2) * 18, 1.05));
    stoneLantern(238, 356, 0.8); stoneLantern(402, 356, 0.8);
    // path + ground
    TL.groundBand(c, 336, '#1e5a3c', '#0e3320', r, 'rgba(190,255,210,0.16)');
    c.fillStyle = '#8a7a5e';
    c.beginPath(); c.moveTo(292, 336); c.lineTo(348, 336); c.lineTo(404, TL.H); c.lineTo(236, TL.H); c.closePath(); c.fill();
    c.fillStyle = 'rgba(70,58,40,0.6)';
    for (let i = 0; i < 16; i++) { c.beginPath(); c.ellipse(320 + TL.range(r, -52, 52), 348 + r() * 84, TL.range(r, 12, 24), 5, 0, 0, 7); c.fill(); }
    TL.tree(c, r, 84, 368, 1.25, ['#1e6b46', '#2e8a58', '#3fae6e'], '#2c2016');
    TL.tree(c, r, 560, 368, 1.25, ['#1e6b46', '#2e8a58', '#3fae6e'], '#2c2016');
    TL.plants(c, r, 428, 30, ['#b8ff9e', '#ff8fab', '#ffd97a', '#95d5b2']);
    for (let i = 0; i < 12; i++) TL.mushroom(c, r() * TL.W, 396 + r() * 34, TL.range(r, 0.55, 1), TL.pick(r, ['#e74c3c', '#7d3c98', '#2ec4b6']), true);
    // fireflies everywhere
    for (let i = 0; i < 150; i++) {
      const x = r() * TL.W, y = 60 + r() * 360;
      const g = c.createRadialGradient(x, y, 0.5, x, y, 9);
      g.addColorStop(0, 'rgba(220,255,160,0.95)'); g.addColorStop(1, 'rgba(220,255,160,0)');
      c.fillStyle = g; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill();
    }
    TL.stringLights(c, r, 84, 150, 266, 140, 36, 8, 8, true);
    TL.stringLights(c, r, 374, 140, 560, 150, 36, 8, 8, true);
    TL.bunting(c, r, 252, 176, 388, 176, 22, 7);
    TL.crowd(c, r, 420, 8, 14);
  },
});

TL.scenes.push({
  id: 12, name: 'Grand Festival Finale', sub: 'every lantern in the atlas, lit at once',
  seed: 12112, count: 18, kinds: ['lantern', 'balloon', 'flag', 'star', 'kite', 'cat', 'sign', 'hat', 'umbrella', 'flower', 'teapot', 'bird', 'candle', 'puppet', 'boat', 'clock', 'book', 'snowman'],
  paint(c, r) {
    TL.sky(c, '#160f3d', '#372a63', '#6e3560');
    TL.stars(c, r, 170, 210);
    TL.fireworks(c, r, 5);
    TL.moon(c, 320, 66, 36);
    // ferris wheel silhouette right
    c.save(); c.translate(528, 196);
    c.strokeStyle = 'rgba(255,201,77,0.9)'; c.lineWidth = 3.4;
    c.beginPath(); c.arc(0, 0, 86, 0, 7); c.stroke();
    c.beginPath(); c.arc(0, 0, 62, 0, 7); c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 86, Math.sin(a) * 86); c.stroke();
      TL.lantern(c, Math.cos(a) * 86, Math.sin(a) * 86 + 13, 8, TL.LANTERN_COLORS[i % TL.LANTERN_COLORS.length], 'round');
    }
    c.strokeStyle = '#3a2b52'; c.lineWidth = 7;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(-44, 140); c.moveTo(0, 0); c.lineTo(44, 140); c.stroke();
    TL.star(c, 0, 0, 0.9, '#ffd97a');
    c.restore();
    // pagoda left
    const pagoda = (x, y, s) => {
      c.fillStyle = '#7a2e3e';
      for (let t = 0; t < 4; t++) {
        const w = (92 - t * 17) * s, ty = y - t * 52 * s;
        c.fillRect(x - w / 2 + 10 * s, ty - 40 * s, w - 20 * s, 40 * s);
        c.fillStyle = '#ffd97a';
        for (let i = 0; i < 3; i++) c.fillRect(x - w / 2 + 18 * s + i * (w - 36 * s) / 2, ty - 32 * s, 10 * s, 14 * s);
        c.fillStyle = '#3d2b52';
        c.beginPath(); c.moveTo(x - w / 2 - 8 * s, ty - 38 * s);
        c.quadraticCurveTo(x, ty - 66 * s, x + w / 2 + 8 * s, ty - 38 * s);
        c.quadraticCurveTo(x, ty - 50 * s, x - w / 2 - 8 * s, ty - 38 * s); c.fill();
        c.fillStyle = '#7a2e3e';
      }
      TL.lantern(c, x, y - 224 * s, 9 * s, '#ffc94d', 'tall');
    };
    pagoda(104, 348, 1.02);
    // festival street of stalls + houses centre
    TL.houses(c, r, 348, ['#8a5a7a', '#9c6248', '#7a6a9e', '#b07a52', '#6e7aa8'], { hMin: 84, hMax: 140, roof: '#372a52' });
    [196, 320, 444].forEach((sx, si) => {
      const aw = TL.LANTERN_COLORS[(si + 2) % TL.LANTERN_COLORS.length];
      for (let s = 0; s < 7; s++) {
        c.fillStyle = s % 2 ? '#fff3d6' : aw;
        c.beginPath();
        c.moveTo(sx - 52 + s * 15, 282); c.lineTo(sx - 52 + (s + 1) * 15, 282);
        c.lineTo(sx - 46 + (s + 1) * 15, 306); c.lineTo(sx - 46 + s * 15, 306);
        c.closePath(); c.fill();
      }
      c.fillStyle = '#5d4037'; c.fillRect(sx - 52, 338, 110, 10);
      for (let i = 0; i < 7; i++) TL.lantern(c, sx - 40 + i * 14, 326, 6, TL.pick(r, TL.LANTERN_COLORS), 'round');
      TL.signPost(c, sx + 44, 330, 0.6, String(7 + si * 5), '#fff3d6');
    });
    TL.groundBand(c, 348, '#4a3560', '#2c1e47', r, 'rgba(255,220,170,0.25)');
    // confetti carpet
    for (let i = 0; i < 320; i++) {
      c.fillStyle = TL.pick(r, TL.LANTERN_COLORS);
      c.save(); c.translate(r() * TL.W, 352 + r() * 84); c.rotate(r() * 3);
      c.fillRect(-3, -1.4, 6, 2.8); c.restore();
    }
    // lantern canopy: dense strings overhead
    TL.stringLights(c, r, -6, 66, 320, 108, 42, 14, 11.5, true);
    TL.stringLights(c, r, 320, 108, TL.W + 6, 62, 44, 14, 11.5, true);
    TL.stringLights(c, r, -6, 146, 320, 182, 46, 15, 9.5, true);
    TL.stringLights(c, r, 320, 182, TL.W + 6, 142, 46, 15, 9.5, true);
    TL.bunting(c, r, -6, 214, 320, 240, 36, 13);
    TL.bunting(c, r, 320, 240, TL.W + 6, 210, 36, 13);
    // floating sky lanterns rising
    for (let i = 0; i < 22; i++) TL.lantern(c, r() * TL.W, TL.range(r, 24, 190), TL.range(r, 5, 10), TL.pick(r, TL.LANTERN_COLORS), 'tall');
    TL.crowd(c, r, 404, 26, 28);
    TL.plants(c, r, 434, 16, TL.LANTERN_COLORS);
  },
});
