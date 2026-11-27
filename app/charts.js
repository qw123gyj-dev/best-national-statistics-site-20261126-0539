// charts.js — small SVG charts drawn from plain arrays. No library, no
// network: every chart is built from numbers passed in by the views, and
// the result is an inline <svg> string the page drops into the document.

function niceMax(max) {
  // Round a data maximum up to a tidy axis top (1, 2, 5 or 10 times a power).
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const norm = max / pow;
  const step = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10;
  return step * pow;
}

function niceTicks(max, count) {
  const step = niceMax(max) / count;
  const ticks = [];
  for (let i = 0; i <= count; i += 1) ticks.push(step * i);
  return ticks;
}

// A line chart. `points` is [{ x: label, y: number }]; `formatY` turns an
// axis value into its label. Returns an SVG string.
export function lineChart(points, opts = {}) {
  const width = opts.width ?? 720;
  const height = opts.height ?? 300;
  const padL = 58;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const values = points.map((p) => p.y);
  const max = niceMax(Math.max(...values) * 1.05);
  const min = opts.min ?? 0;
  const span = max - min || 1;
  const ticks = niceTicks(max, 4);
  const formatY = opts.formatY ?? ((v) => String(Math.round(v)));
  const xAt = (i) => padL + (innerW * i) / Math.max(points.length - 1, 1);
  const yAt = (v) => padT + innerH - ((v - min) / span) * innerH;

  let grid = '';
  for (const t of ticks) {
    const y = yAt(t);
    grid += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" class="grid"/>`;
    grid += `<text x="${padL - 8}" y="${y + 4}" class="axis" text-anchor="end">${formatY(t)}</text>`;
  }
  let labels = '';
  points.forEach((p, i) => {
    if (i % 2 === 0 || i === points.length - 1) {
      labels += `<text x="${xAt(i)}" y="${height - 10}" class="axis" text-anchor="middle">${p.x}</text>`;
    }
  });
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(' ');
  const area = `${line} L${xAt(points.length - 1).toFixed(1)},${yAt(min)} L${xAt(0).toFixed(1)},${yAt(min)} Z`;
  let dots = '';
  points.forEach((p, i) => {
    const last = i === points.length - 1;
    dots += `<circle cx="${xAt(i)}" cy="${yAt(p.y)}" r="${last ? 5 : 3.5}" class="${last ? 'dot-last' : 'dot'}">`
      + `<title>${p.x}: ${opts.formatValue ? opts.formatValue(p.y) : p.y}</title></circle>`;
  });
  const last = points[points.length - 1];
  const valueLabel = opts.formatValue ? opts.formatValue(last.y) : String(last.y);
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${opts.label ?? 'Line chart'}">`
    + grid + labels
    + `<path d="${area}" class="area"/>`
    + `<path d="${line}" class="line" fill="none"/>`
    + dots
    + `<text x="${xAt(points.length - 1)}" y="${yAt(last.y) - 12}" class="last-value" text-anchor="end">${valueLabel}</text>`
    + '</svg>';
}

// A vertical bar chart. `bars` is [{ x: label, y: number }].
export function barChart(bars, opts = {}) {
  const width = opts.width ?? 720;
  const height = opts.height ?? 300;
  const padL = 58;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const values = bars.map((b) => b.y);
  const max = niceMax(Math.max(...values) * 1.08);
  const ticks = niceTicks(max, 4);
  const formatY = opts.formatY ?? ((v) => String(Math.round(v)));
  const slot = innerW / bars.length;
  const barW = Math.min(56, slot * 0.62);
  const yAt = (v) => padT + innerH - (v / max) * innerH;

  let grid = '';
  for (const t of ticks) {
    const y = yAt(t);
    grid += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" class="grid"/>`;
    grid += `<text x="${padL - 8}" y="${y + 4}" class="axis" text-anchor="end">${formatY(t)}</text>`;
  }
  let rects = '';
  bars.forEach((b, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    const y = yAt(b.y);
    const highlight = opts.highlight === i;
    rects += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${(padT + innerH - y).toFixed(1)}" rx="3" class="${highlight ? 'bar-hl' : 'bar'}">`
      + `<title>${b.x}: ${opts.formatValue ? opts.formatValue(b.y) : b.y}</title></rect>`;
    rects += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" class="bar-value" text-anchor="middle">${opts.formatValue ? opts.formatValue(b.y) : b.y}</text>`;
    rects += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 10}" class="axis" text-anchor="middle">${b.x}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${opts.label ?? 'Bar chart'}">`
    + grid + rects + '</svg>';
}

// A horizontal bar chart, used for shares that read better as rows.
export function hbarChart(rows, opts = {}) {
  const rowH = 34;
  const width = opts.width ?? 720;
  const height = rowH * rows.length + 46;
  const padL = 170;
  const padR = 64;
  const padT = 10;
  const innerW = width - padL - padR;
  const max = Math.max(...rows.map((r) => r.y)) * 1.05;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${opts.label ?? 'Horizontal bar chart'}">`;
  rows.forEach((r, i) => {
    const y = padT + i * rowH;
    const w = (r.y / max) * innerW;
    out += `<text x="${padL - 10}" y="${y + 17}" class="hbar-label" text-anchor="end">${r.x}</text>`;
    out += `<rect x="${padL}" y="${y}" width="${w.toFixed(1)}" height="22" rx="3" class="bar"/>`;
    out += `<text x="${padL + w + 8}" y="${y + 17}" class="bar-value">${opts.formatValue ? opts.formatValue(r.y) : r.y}</text>`;
  });
  out += '</svg>';
  return out;
}
