// engine/input.js — canvas mouse -> plot index mapping and keyboard state.
// Garden geometry (shared with the presentation layer): plots area x 40..880, y 150..700,
// cell w 105, h 91, grid 8 cols x 6 rows = 48 plots.
export const PLOT_RECT = Object.freeze({ x: 40, y: 150, cols: 8, rows: 6, cellW: 105, cellH: 91, w: 840, h: 546 });
export function plotIndexAt(x, y) {
  const r = PLOT_RECT;
  if (x < r.x || y < r.y || x >= r.x + r.cols * r.cellW || y >= r.y + r.rows * r.cellH) return -1;
  const col = Math.floor((x - r.x) / r.cellW);
  const row = Math.floor((y - r.y) / r.cellH);
  return row * r.cols + col;
}
export function plotCellRect(idx) {
  const r = PLOT_RECT;
  const col = idx % r.cols; const row = Math.floor(idx / r.cols);
  return { x: r.x + col * r.cellW, y: r.y + row * r.cellH, w: r.cellW, h: r.cellH, col, row };
}
export function canvasPoint(canvas, evt) {
  const rect = canvas.getBoundingClientRect();
  const sx = canvas.width / rect.width; const sy = canvas.height / rect.height;
  return { x: (evt.clientX - rect.left) * sx, y: (evt.clientY - rect.top) * sy };
}
export const keysDown = new Set();
export function attachKeyboard(target, onKey) {
  const down = (e) => { keysDown.add(e.key); if (onKey) onKey(e.key, e); };
  const up = (e) => { keysDown.delete(e.key); };
  target.addEventListener('keydown', down);
  target.addEventListener('keyup', up);
  return () => { target.removeEventListener('keydown', down); target.removeEventListener('keyup', up); };
}
export default { PLOT_RECT, plotIndexAt, plotCellRect, canvasPoint, keysDown, attachKeyboard };
