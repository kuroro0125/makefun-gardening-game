// engine/gameLoop.js — requestAnimationFrame loop with clamped delta time.
export function createLoop(tick) {
  let rafId = null; let last = 0; let running = false;
  function frame(ts) {
    if (!running) return;
    const dt = Math.min(0.1, Math.max(0, (ts - last) / 1000 || 0));
    last = ts;
    tick(dt, ts / 1000);
    rafId = requestAnimationFrame(frame);
  }
  return {
    start() { if (running) return; running = true; last = performance.now(); rafId = requestAnimationFrame(frame); },
    stop() { running = false; if (rafId != null) cancelAnimationFrame(rafId); rafId = null; },
    get running() { return running; },
  };
}
export default createLoop;
