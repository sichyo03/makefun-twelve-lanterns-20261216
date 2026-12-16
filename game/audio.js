// audio.js — WebAudio synth for TWELVE LANTERNS. No audio files: every
// chime, buzz and fanfare is oscillator-built. One job: sound.
'use strict';
TL.audio = (function () {
  let ctx = null, master = null;
  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
    return ctx;
  }
  function tone(freq, t0, dur, type, vol, slideTo) {
    if (!ensure()) return;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, ctx.currentTime + t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + t0 + dur);
    g.gain.setValueAtTime(0, ctx.currentTime + t0);
    g.gain.linearRampToValueAtTime(vol || 0.22, ctx.currentTime + t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t0 + dur);
    o.connect(g); g.connect(master);
    o.start(ctx.currentTime + t0); o.stop(ctx.currentTime + t0 + dur + 0.05);
  }
  const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5];
  return {
    unlock() { ensure(); },
    found(streak) {
      const base = PENTA[Math.min(streak, PENTA.length - 1)];
      tone(base, 0, 0.34, 'sine', 0.26);
      tone(base * 1.5, 0.07, 0.4, 'sine', 0.2);
      tone(base * 2, 0.14, 0.5, 'triangle', 0.14);
    },
    wrong() { tone(196, 0, 0.28, 'sawtooth', 0.1, 130); tone(147, 0.02, 0.3, 'square', 0.05, 98); },
    hint() { tone(1318.5, 0, 0.3, 'sine', 0.16); tone(1760, 0.12, 0.42, 'sine', 0.14); },
    tick() { tone(1174.7, 0, 0.09, 'square', 0.05); },
    win() { [0, 1, 2, 3, 4, 5, 7].forEach((n, i) => tone(PENTA[n], i * 0.11, 0.55, 'triangle', 0.22)); },
    lose() { [392, 329.6, 261.6].forEach((f, i) => tone(f, i * 0.18, 0.5, 'triangle', 0.18)); },
    click() { tone(880, 0, 0.08, 'triangle', 0.08); },
  };
})();
