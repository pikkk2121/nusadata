// NusaData — small SVG chart builders. No library: every chart is drawn from
// the figures in data.js as inline SVG, so the site needs no network at all.

const TEAL = '#0e5a52';
const TEAL_LIGHT = '#2a8a7d';
const AMBER = '#d98a1f';
const SAND = '#e8dfc9';
const INK = '#1d2b29';
const MUTED = '#5c6f6c';
const GRID = '#d8d2bd';

/** Nice axis ticks for a value range. */
function ticks(max, count = 4) {
  const step = Math.pow(10, Math.floor(Math.log10(max / count)));
  const norm = max / count / step;
  const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  const s = step * nice;
  const out = [];
  for (let v = 0; v <= max + 1e-9; v += s) out.push(v);
  return out;
}

function fmt(n, digits = 0) {
  return Number(n).toLocaleString('en-US', { maximumFractionDigits: digits });
}

/** Vertical bar chart. series: [{year, value}], opts: {w, h, unit, color, baseline} */
export function barChart(series, opts = {}) {
  const w = opts.w ?? 640, h = opts.h ?? 260;
  const padL = 44, padR = 10, padT = 14, padB = 28;
  const min = Math.min(0, ...series.map((d) => d.value));
  const max = Math.max(...series.map((d) => d.value));
  const span = max - min || 1;
  const iw = w - padL - padR, ih = h - padT - padB;
  const y = (v) => padT + ih - ((v - min) / span) * ih;
  const bw = Math.min(44, (iw / series.length) * 0.62);
  const stepX = iw / series.length;
  const zeroY = y(0);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart" xmlns="http://www.w3.org/2000/svg"><title>Bar chart</title>`;
  for (const t of ticks(max, 4)) {
    const ty = y(t);
    s += `<line x1="${padL}" y1="${ty}" x2="${w - padR}" y2="${ty}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${ty + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(t)}</text>`;
  }
  s += `<line x1="${padL}" y1="${zeroY}" x2="${w - padR}" y2="${zeroY}" stroke="${INK}" stroke-width="1"/>`;
  series.forEach((d, i) => {
    const x = padL + i * stepX + (stepX - bw) / 2;
    const top = y(Math.max(d.value, 0)), bot = y(Math.min(d.value, 0));
    const color = d.value < 0 ? '#b3402e' : (opts.color ?? TEAL);
    s += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, bot - top).toFixed(1)}" rx="3" fill="${color}"/>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(top - 5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${d.value > 0 ? '' : ''}${fmt(d.value, 2)}</text>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${d.year}</text>`;
  });
  s += '</svg>';
  return s;
}

/** Line chart with dots. series: [{year, value}] */
export function lineChart(series, opts = {}) {
  const w = opts.w ?? 640, h = opts.h ?? 260;
  const padL = 44, padR = 14, padT = 16, padB = 28;
  const min = Math.min(...series.map((d) => d.value));
  const max = Math.max(...series.map((d) => d.value));
  const lo = Math.min(0, min - (max - min) * 0.15), hi = max + (max - min) * 0.15;
  const iw = w - padL - padR, ih = h - padT - padB;
  const x = (i) => padL + (i / (series.length - 1)) * iw;
  const y = (v) => padT + ih - ((v - lo) / (hi - lo)) * ih;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart" xmlns="http://www.w3.org/2000/svg"><title>Line chart</title>`;
  for (const t of ticks(hi, 4)) {
    if (t < lo) continue;
    s += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(t)}</text>`;
  }
  const pts = series.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  s += `<polyline points="${pts}" fill="none" stroke="${opts.color ?? AMBER}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  series.forEach((d, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="4" fill="#fff" stroke="${opts.color ?? AMBER}" stroke-width="2.5"/>`;
    s += `<text x="${x(i).toFixed(1)}" y="${(y(d.value) - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${fmt(d.value, 2)}</text>`;
    s += `<text x="${x(i).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${d.year}</text>`;
  });
  s += '</svg>';
  return s;
}

/** Donut chart. series: [{name, value}] — values are percentages.
 *  opts.centre overrides the big centre number (default: the series total);
 *  opts.centreLabel is the small subtitle under it, shown only when given —
 *  each chart names its own total, so no chart is ever labelled "of GDP"
 *  unless its slices really are shares of GDP. */
export function donutChart(series, opts = {}) {
  const w = opts.w ?? 300, h = opts.h ?? 300;
  const cx = w / 2, cy = h / 2, r = 96, inner = 58;
  const colors = opts.colors ?? [TEAL, AMBER, '#7ba7a0', '#c9a86a', '#8a6d3b'];
  const total = series.reduce((a, d) => a + d.value, 0);
  const centre = opts.centre ?? `${fmt(total, 1)}%`;
  let a0 = -Math.PI / 2;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Donut chart" xmlns="http://www.w3.org/2000/svg"><title>Donut chart</title>`;
  series.forEach((d, i) => {
    const frac = d.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    s += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`;
    a0 = a1;
  });
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="${INK}">${centre}</text>`;
  if (opts.centreLabel) {
    s += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${MUTED}">${opts.centreLabel}</text>`;
  }
  s += '</svg>';
  return s;
}

/** Horizontal bar chart. series: [{name, value}], opts: {w, unit, color} */
export function hbarChart(series, opts = {}) {
  const w = opts.w ?? 640;
  const rowH = 30, padL = 150, padR = 56, padT = 6, padB = 6;
  const h = padT + padB + series.length * rowH;
  const max = Math.max(...series.map((d) => d.value));
  const bw = w - padL - padR;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Horizontal bar chart" xmlns="http://www.w3.org/2000/svg"><title>Horizontal bar chart</title>`;
  series.forEach((d, i) => {
    const y = padT + i * rowH;
    const barW = Math.max(2, (d.value / max) * bw);
    s += `<text x="${padL - 8}" y="${y + 19}" text-anchor="end" font-size="12" fill="${INK}">${d.name}</text>`;
    s += `<rect x="${padL}" y="${y + 6}" width="${barW.toFixed(1)}" height="16" rx="3" fill="${opts.color ?? TEAL}"/>`;
    s += `<text x="${padL + barW + 6}" y="${y + 19}" font-size="12" font-weight="600" fill="${INK}">${fmt(d.value, d.value < 10 ? 1 : 2)}${opts.unit ?? ''}</text>`;
  });
  s += '</svg>';
  return s;
}
