// game.js — TWELVE LANTERNS play loop. Owns state (scene, mode, timer,
// streak, score), input (clicks on either panel, keyboard crosshair),
// feedback (rings, sparkles, floating points, named-find toasts), hints,
// pause/win overlays, localStorage bests and the ?shot= staging used for
// the entry screenshots. Painting lives in paint-kit/scenes/diff-engine.
'use strict';
(function () {
  const $ = id => document.getElementById(id);
  const canvasA = $('canvasA'), canvasB = $('canvasB');
  const overA = $('overlayA'), overB = $('overlayB');
  const TOTAL = TL.scenes.reduce((n, s) => n + s.count, 0); // 144

  const state = {
    sceneIdx: 11, mode: 'campaign', diffs: [], found: 0,
    score: 0, streak: 0, timeLeft: 0, timeTotal: 1, running: false,
    paused: false, over: false, hintsUsed: 0, wrongs: 0,
    hintQuad: -1, hintUntil: 0, particles: [], floaters: [],
    cross: { panel: 1, x: TL.W / 2, y: TL.H / 2, on: false },
    completed: new Set(), lastTickSec: -1,
  };
  let best = 0;
  try { best = Number(localStorage.getItem('twelve-lanterns-best') || 0) || 0; } catch (e) { /* private mode */ }

  const scene = () => TL.scenes[state.sceneIdx];
  const timeFor = s => Math.round((70 + s.count * 11) * (state.mode === 'blitz' ? 0.5 : 1));
  const fmt = sec => `${Math.floor(Math.max(0, sec) / 60)}:${String(Math.floor(Math.max(0, sec) % 60)).padStart(2, '0')}`;

  // ---------- scene select + progress strip ----------
  const selBox = $('sceneSelect'), strip = $('progressStrip');
  TL.scenes.forEach((s, i) => {
    const b = document.createElement('button');
    b.textContent = s.id; b.title = `${s.id}. ${s.name} — ${s.count} differences`;
    b.addEventListener('click', () => { TL.audio.unlock(); startScene(i, true); });
    selBox.appendChild(b);
    const d = document.createElement('div');
    d.className = 'dot'; d.textContent = s.id; d.title = s.name;
    strip.appendChild(d);
  });

  function startScene(idx, resetScore) {
    state.sceneIdx = idx;
    if (resetScore) state.score = 0;
    state.diffs = TL.diff.build(scene());
    state.found = 0; state.streak = 0; state.hintsUsed = 0; state.wrongs = 0;
    state.paused = false; state.over = false; state.hintQuad = -1;
    state.particles = []; state.floaters = [];
    state.timeTotal = timeFor(scene());
    state.timeLeft = state.mode === 'relaxed' ? Infinity : state.timeTotal;
    state.running = true; state.lastTickSec = -1;
    TL.diff.paintPanel(canvasA, scene(), state.diffs, false);
    TL.diff.paintPanel(canvasB, scene(), state.diffs, true);
    $('overlayCard').classList.add('hidden');
    $('pauseBtn').textContent = '⏸ Pause';
    syncHud();
    toast(`<b>${scene().name}</b> — find all ${scene().count} differences!`);
  }

  function syncHud() {
    const s = scene(), left = s.count - state.found;
    $('sceneName').textContent = `${s.id}/12 · ${s.name}`;
    $('sceneSub').textContent = `${s.sub} · ${s.count} differences hidden here`;
    $('foundCount').textContent = `${state.found}/${s.count}`;
    $('leftCount').textContent = left;
    $('streak').textContent = `🔥 ×${Math.min(5, 1 + state.streak)}`;
    $('score').textContent = state.score.toLocaleString('en-US');
    $('bestLine').textContent = `best ${best.toLocaleString('en-US')} · atlas ${TOTAL} differences`;
    [...selBox.children].forEach((b, i) => {
      b.classList.toggle('active', i === state.sceneIdx);
      b.classList.toggle('done', state.completed.has(i));
    });
    [...strip.children].forEach((d, i) => {
      d.className = 'dot' + (i === state.sceneIdx ? ' now' : state.completed.has(i) ? ' done' : '');
    });
    syncTimer();
  }
  function syncTimer() {
    const t = $('timerText'), bar = $('timerBar');
    if (state.mode === 'relaxed') {
      t.textContent = '🌙 no timer'; t.classList.remove('low');
      bar.style.width = '100%'; return;
    }
    t.textContent = `⏳ ${fmt(state.timeLeft)}`;
    t.classList.toggle('low', state.timeLeft <= 20 && state.running && !state.over);
    bar.style.width = `${Math.max(0, Math.min(100, state.timeLeft / state.timeTotal * 100))}%`;
  }

  let toastTimer = 0;
  function toast(html, ms) {
    const el = $('toast');
    el.innerHTML = html; el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), ms || 2600);
  }

  // ---------- marking ----------
  function burst(x, y) {
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, v = 40 + Math.random() * 130;
      state.particles.push({
        x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 46,
        life: 0.75 + Math.random() * 0.4, age: 0,
        col: TL.pick(Math.random, TL.LANTERN_COLORS), size: 2 + Math.random() * 3.4,
      });
    }
  }
  function mark(x, y, panel) {
    if (!state.running || state.paused || state.over) return;
    TL.audio.unlock();
    const d = TL.diff.hit(state.diffs, x, y);
    if (!d) {
      state.wrongs++; state.streak = 0;
      if (state.mode !== 'relaxed') state.timeLeft = Math.max(0, state.timeLeft - 3);
      const stage = panel === 0 ? $('stageA') : $('stageB');
      stage.classList.remove('shake', 'flashBad'); void stage.offsetWidth;
      stage.classList.add('shake', 'flashBad');
      setTimeout(() => stage.classList.remove('flashBad'), 420);
      state.floaters.push({ x, y, panel, text: state.mode === 'relaxed' ? '✗' : '−3s', col: '#ff6b6b', age: 0 });
      TL.audio.wrong();
      toast('✗ Nothing changed there — <b>−3 seconds</b>, streak lost', 1500);
      syncHud();
      if (state.mode !== 'relaxed' && state.timeLeft <= 0) endScene(false);
      return;
    }
    d.found = true; state.found++;
    const mult = Math.min(5, 1 + state.streak);
    const pts = 100 * mult * (state.mode === 'blitz' ? 2 : 1);
    state.score += pts; state.streak++;
    if (state.hintQuad === TL.diff.quadrantOf(d)) state.hintQuad = -1;
    burst(d.x, d.y);
    state.floaters.push({ x: d.x, y: d.y - 30, panel: 0, text: `+${pts}`, col: '#95f2e6', age: 0 });
    state.floaters.push({ x: d.x, y: d.y - 30, panel: 1, text: `+${pts}`, col: '#ffe9a8', age: 0 });
    TL.audio.found(state.streak);
    const left = scene().count - state.found;
    toast(`✓ Found: <b>${d.name}</b> · +${pts}${left ? ` · ${left} to go` : ''}`, 2400);
    syncHud();
    if (left === 0) endScene(true);
  }

  function endScene(won) {
    state.over = true; state.running = false;
    let stars = 0, bonus = 0;
    if (won) {
      state.completed.add(state.sceneIdx);
      if (state.mode !== 'relaxed') {
        bonus = Math.round(state.timeLeft) * 5 * (state.mode === 'blitz' ? 2 : 1);
        state.score += bonus;
      }
      const frac = state.mode === 'relaxed' ? 0.5 : state.timeLeft / state.timeTotal;
      stars = frac > 0.42 && state.wrongs <= 2 ? 3 : frac > 0.18 ? 2 : 1;
      TL.audio.win();
      for (let i = 0; i < 5; i++) burst(90 + i * 115, 120 + (i % 2) * 90);
    } else TL.audio.lose();
    if (state.score > best) {
      best = state.score;
      try { localStorage.setItem('twelve-lanterns-best', String(best)); } catch (e) { /* ignore */ }
    }
    const atlasDone = state.completed.size === 12;
    $('cardStars').textContent = won ? '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars) : '🏮';
    $('cardTitle').textContent = won
      ? (atlasDone ? 'The whole atlas is lit!' : `${scene().name} complete!`)
      : 'The lanterns burned down…';
    $('cardBody').textContent = won
      ? `All ${scene().count} differences found${bonus ? ` · time bonus +${bonus}` : ''}\nScore ${state.score.toLocaleString('en-US')} · scenes lit ${state.completed.size}/12`
      : `${state.found}/${scene().count} found in ${scene().name}.\nThe unfound differences are ringed in pink — study them, then retry.`;
    const next = (state.sceneIdx + 1) % 12;
    $('cardPrimary').textContent = won ? `Next: ${TL.scenes[next].name} →` : 'Try this scene again';
    $('cardPrimary').onclick = () => startScene(won ? next : state.sceneIdx, false);
    $('cardSecondary').textContent = 'Replay scene';
    $('cardSecondary').onclick = () => startScene(state.sceneIdx, false);
    $('overlayCard').classList.remove('hidden');
    syncHud();
  }

  function useHint() {
    if (!state.running || state.paused || state.over) return;
    TL.audio.unlock();
    const unfound = state.diffs.filter(d => !d.found);
    if (!unfound.length) return;
    const d = unfound[Math.floor(Math.random() * unfound.length)];
    state.hintQuad = TL.diff.quadrantOf(d);
    state.hintUntil = performance.now() + 2800;
    state.hintsUsed++;
    if (state.mode !== 'relaxed') state.timeLeft = Math.max(0, state.timeLeft - 5);
    TL.audio.hint();
    const where = ['top-left', 'top-right', 'bottom-left', 'bottom-right'][state.hintQuad];
    toast(`💡 A difference hides in the <b>${where}</b> quarter (−5s)`, 2400);
    syncHud();
    if (state.mode !== 'relaxed' && state.timeLeft <= 0) endScene(false);
  }
  function togglePause(force) {
    if (state.over) return;
    state.paused = force !== undefined ? force : !state.paused;
    $('pauseBtn').textContent = state.paused ? '▶ Resume' : '⏸ Pause';
    if (state.paused) {
      $('cardStars').textContent = '🏮';
      $('cardTitle').textContent = 'Paused';
      $('cardBody').textContent = `${scene().name} · found ${state.found}/${scene().count}\nTake a breath — the lanterns wait.`;
      $('cardPrimary').textContent = '▶ Resume';
      $('cardPrimary').onclick = () => togglePause(false);
      $('cardSecondary').textContent = 'Restart scene';
      $('cardSecondary').onclick = () => startScene(state.sceneIdx, false);
      $('overlayCard').classList.remove('hidden');
    } else $('overlayCard').classList.add('hidden');
  }

  // ---------- input ----------
  function panelPos(ev, stage) {
    const rect = stage.getBoundingClientRect();
    return {
      x: (ev.clientX - rect.left) / rect.width * TL.W,
      y: (ev.clientY - rect.top) / rect.height * TL.H,
    };
  }
  [['stageA', 0], ['stageB', 1]].forEach(([id, panel]) => {
    $(id).addEventListener('pointerdown', ev => {
      const p = panelPos(ev, $(id));
      state.cross = { panel, x: p.x, y: p.y, on: true };
      mark(p.x, p.y, panel);
    });
  });
  $('hintBtn').addEventListener('click', useHint);
  $('pauseBtn').addEventListener('click', () => { TL.audio.unlock(); togglePause(); });
  $('restartBtn').addEventListener('click', () => { TL.audio.unlock(); startScene(state.sceneIdx, false); });
  document.querySelectorAll('.modeBtn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.modeBtn').forEach(x => x.classList.toggle('active', x === b));
    state.mode = b.dataset.mode;
    TL.audio.unlock(); TL.audio.click();
    startScene(state.sceneIdx, true);
    toast(state.mode === 'relaxed' ? '🌙 <b>Relaxed</b> — no timer, stroll the atlas'
      : state.mode === 'blitz' ? '⚡ <b>Blitz</b> — half the time, double the points!'
      : '🏮 <b>Campaign</b> — clear all 12 scenes', 2200);
  }));
  window.addEventListener('keydown', ev => {
    const k = ev.key;
    if (k === 'Tab') { ev.preventDefault(); state.cross.panel = 1 - state.cross.panel; state.cross.on = true; }
    else if (k.startsWith('Arrow')) {
      ev.preventDefault(); state.cross.on = true;
      const step = ev.shiftKey ? 26 : 11;
      if (k === 'ArrowLeft') state.cross.x -= step;
      if (k === 'ArrowRight') state.cross.x += step;
      if (k === 'ArrowUp') state.cross.y -= step;
      if (k === 'ArrowDown') state.cross.y += step;
      state.cross.x = Math.max(8, Math.min(TL.W - 8, state.cross.x));
      state.cross.y = Math.max(8, Math.min(TL.H - 8, state.cross.y));
    }
    else if (k === 'Enter' || k === ' ') { ev.preventDefault(); mark(state.cross.x, state.cross.y, state.cross.panel); }
    else if (k === 'h' || k === 'H') useHint();
    else if (k === 'p' || k === 'P' || k === 'Escape') togglePause();
  });

  // ---------- overlay rendering (markers, hint, sparkles) ----------
  function drawOverlay(canvas, panel, now) {
    const c = canvas.getContext('2d');
    c.clearRect(0, 0, TL.W, TL.H);
    if (state.hintQuad >= 0 && now < state.hintUntil) {
      const qx = (state.hintQuad % 2) * TL.W / 2, qy = Math.floor(state.hintQuad / 2) * TL.H / 2;
      const pulse = 0.16 + 0.1 * Math.sin(now / 160);
      c.fillStyle = `rgba(255,217,122,${pulse})`;
      c.fillRect(qx, qy, TL.W / 2, TL.H / 2);
      c.strokeStyle = '#ffd97a'; c.lineWidth = 4; c.setLineDash([16, 10]);
      c.lineDashOffset = -now / 28;
      c.strokeRect(qx + 4, qy + 4, TL.W / 2 - 8, TL.H / 2 - 8);
      c.setLineDash([]);
      c.fillStyle = '#fff3c4'; c.font = 'bold 21px Trebuchet MS,sans-serif'; c.textAlign = 'left';
      c.fillText('💡 hint quarter', qx + 16, qy + 32);
    }
    for (const d of state.diffs) {
      const reveal = state.over && !d.found;
      if (!d.found && !reveal) continue;
      const spots = [[d.x, d.y]];
      if (d.variant === 'moved') spots.push([d.x + 38, d.y - 16]);
      for (const [x, y] of spots) {
        c.save();
        c.shadowColor = reveal ? '#ff8fab' : '#2ec4b6'; c.shadowBlur = 15;
        c.strokeStyle = reveal ? '#ff8fab' : '#2ee6c8'; c.lineWidth = 4.4;
        c.beginPath(); c.arc(x, y, 30, 0, 7); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.92)'; c.lineWidth = 1.8;
        c.beginPath(); c.arc(x, y, 34.5, 0, 7); c.stroke();
        c.restore();
        if (d.found) {
          c.fillStyle = '#2ec4b6';
          c.beginPath(); c.arc(x + 23, y - 23, 12.5, 0, 7); c.fill();
          c.strokeStyle = '#fff'; c.lineWidth = 2.4; c.stroke();
          c.strokeStyle = '#06332c'; c.lineWidth = 3.4; c.lineCap = 'round'; c.lineJoin = 'round';
          c.beginPath(); c.moveTo(x + 17.5, y - 23); c.lineTo(x + 21.5, y - 18.5); c.lineTo(x + 29, y - 28.5); c.stroke();
        }
      }
    }
    for (const p of state.particles) {
      c.globalAlpha = Math.max(0, 1 - p.age / p.life);
      c.fillStyle = p.col;
      c.beginPath(); c.arc(p.x, p.y, p.size, 0, 7); c.fill();
    }
    c.globalAlpha = 1;
    c.textAlign = 'center';
    for (const f of state.floaters) {
      if (f.panel !== panel) continue;
      c.globalAlpha = Math.max(0, 1 - f.age / 1.15);
      c.font = '900 27px Trebuchet MS,sans-serif';
      c.lineWidth = 5; c.strokeStyle = 'rgba(18,14,46,0.85)';
      const y = f.y - f.age * 46;
      c.strokeText(f.text, f.x, y); c.fillStyle = f.col; c.fillText(f.text, f.x, y);
    }
    c.globalAlpha = 1;
    if (state.cross.on && state.cross.panel === panel && state.running && !state.paused) {
      const { x, y } = state.cross;
      c.strokeStyle = '#ffffff'; c.lineWidth = 2.6; c.shadowColor = '#000'; c.shadowBlur = 6;
      c.beginPath(); c.arc(x, y, 17, 0, 7); c.stroke();
      c.beginPath();
      c.moveTo(x - 25, y); c.lineTo(x - 9, y); c.moveTo(x + 9, y); c.lineTo(x + 25, y);
      c.moveTo(x, y - 25); c.lineTo(x, y - 9); c.moveTo(x, y + 9); c.lineTo(x, y + 25);
      c.stroke(); c.shadowBlur = 0;
    }
  }

  // ---------- main loop ----------
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (state.running && !state.paused && !state.over && state.mode !== 'relaxed') {
      state.timeLeft -= dt;
      const sec = Math.ceil(state.timeLeft);
      if (sec !== state.lastTickSec) {
        state.lastTickSec = sec;
        if (sec <= 10 && sec > 0) TL.audio.tick();
        syncTimer();
      }
      if (state.timeLeft <= 0) { state.timeLeft = 0; syncTimer(); endScene(false); }
    }
    state.particles = state.particles.filter(p => (p.age += dt) < p.life);
    for (const p of state.particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 190 * dt; }
    state.floaters = state.floaters.filter(f => (f.age += dt) < 1.15);
    if (state.hintQuad >= 0 && now >= state.hintUntil) state.hintQuad = -1;
    drawOverlay(overA, 0, now);
    drawOverlay(overB, 1, now);
    requestAnimationFrame(frame);
  }

  // ---------- screenshot staging (?shot=cover|hint|late|win) ----------
  function stageShot(kind) {
    const plan = {
      cover: { scene: 11, found: 7, streak: 3, score: 4850, timeFrac: 0.58 },
      hint: { scene: 2, found: 4, streak: 2, score: 1900, timeFrac: 0.66, hint: true },
      late: { scene: 6, found: 10, streak: 4, score: 6200, timeFrac: 0.3 },
      win: { scene: 11, found: 18, streak: 5, score: 9100, timeFrac: 0.46, win: true },
    }[kind];
    if (!plan) return false;
    startScene(plan.scene, true);
    state.score = plan.score; state.streak = plan.streak;
    state.diffs.slice(0, plan.found).forEach(d => { d.found = true; });
    state.found = plan.found;
    state.timeLeft = Math.round(state.timeTotal * plan.timeFrac);
    state.completed = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].slice(0, plan.scene));
    if (plan.hint) {
      const d = state.diffs.find(x => !x.found);
      state.hintQuad = TL.diff.quadrantOf(d);
      state.hintUntil = performance.now() + 60000;
    }
    const lastFound = state.diffs[plan.found - 1];
    if (lastFound && !plan.win) {
      burst(lastFound.x, lastFound.y);
      state.floaters.push({ x: lastFound.x, y: lastFound.y - 34, panel: 1, text: '+400', col: '#ffe9a8', age: 0.12 });
      toast(`✓ Found: <b>${lastFound.name}</b> · +400 · ${scene().count - state.found} to go`, 60000);
    }
    if (plan.win) { state.found = scene().count; endScene(true); }
    syncHud();
    return true;
  }

  const shot = new URLSearchParams(location.search).get('shot');
  if (!stageShot(shot)) startScene(11, true);
  requestAnimationFrame(frame);
  // exposed for verification harnesses (counts, hit-testing) — read-only use
  window.TWELVE_LANTERNS = { state, scenes: TL.scenes, total: TOTAL, startScene, mark };
})();
