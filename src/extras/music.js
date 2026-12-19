/* Tiny built-in lullaby synthesised with the Web Audio API, so no mp3 file is needed. */
const SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
const MELODY = [0, 2, 4, 2, 3, 5, 4, 2, 1, 3, 4, 3, 2, 0, 1, 2];
let ctx = null, master = null, timer = null, step = 0;

function note(freq, when, dur, type, vol) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(vol, when + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  o.connect(g); g.connect(master); o.start(when); o.stop(when + dur + 0.05);
}
function tick() {
  const t = ctx.currentTime + 0.05, i = step % MELODY.length;
  note(SCALE[MELODY[i]], t, 1.4, "triangle", 0.5);
  if (i % 4 === 0) note(SCALE[MELODY[i] % 3] / 2, t, 2.2, "sine", 0.35);
  step++;
}
export function startMusic() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    if (!ctx) { ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.09; master.connect(ctx.destination); }
    ctx.resume();
    if (!timer) { tick(); timer = setInterval(tick, 560); }
    return true;
  } catch { return false; }
}
export function stopMusic() {
  if (timer) { clearInterval(timer); timer = null; }
  if (ctx) ctx.suspend();
}
