// Card-room foley, built sample by sample (no audio files needed).
//
// A real playing card makes three kinds of sound, and each is modelled here:
//   * the TICK  - a card edge snapping: a 1ms noise click + a few fast-decaying resonances (paper "ring")
//   * the RASP  - a card sliding over another: bright noise, grainy, 30-90ms
//   * the THUMP - a card/deck landing on felt: one low damped sine + a puff of low noise
// A riffle shuffle is just ~27 ticks in a row, a flick is a rasp + tick + thump.
//
// Want real recordings? Put short files in /public/sounds/ named after a sound
// (shuffle.mp3, flick.mp3, tap.mp3, open.mp3 ...). If a file exists it replaces the synth for that sound.

let ctx = null, bus = null, chimeSend = null;
const buffers = {};   // name -> AudioBuffer[] (several variants so it never sounds copy-pasted)
const samples = {};   // optional recordings
const lastAt = {};
const rnd = (a, b) => a + Math.random() * (b - a);
const ALIAS = { scroll: "flick", click: "tap" };
const MIN_GAP = { hover: 90, flick: 45, tap: 30, revealSection: 180, chip: 75, navigate: 120 };
// loudness per sound (buffers are normalised to full scale first)
const VOLUME = {
  yay: 1, reveal: 0.95, hover: 0.5, tap: 1, flick: 1, shuffle: 1, open: 1, close: 0.85,
  menu: 0.8, menuClose: 0.7, switch: 0.95, copy: 0.9, on: 1, off: 0.9,
  enter: 1, navigate: 0.85, cta: 0.9, chip: 0.42, revealSection: 0.45,
};

// ---------- tiny DSP kit ----------
const gains = (pan) => [pan > 0 ? 1 - pan * 0.65 : 1, pan < 0 ? 1 + pan * 0.65 : 1];

function addTick(L, R, sr, at, amp = 1, pan = 0, bright = 1) {
  const i0 = Math.floor(at * sr), n = Math.floor(sr * 0.075);
  const f1 = rnd(1900, 3400) * bright, f2 = f1 * rnd(1.7, 2.2), fb = rnd(380, 720);
  const [gl, gr] = gains(pan);
  let prev = 0;
  for (let i = 0; i < n && i0 + i < L.length; i++) {
    const t = i / sr, x = Math.random() * 2 - 1;
    const hp = x - prev * 0.92; prev = x;
    const v = (hp * Math.exp(-t / 0.0011) * 0.9
      + Math.sin(6.2832 * f1 * t) * Math.exp(-t / 0.0065) * 0.55
      + Math.sin(6.2832 * f2 * t) * Math.exp(-t / 0.004) * 0.28
      + Math.sin(6.2832 * fb * t) * Math.exp(-t / 0.012) * 0.35) * amp;
    L[i0 + i] += v * gl; R[i0 + i] += v * gr;
  }
}

function addRasp(L, R, sr, at, dur, amp = 1, pan = 0, bright = 0.55) {
  const i0 = Math.floor(at * sr), n = Math.floor(sr * dur);
  const [gl, gr] = gains(pan);
  let prev = 0, grain = 0;
  for (let i = 0; i < n && i0 + i < L.length; i++) {
    const t = i / sr, p = i / n;
    const x = Math.random() * 2 - 1;
    const hp = x - prev * bright; prev = x;
    grain += 0.09 * ((Math.random() * 2 - 1) - grain);               // paper fibres catching
    const g = Math.min(1.5, 0.3 + Math.abs(grain) * 4.2);
    const e = Math.min(1, t / 0.006) * Math.pow(1 - p, 1.4);
    const v = hp * g * e * amp * 0.9;
    L[i0 + i] += v * gl; R[i0 + i] += v * gr;
  }
}

function addThump(L, R, sr, at, amp = 1, f = 130, pan = 0) {
  const i0 = Math.floor(at * sr), n = Math.floor(sr * 0.16);
  const [gl, gr] = gains(pan);
  let lp = 0;
  for (let i = 0; i < n && i0 + i < L.length; i++) {
    const t = i / sr;
    lp += 0.12 * ((Math.random() * 2 - 1) - lp);
    const v = (Math.sin(6.2832 * f * t * (1 - t * 1.6)) * Math.exp(-t / 0.024) * 0.8 + lp * Math.exp(-t / 0.007) * 1.2) * amp;
    L[i0 + i] += v * gl; R[i0 + i] += v * gr;
  }
}

function addSlide(L, R, sr, at, dur, amp, rising, pan = 0) {
  const i0 = Math.floor(at * sr), n = Math.floor(sr * dur);
  const [gl, gr] = gains(pan);
  let y = 0;
  for (let i = 0; i < n && i0 + i < L.length; i++) {
    const p = i / n, k = rising ? p : 1 - p;
    const a = 0.03 + 0.55 * k * k;
    y += a * ((Math.random() * 2 - 1) - y);
    const e = Math.sin(Math.PI * p) ** 1.6;
    const v = y * e * amp * 2.2;
    L[i0 + i] += v * gl; R[i0 + i] += v * gr;
  }
}

function render(sr, seconds, fill) {
  const L = new Float32Array(Math.ceil(sr * seconds)), R = new Float32Array(L.length);
  fill(L, R);
  let peak = 0.0001;
  for (let i = 0; i < L.length; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const k = 0.95 / peak;
  const buf = ctx.createBuffer(2, L.length, sr);
  const a = buf.getChannelData(0), b = buf.getChannelData(1);
  for (let i = 0; i < L.length; i++) { a[i] = L[i] * k; b[i] = R[i] * k; }
  return buf;
}

const RECIPES = {
  hover: (sr) => render(sr, 0.07, (L, R) => addRasp(L, R, sr, 0, 0.05, 1, rnd(-0.3, 0.3), 0.7)),
  // finger tap on a card lying on felt
  tap: (sr) => render(sr, 0.18, (L, R) => { addTick(L, R, sr, 0, 0.8, 0, 0.7); addThump(L, R, sr, 0.002, 0.9, rnd(170, 230)); }),
  // one card flicked off the top: rasp -> edge tick -> lands on the stack
  flick: (sr) => render(sr, 0.26, (L, R) => {
    const pan = rnd(-0.35, 0.35);
    addRasp(L, R, sr, 0, rnd(0.06, 0.085), 0.8, pan);
    addTick(L, R, sr, 0.075, 1, pan);
    addThump(L, R, sr, 0.095, 0.45, rnd(115, 150), pan);
  }),
  // riffle shuffle: halves slide apart, ~27 interleaving ticks, deck is squared up. Timed to the animation (~1.4s).
  shuffle: (sr, n = 9) => render(sr, 1.55, (L, R) => {
    addRasp(L, R, sr, 0.0, 0.22, 0.55, -0.45);
    addRasp(L, R, sr, 0.03, 0.22, 0.55, 0.45);
    addThump(L, R, sr, 0.05, 0.3, 105);
    let t = 0.4;
    const m = n * 3;
    for (let i = 0; i < m; i++) {
      const p = i / m;
      addTick(L, R, sr, t, rnd(0.45, 1), (i % 2 ? 1 : -1) * rnd(0.2, 0.55), rnd(0.9, 1.15));
      if (i % 3 === 0) addRasp(L, R, sr, t, 0.018, 0.35, (i % 2 ? 1 : -1) * 0.4);
      t += (0.04 - 0.016 * Math.sin(p * Math.PI)) * rnd(0.8, 1.2);
    }
    addRasp(L, R, sr, t + 0.02, 0.06, 0.7, 0);
    addTick(L, R, sr, t + 0.06, 1, 0, 0.9);
    addThump(L, R, sr, t + 0.075, 1, 135);
  }),
  // project opens: card slapped down, rasp, one more tick
  open: (sr) => render(sr, 0.4, (L, R) => {
    addTick(L, R, sr, 0, 1, 0, 0.8);
    addThump(L, R, sr, 0.003, 1, 150);
    addRasp(L, R, sr, 0.05, 0.12, 0.5, 0.2);
    addTick(L, R, sr, 0.17, 0.6, 0.25);
  }),
  close: (sr) => render(sr, 0.3, (L, R) => {
    addRasp(L, R, sr, 0, 0.1, 0.7, -0.2);
    addTick(L, R, sr, 0.09, 0.9, -0.2);
    addThump(L, R, sr, 0.105, 0.5, 120, -0.2);
  }),
  // side menu: a long, soft slide of card stock
  menu: (sr) => render(sr, 0.34, (L, R) => { addSlide(L, R, sr, 0, 0.3, 1, true); addThump(L, R, sr, 0.26, 0.25, 100); }),
  menuClose: (sr) => render(sr, 0.3, (L, R) => addSlide(L, R, sr, 0, 0.26, 1, false)),
  // deck <-> list: a quick fan of three cards
  switch: (sr) => render(sr, 0.42, (L, R) => {
    [0, 0.055, 0.11].forEach((d, i) => { addRasp(L, R, sr, d, 0.05, 0.6, (i - 1) * 0.4); addTick(L, R, sr, d + 0.04, 0.9 - i * 0.12, (i - 1) * 0.4); });
    addThump(L, R, sr, 0.17, 0.5, 125);
  }),
  // the whole deck turns face-up: a quick cascade of card turns, then the front card lands
  reveal: (sr) => render(sr, 0.7, (L, R) => {
    for (let i = 0; i < 9; i++) {
      const pan = (i % 2 ? 1 : -1) * 0.3, at = i * 0.035;
      addRasp(L, R, sr, at, 0.03, 0.4, pan);
      addTick(L, R, sr, at + 0.02, 0.5 + i * 0.05, pan, 1.05);
    }
    addRasp(L, R, sr, 0.33, 0.07, 0.6, 0);
    addTick(L, R, sr, 0.39, 1, 0, 0.9);
    addThump(L, R, sr, 0.405, 0.6, 140);
  }),
  copy: (sr) => render(sr, 0.2, (L, R) => { addTick(L, R, sr, 0, 1, -0.2); addTick(L, R, sr, 0.055, 0.7, 0.2); }),
  // welcome card fan when clicking "Enter with sound"
  enter: (sr) => render(sr, 0.52, (L, R) => {
    addSlide(L, R, sr, 0, 0.22, 0.75, true, -0.25);
    [0.08, 0.14, 0.2].forEach((d, i) => addTick(L, R, sr, d, 0.55 + i * 0.14, (i - 1) * 0.3, 1.05 + i * 0.08));
    addThump(L, R, sr, 0.23, 0.45, 130, 0);
  }),
  // page navigation (about / works / contact)
  navigate: (sr) => render(sr, 0.28, (L, R) => {
    addSlide(L, R, sr, 0, 0.18, 0.7, true, 0.15);
    addTick(L, R, sr, 0.13, 0.75, 0.15, 1.1);
  }),
  // subtle soft snap for primary action buttons & links
  cta: (sr) => render(sr, 0.22, (L, R) => {
    addTick(L, R, sr, 0, 0.85, 0, 1.15);
    addThump(L, R, sr, 0.004, 0.6, 185, 0);
  }),
  // delicate brush/tick for nav items & card hovers
  chip: (sr) => render(sr, 0.06, (L, R) => {
    addTick(L, R, sr, 0, 0.5, rnd(-0.2, 0.2), 1.35);
  }),
  // soft paper rustle when a new About section scrolls into view
  revealSection: (sr) => render(sr, 0.14, (L, R) => {
    addRasp(L, R, sr, 0, 0.09, 0.55, rnd(-0.2, 0.2), 0.78);
    addTick(L, R, sr, 0.04, 0.35, 0, 1.25);
  }),
};

function addBuffer(name) { (buffers[name] = buffers[name] || []).push(RECIPES[name](ctx.sampleRate)); }

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();

  const master = ctx.createGain(); master.gain.value = 1.45;
  const limiter = ctx.createDynamicsCompressor();      // keeps loud sounds from clipping
  limiter.threshold.value = -6; limiter.knee.value = 6; limiter.ratio.value = 5; limiter.attack.value = 0.002; limiter.release.value = 0.14;
  master.connect(limiter); limiter.connect(ctx.destination);

  bus = ctx.createGain(); bus.connect(master);

  // a very small room so the cards feel like they are on a table, not inside the speakers
  const len = Math.floor(ctx.sampleRate * 0.28);
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
  }
  const conv = ctx.createConvolver(); conv.buffer = ir;
  const wet = ctx.createGain(); wet.gain.value = 0.1;
  bus.connect(wet); wet.connect(conv); conv.connect(master);

  chimeSend = ctx.createDelay(1); chimeSend.delayTime.value = 0.21;
  const fb = ctx.createGain(); fb.gain.value = 0.3;
  const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 3200;
  chimeSend.connect(lp); lp.connect(fb); fb.connect(chimeSend); lp.connect(master);

  // Pre-render the card sounds. The two needed first (shuffle right after "Enter", then flick) are made now;
  // everything else (and extra variants, so repeats never sound identical) is filled in between frames so a tap never freezes the page.
  const add = addBuffer;
  add("shuffle"); add("flick");
  const jobs = [];
  for (const name of Object.keys(RECIPES)) if (!buffers[name]) jobs.push(name);
  for (let v = 0; v < 3; v++) for (const name of Object.keys(RECIPES)) if (name !== "shuffle" || v < 2) jobs.push(name);
  const step = () => { const j = jobs.shift(); if (!j) return; try { add(j); } catch {} setTimeout(step, 8); };
  setTimeout(step, 30);
  return ctx;
}

function out(node) { node.connect(bus); }

// Soft bell for the Sound on/off and copy confirmations.
function chime(t, f, gain = 0.14, dur = 0.8) {
  [[1, 1], [2, 0.28], [3.01, 0.08]].forEach(([m, a]) => {
    const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f * m;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain * a, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur / m);
    o.connect(g); out(g); g.connect(chimeSend); o.start(t); o.stop(t + dur + 0.05);
  });
}

function playBuffer(name, t, rate = 1, vol = 1) {
  if (!buffers[name]) addBuffer(name);      // not rendered yet (first use right after unlock): make one now
  const list = buffers[name];
  const src = ctx.createBufferSource(); src.buffer = list[(Math.random() * list.length) | 0];
  src.playbackRate.value = rate * rnd(0.95, 1.05);
  const g = ctx.createGain(); g.gain.value = (VOLUME[name] ?? 1) * vol;
  src.connect(g); out(g); src.start(t);
}

const PLAYERS = {
  open(t) { playBuffer("open", t); chime(t + 0.1, 1318.5, 0.12, 0.9); },
  copy(t) { playBuffer("copy", t); chime(t + 0.06, 1760, 0.18, 0.6); },
  // welcoming shimmer + card fan when clicking "Enter with sound"
  enter(t) {
    playBuffer("enter", t);
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => chime(t + 0.04 + i * 0.065, f, 0.2, i === 3 ? 1.1 : 0.65));
  },
  navigate(t) { playBuffer("navigate", t); chime(t + 0.08, 880, 0.1, 0.55); },
  cta(t) { playBuffer("cta", t); chime(t + 0.03, 1174.66, 0.12, 0.5); },
  // happy little arpeggio for the profile click
  yay(t) { [784, 988, 1175, 1568].forEach((f, i) => chime(t + i * 0.075, f, 0.26, i === 3 ? 0.9 : 0.5)); },
  on(t) { chime(t, 659.3, 0.3, 0.8); chime(t + 0.11, 987.8, 0.26, 1.0); },
  off(t) { chime(t, 659.3, 0.26, 0.5); },
};

async function loadSamples() {
  for (const name of Object.keys(VOLUME)) {
    try {
      const res = await fetch(`/sounds/${name}.mp3`);
      if (!res.ok || !(res.headers.get("content-type") || "").includes("audio")) continue;
      samples[name] = await ctx.decodeAudioData(await res.arrayBuffer());
    } catch { /* no file -> keep the synth */ }
  }
}
let sampleLoadStarted = false;

// Call from a user gesture (the "Enter with sound" button / Sound toggle) so the browser lets audio start.
export function unlockAudio() {
  if (!ensure()) return;
  try { ctx.resume?.()?.catch?.(() => {}); } catch {}
  if (!sampleLoadStarted) { sampleLoadStarted = true; loadSamples(); }
}

export function play(kind = "tap") {
  try {
    const name = ALIAS[kind] || kind;
    if (!(name in VOLUME) || !ensure()) return;
    try { if (ctx.state === "suspended") ctx.resume?.()?.catch?.(() => {}); } catch {}
    const nowMs = performance.now();
    if (nowMs - (lastAt[name] || 0) < (MIN_GAP[name] || 0)) return;
    lastAt[name] = nowMs;
    const t = ctx.currentTime + 0.005;
    if (samples[name]) {
      const src = ctx.createBufferSource(); src.buffer = samples[name]; src.playbackRate.value = rnd(0.97, 1.03);
      const g = ctx.createGain(); g.gain.value = 1; src.connect(g); out(g); src.start(t);
      return;
    }
    if (PLAYERS[name]) PLAYERS[name](t); else playBuffer(name, t);
  } catch (e) { if (typeof window !== "undefined") window.__soundError = String(e); }
}
