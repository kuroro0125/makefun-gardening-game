// engine/events.js — tiny on/emit event bus used for sfx hooks and sim notifications.
const listeners = new Map();
export function on(name, fn) {
  if (!listeners.has(name)) listeners.set(name, new Set());
  listeners.get(name).add(fn);
  return () => off(name, fn);
}
export function off(name, fn) { const s = listeners.get(name); if (s) s.delete(fn); }
export function emit(name, payload) {
  const s = listeners.get(name);
  if (!s) return;
  for (const fn of [...s]) { try { fn(payload); } catch (e) { /* listener errors never break the sim */ } }
}
export function clearBus() { listeners.clear(); }
export const bus = { on, off, emit };
export default bus;
