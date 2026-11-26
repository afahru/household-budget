// Hand-drawn canvas charts. No library: each function takes a canvas and a
// series and draws axes, gridlines, labels and the data.

const FONT = '12px system-ui, sans-serif';
const GRID = '#e3e8ee';
const AXIS = '#5a6b7c';
const BAR = '#14532d';
const BAR_LIGHT = '#86b89a';
const LINE = '#b45309';

function setup(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  // The height attribute is the intended display height. clientHeight is
  // wrong here: with width:100% the browser scales the height to preserve
  // the canvas's intrinsic 300x240 aspect ratio, so it renders far too tall
  // and the chart's bottom falls off the screenshot.
  const h = Number(canvas.getAttribute('height')) || canvas.clientHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.font = FONT;
  return { ctx, w, h };
}

// Horizontal bar chart. series: [{label, value}]. unit is the value suffix.
export function drawBarChart(canvas, series, unit) {
  const { ctx, w, h } = setup(canvas);
  const labelW = 130;
  const pad = { top: 8, right: 64, bottom: 8, left: labelW };
  const max = Math.max(...series.map((s) => s.value));
  const rowH = (h - pad.top - pad.bottom) / series.length;
  series.forEach((s, i) => {
    const y = pad.top + i * rowH;
    const barW = (s.value / max) * (w - pad.left - pad.right);
    ctx.fillStyle = '#1a1a1a';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(s.label, pad.left - 8, y + rowH / 2);
    ctx.fillStyle = BAR;
    ctx.fillRect(pad.left, y + 5, barW, rowH - 10);
    ctx.fillStyle = '#1a1a1a';
    ctx.textAlign = 'left';
    ctx.fillText(s.value.toFixed(2) + unit, pad.left + barW + 6, y + rowH / 2);
  });
}

// Grouped horizontal bars, planned vs actual per category.
// series: [{label, planned, actual}]. Values are in millions.
export function drawGroupedBarChart(canvas, series) {
  const { ctx, w, h } = setup(canvas);
  const labelW = 130;
  const pad = { top: 24, right: 52, bottom: 8, left: labelW };
  const max = Math.max(...series.flatMap((s) => [s.planned, s.actual]));
  const rowH = (h - pad.top - pad.bottom) / series.length;
  const barH = Math.min(10, (rowH - 12) / 2);
  ctx.fillStyle = AXIS;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = BAR_LIGHT;
  ctx.fillRect(pad.left + 4, 6, 14, 10);
  ctx.fillStyle = '#1a1a1a';
  ctx.fillText('Planned', pad.left + 24, 11);
  ctx.fillStyle = BAR;
  ctx.fillRect(pad.left + 92, 6, 14, 10);
  ctx.fillStyle = '#1a1a1a';
  ctx.fillText('Actual', pad.left + 112, 11);
  series.forEach((s, i) => {
    const y = pad.top + i * rowH;
    const scale = (w - pad.left - pad.right) / max;
    ctx.fillStyle = '#1a1a1a';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(s.label, pad.left - 8, y + rowH / 2);
    ctx.fillStyle = BAR_LIGHT;
    ctx.fillRect(pad.left, y + (rowH - barH * 2 - 4) / 2, s.planned * scale, barH);
    ctx.fillStyle = BAR;
    ctx.fillRect(pad.left, y + (rowH - barH * 2 - 4) / 2 + barH + 4, s.actual * scale, barH);
    ctx.fillStyle = '#1a1a1a';
    ctx.textAlign = 'left';
    ctx.fillText(s.actual.toFixed(2) + 'M', pad.left + Math.max(s.planned, s.actual) * scale + 6, y + rowH / 2);
  });
}

// Line chart. series: [{month, value}] or [{year, value}]. unit is the
// value suffix; the x labels come from month or year.
export function drawLineChart(canvas, series, unit) {
  const { ctx, w, h } = setup(canvas);
  const pad = { top: 26, right: 12, bottom: 24, left: 58 };
  const values = series.map((s) => s.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min > 0) min = Math.max(0, min - (max - min) * 0.2);
  if (max - min < 1) max = min + 1;
  // Headroom so the lowest point never sits on the chart's bottom edge.
  const span = max - min;
  min -= span * 0.1;
  max += span * 0.1;
  const x = (i) => pad.left + (i * (w - pad.left - pad.right)) / (series.length - 1);
  const y = (v) => pad.top + (1 - (v - min) / (max - min)) * (h - pad.top - pad.bottom);
  ctx.strokeStyle = GRID;
  ctx.fillStyle = AXIS;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    const gy = y(v);
    ctx.beginPath();
    ctx.moveTo(pad.left, gy);
    ctx.lineTo(w - pad.right, gy);
    ctx.stroke();
    ctx.fillText((unit === 'M' ? v.toFixed(0) : v.toFixed(1)) + unit, pad.left - 6, gy);
  }
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  series.forEach((s, i) => (i === 0 ? ctx.moveTo(x(i), y(s.value)) : ctx.lineTo(x(i), y(s.value))));
  ctx.stroke();
  ctx.fillStyle = LINE;
  series.forEach((s, i) => {
    ctx.beginPath();
    ctx.arc(x(i), y(s.value), 3.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#1a1a1a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  series.forEach((s, i) => ctx.fillText(String(s.month ?? s.year), x(i), h - 18));
  ctx.fillStyle = BAR;
  ctx.textAlign = 'center';
  const lastX = Math.min(x(series.length - 1), w - 42);
  ctx.fillText(series[series.length - 1].value.toFixed(1) + unit, lastX, Math.max(10, y(series[series.length - 1].value) - 14));
}
