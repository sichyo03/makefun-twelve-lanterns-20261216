// diff-engine.js — the difference system of TWELVE LANTERNS.
// Each scene declares hero-object kinds; this engine places them on a seeded
// spread (so both panels agree), assigns each a fair, named alteration for
// the CHANGED panel (colour swap, vanished, appeared, flipped, grown,
// moved, pattern or number change) and paints heroes in either state.
// One job: differences — placement, alteration, naming, hit-testing.
'use strict';

const D = TL.diff = {};

// kind: [label, zoneY0, zoneY1, colourA, colourB, nameA, nameB]
D.KINDS = {
  lantern:  ['lantern', 56, 190, '#2ec4b6', '#ffc94d', 'teal', 'gold'],
  balloon:  ['balloon', 60, 180, '#ff6b6b', '#6ecbff', 'red', 'blue'],
  kite:     ['kite', 60, 170, '#ff8fab', '#2ec4b6', 'pink', 'teal'],
  flag:     ['flag', 66, 200, '#ff6b6b', '#95d5b2', 'red', 'green'],
  star:     ['hanging star', 56, 170, '#ffd97a', '#ff8fab', 'gold', 'pink'],
  sign:     ['number sign', 120, 300, '#fff3d6', '#ffe1ec', 'cream', 'pink'],
  clock:    ['clock', 90, 240, '#7a3b12', '#2471a3', 'brown-rimmed', 'blue-rimmed'],
  book:     ['book', 150, 320, '#c0392b', '#2471a3', 'red', 'blue'],
  teapot:   ['teapot', 200, 340, '#2ec4b6', '#ff8fab', 'teal', 'pink'],
  umbrella: ['umbrella', 170, 320, '#ff6b6b', '#b388ff', 'red', 'violet'],
  hat:      ['top hat', 180, 330, '#33254f', '#7d3c98', 'dark', 'purple'],
  candle:   ['candle', 190, 340, '#fff3d6', '#ff8fab', 'cream', 'pink'],
  flower:   ['flower pot', 230, 370, '#ff8fab', '#6ecbff', 'pink', 'blue'],
  cat:      ['cat', 260, 385, '#3d3654', '#e67e22', 'shadow-grey', 'ginger'],
  bird:     ['bird', 90, 260, '#6ecbff', '#ff9f43', 'blue', 'orange'],
  boat:     ['sailboat', 270, 380, '#c0392b', '#2471a3', 'red-hulled', 'blue-hulled'],
  fish:     ['fish', 250, 385, '#ff9f43', '#2ec4b6', 'orange', 'teal'],
  shell:    ['shell', 280, 395, '#ff8fab', '#ffc94d', 'pink', 'gold'],
  coral:    ['coral', 260, 390, '#ff6b6b', '#b388ff', 'red', 'violet'],
  mushroom: ['mushroom', 270, 395, '#e74c3c', '#7d3c98', 'red', 'purple'],
  pumpkin:  ['pumpkin', 270, 390, '#e67e22', '#95d5b2', 'orange', 'green'],
  snowman:  ['snowman', 250, 380, '#e74c3c', '#2471a3', 'red-scarfed', 'blue-scarfed'],
  tent:     ['tent', 240, 370, '#ca6f1e', '#148f77', 'amber', 'teal'],
  cactus:   ['cactus', 240, 380, '#1e8449', '#148f77', 'green', 'teal-green'],
  wheel:    ['cart wheel', 230, 370, '#a0522d', '#2471a3', 'wooden', 'blue'],
  suitcase: ['suitcase', 250, 385, '#922b21', '#1a5276', 'red', 'navy'],
  puppet:   ['puppet', 150, 320, '#c0392b', '#2471a3', 'red-coated', 'blue-coated'],
};
D.VARIANTS = ['colour', 'missing', 'extra', 'flip', 'size', 'moved', 'pattern'];

// Build the difference list for one scene: exact count, spread placement
// (min distance so markers never overlap), variants cycled and shuffled.
D.build = function (scene) {
  const r = TL.rng(scene.seed * 7919 + 13);
  const variants = [];
  for (let i = 0; i < scene.count; i++) variants.push(D.VARIANTS[i % D.VARIANTS.length]);
  for (let i = variants.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1)); [variants[i], variants[j]] = [variants[j], variants[i]];
  }
  const diffs = [];
  let guard = 0;
  while (diffs.length < scene.count && guard++ < 4000) {
    const kind = scene.kinds[diffs.length % scene.kinds.length];
    const meta = D.KINDS[kind];
    const x = TL.range(r, 52, TL.W - 52);
    const y = TL.range(r, meta[1], meta[2]);
    const minD = scene.count > 14 ? 74 : 88;
    if (diffs.some(d => Math.hypot(d.x - x, d.y - y) < minD)) continue;
    const variant = variants[diffs.length];
    diffs.push({
      id: diffs.length, kind, variant, x, y, r: 36,
      num: 3 + Math.floor(r() * 40), numAlt: 3 + Math.floor(r() * 40),
      scale: TL.range(r, 0.92, 1.12), found: false,
    });
    const d = diffs[diffs.length - 1];
    if (d.numAlt === d.num) d.numAlt += 7;
    d.name = D.nameOf(d);
  }
  return diffs;
};

D.nameOf = function (d) {
  const m = D.KINDS[d.kind], label = m[0];
  switch (d.variant) {
    case 'colour': return `the ${m[5]} ${label} turned ${m[6]}`;
    case 'missing': return `the ${label} vanished`;
    case 'extra': return `a new ${label} appeared`;
    case 'flip': return `the ${label} flipped around`;
    case 'size': return `the ${label} grew bigger`;
    case 'moved': return `the ${label} moved house`;
    case 'pattern':
      return d.kind === 'sign' ? `sign ${d.num} became ${d.numAlt}`
        : d.kind === 'clock' ? 'the clock hands jumped'
        : d.kind === 'book' ? 'the book title changed'
        : `the ${label} changed its pattern`;
    default: return `the ${label} changed`;
  }
};

// Paint one hero object. alt=false paints the ORIGINAL panel version,
// alt=true paints the CHANGED panel version of the same difference.
D.paintHero = function (c, d, alt) {
  if (alt && d.variant === 'missing') return;
  if (!alt && d.variant === 'extra') return;
  const m = D.KINDS[d.kind];
  const col = alt && d.variant === 'colour' ? m[4] : m[3];
  const colB = alt && d.variant === 'colour' ? m[3] : m[4];
  let x = d.x, y = d.y, s = d.scale;
  if (alt && d.variant === 'moved') { x += 38; y -= 16; }
  if (alt && d.variant === 'size') s *= 1.42;
  const flip = alt && d.variant === 'flip';
  const pat = alt && d.variant === 'pattern';
  // soft contact shadow / glow so the hero sits inside the scene
  c.fillStyle = 'rgba(8,8,24,0.28)';
  c.beginPath(); c.ellipse(x, y + 20 * s, 24 * s, 6 * s, 0, 0, 7); c.fill();
  switch (d.kind) {
    case 'lantern': TL.lantern(c, x, y, 19 * s, col, pat ? 'tall' : 'round'); break;
    case 'balloon': TL.balloon(c, x, y, s, col, pat); break;
    case 'kite': TL.kite(c, x, y, s, col, colB); if (flip) { /* kite flip reads via tail */ } break;
    case 'flag': TL.flag(c, x, y, s, col, flip); break;
    case 'star': TL.star(c, x, y, s * (pat ? 1.25 : 1), col); break;
    case 'sign': TL.signPost(c, x, y, s, String(pat ? d.numAlt : d.num), col); break;
    case 'clock': TL.clockFace(c, x, y, 23 * s, pat ? 9 : 7, pat ? 40 : 5, col); break;
    case 'book': TL.book(c, x, y, s, col, pat ? 'Z' : 'A'); break;
    case 'teapot': TL.teapot(c, x, y, s, col); break;
    case 'umbrella': TL.umbrella(c, x, y, s, col, pat); break;
    case 'hat': TL.hat(c, x, y, s, col, pat ? '#2ec4b6' : '#c0392b'); break;
    case 'candle': TL.candle(c, x, y, s, col); break;
    case 'flower': TL.flowerPot(c, x, y, s, col); break;
    case 'cat': c.save(); if (flip) { c.translate(x * 2, 0); c.scale(-1, 1); } TL.cat(c, x, y, s, col); c.restore(); break;
    case 'bird': TL.bird(c, x, y, s, col, flip); break;
    case 'boat': TL.boat(c, x, y, s, col, pat ? '#ffd97a' : '#fff3d6'); break;
    case 'fish': TL.fish(c, x, y, s, col, flip); break;
    case 'shell': TL.shell(c, x, y, s, col); break;
    case 'coral': TL.coral(c, x, y, s, col); break;
    case 'mushroom': TL.mushroom(c, x, y, s, col, !pat); break;
    case 'pumpkin': TL.pumpkin(c, x, y, s, col); break;
    case 'snowman': TL.snowman(c, x, y, s, col); break;
    case 'tent': TL.tent(c, x, y, s, col, pat); break;
    case 'cactus': TL.cactus(c, x, y, s, col, pat); break;
    case 'wheel': TL.wheel(c, x, y, s, col); break;
    case 'suitcase': TL.suitcase(c, x, y, s, col, pat); break;
    case 'puppet': TL.puppet(c, x, y, s, col); break;
    default: TL.lantern(c, x, y, 18 * s, col, 'round');
  }
  if (flip && !['flag', 'bird', 'fish', 'cat'].includes(d.kind)) {
    // generic flip cue: a mirrored ribbon tag under the object
    c.save(); c.translate(x, y + 26 * s); c.scale(-1, 1);
    c.fillStyle = '#ffd97a';
    c.beginPath(); c.moveTo(-12, 0); c.lineTo(10, -5); c.lineTo(10, 5); c.closePath(); c.fill();
    c.restore();
  }
};

// Paint a whole panel: scene backdrop (seeded, identical) + heroes.
D.paintPanel = function (canvas, scene, diffs, alt) {
  const c = canvas.getContext('2d');
  c.clearRect(0, 0, TL.W, TL.H);
  scene.paint(c, TL.rng(scene.seed));
  // heroes back-to-front by y so lower ones overlap naturally
  [...diffs].sort((a, b) => a.y - b.y).forEach(d => D.paintHero(c, d, alt));
  // vignette frame inside the panel
  const v = c.createRadialGradient(TL.W / 2, TL.H / 2, TL.H * 0.42, TL.W / 2, TL.H / 2, TL.W * 0.72);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(5,5,20,0.34)');
  c.fillStyle = v; c.fillRect(0, 0, TL.W, TL.H);
};

// Nearest unfound difference within click radius of (x,y), or null.
D.hit = function (diffs, x, y) {
  let best = null, bestD = 1e9;
  for (const d of diffs) {
    if (d.found) continue;
    const spots = [[d.x, d.y]];
    if (d.variant === 'moved') spots.push([d.x + 38, d.y - 16]);
    for (const [sx, sy] of spots) {
      const dist = Math.hypot(sx - x, sy - y);
      if (dist < d.r && dist < bestD) { best = d; bestD = dist; }
    }
  }
  return best;
};
D.quadrantOf = d => (d.x >= TL.W / 2 ? 1 : 0) + (d.y >= TL.H / 2 ? 2 : 0);
