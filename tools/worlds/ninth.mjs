// World 5: 9th round, a Batman homage.
// Header: the caped profile against a red sun, as ASCII, with the name. Footer: the
// white-eyed close-up, as ASCII. Dividers: a stormy gothic city with rain, lightning,
// the bat signal in the clouds and a caped figure on a ledge.
// The two pictures are turned into ASCII once by tools/image_cells.py (-> tools/art/*.json).
import fs from "node:fs";
import path from "node:path";
import { hash, mix, svgDoc, asciiName, waveCss, tagline, shapesAscii, charLine, MONO, NAME } from "../lib.mjs";

const TAG = "dev · data · open to work-study 2027";
const art = (name) => JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "..", "art", `${name}.json`), "utf8"));
// One <text> line per row of the picture, each character in its own color.
function picture(data, x0, y0, cw, lh) {
  let s = "";
  data.lines.forEach((row, r) => {
    const cells = row.map((c) => (c ? { ch: c[0], color: c[1] } : null));
    if (cells.some(Boolean)) s += charLine(cells, x0, y0 + (r + 0.8) * lh, cw);
  });
  return `<g style="font-size:${lh}px">${s}</g>`;
}

const W = 900, CW = 4.6, LH = 7.6, SKY = "#06080E";
const CSS = `@keyframes flick{0%,100%{opacity:1}46%{opacity:1}48%{opacity:.8}50%{opacity:1}83%{opacity:.92}85%{opacity:1}}.sig{animation:flick 5s linear infinite}
@keyframes drift{from{transform:translateX(0)}to{transform:translateX(-70px)}}.cloud{animation:drift 26s ease-in-out infinite alternate}
@keyframes flash{0%,91%,100%{opacity:0}92%{opacity:.35}93%{opacity:0}94.5%{opacity:.22}96%{opacity:0}}.flash{animation:flash 9s linear infinite}
@keyframes win{0%,100%{opacity:.3}40%,70%{opacity:.9}}.win{animation:win ease-in-out infinite}`;

// The bat emblem as one polygon (right half mirrored), in units of the signal's radius.
const HALF = [[0, -0.1], [0.06, -0.24], [0.1, -0.12], [0.2, -0.14], [0.42, -0.26], [0.78, -0.3], [0.97, -0.06], [0.8, -0.02],
  [0.72, 0.12], [0.56, 0.06], [0.44, 0.2], [0.27, 0.13], [0.13, 0.3], [0, 0.24]];
const batPts = (cx, cy, r) => [...HALF, ...HALF.slice(1, -1).reverse().map(([x, y]) => [-x, y])].map(([x, y]) => [cx + x * r * 0.9, cy + y * r * 1.45]);  // taller than wide so the ASCII keeps the ears and scallops

// The signal: an ASCII disc, pale centre to gold rim, with the bat drawn on top in the
// sky's colour so it reads as a shadow cut out of the light.
function signal(cx, cy, r, seed) {
  const x0 = cx - r, y0 = cy - r;
  const glow = (d, c, row) => {
    const t = Math.min(1, Math.hypot(x0 + c * CW - cx, y0 + row * LH - cy) / r);
    return t < 0.75 ? mix("#FFFBE6", "#FFE680", t / 0.75) : mix("#FFE680", "#F0B020", (t - 0.75) / 0.25);
  };
  const art = shapesAscii([{ kind: "circle", cx, cy, r, color: glow }, { kind: "poly", pts: batPts(cx, cy, r), color: SKY }],
    { x0, y0, w: 2 * r, h: 2 * r, cw: CW, lh: LH, seed, grain: 0.22 });
  return `<g class="sig">${art}</g>`;
}

// Low ASCII storm clouds the light hits.
function clouds(H, n, seed, maxY) {
  const shapes = [];
  for (let i = 0; i < n; i++) shapes.push({ kind: "ellipse", cx: hash(i, 1, seed) * (W + 80), cy: 18 + hash(i, 2, seed) * maxY,
    rx: 50 + hash(i, 3, seed) * 80, ry: 8 + hash(i, 4, seed) * 10, color: (d) => mix("#121824", "#2C3446", d) });
  return `<g class="cloud">${shapesAscii(shapes, { x0: 0, y0: 0, w: W + 80, h: H, cw: CW, lh: LH, ramp: " .:-=", seed, grain: 0.3 })}</g>`;
}

// Gothic skyline: towers with spires, stepped art-deco tops or antennas, a few lit windows.
function gothic(base, seed, color, winColor, minH, maxH) {
  let b = "", wins = "", x = -10, i = 0;
  while (x < W + 10) {
    const bw = 26 + hash(i, 1, seed) * 40, bh = minH + hash(i, 2, seed) * (maxH - minH), top = base - bh, k = hash(i, 3, seed);
    b += `<rect x="${x.toFixed(0)}" y="${top.toFixed(0)}" width="${bw.toFixed(0)}" height="${(bh + 40).toFixed(0)}" fill="${color}"/>`;
    if (k < 0.35) b += `<polygon points="${x + 3},${top} ${x + bw / 2},${top - bh * 0.35} ${x + bw - 3},${top}" fill="${color}"/>`;
    else if (k < 0.65) b += `<rect x="${(x + bw * 0.15).toFixed(0)}" y="${(top - 12).toFixed(0)}" width="${(bw * 0.7).toFixed(0)}" height="13" fill="${color}"/><rect x="${(x + bw * 0.32).toFixed(0)}" y="${(top - 22).toFixed(0)}" width="${(bw * 0.36).toFixed(0)}" height="11" fill="${color}"/>`;
    else b += `<rect x="${(x + bw / 2 - 1).toFixed(0)}" y="${(top - 26).toFixed(0)}" width="2" height="26" fill="${color}"/>`;
    for (let wy = top + 8; wy < base - 4; wy += 11) for (let wx = x + 5; wx < x + bw - 6; wx += 8)
      if (hash(Math.round(wx), Math.round(wy), seed) > 0.86) {
        const d = (4 + hash(Math.round(wx), 3, seed) * 6).toFixed(1);
        wins += `<rect class="win" x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="3" height="5" fill="${winColor}" style="animation-duration:${d}s;animation-delay:-${(hash(Math.round(wy), 5, seed) * d).toFixed(1)}s"/>`;
      }
    x += bw + 1; i++;
  }
  return b + wins;
}

// Rain: slanted streaks in a strip that loops downwards forever.
function rain(H, n, seed) {
  let s = "";
  for (let i = 0; i < n; i++) { const x = hash(i, 1, seed) * (W + 60), y = hash(i, 2, seed) * H; s += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - 3).toFixed(0)}" y2="${(y + 11).toFixed(0)}"/>`; }
  return { svg: `<g class="rain" stroke="#8FA3C8" stroke-width="1" opacity=".35"><g>${s}</g><g transform="translate(0,-${H})">${s}</g></g>`,
    css: `@keyframes rain{from{transform:translate(0,0)}to{transform:translate(-30px,${H}px)}}.rain{animation:rain .8s linear infinite}` };
}

// A caped figure crouched on a ledge, seen from the side (feet at 0,0, facing left).
const vigilante = (x, y, s) => `<path transform="translate(${x},${y}) scale(${s})" fill="#000" d="M0 0 L5 -13 L9 -27 L8 -38 L9 -47 L10 -56 L13 -50 L17 -50 L20 -57 L21 -46 L25 -38 Q40 -34 52 2 L40 -2 L34 3 L26 -1 L18 3 Z"/>`;

const beam = (fx, fy, cx, cy, r, id) =>
  `<polygon points="${fx - 10},${fy} ${fx + 10},${fy} ${cx + r * 0.8},${cy + r * 0.6} ${cx - r * 0.8},${cy + r * 0.6}" fill="url(#${id})"/>`;
const DEFS = (H) => `<linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SKY}"/><stop offset="1" stop-color="#1A2233"/></linearGradient>
<linearGradient id="bm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFE680" stop-opacity=".28"/><stop offset="1" stop-color="#FFE680" stop-opacity=".05"/></linearGradient>`;

// Header: the caped profile against a red sun (ASCII), name and tagline on the dark left.
export function header() {
  const H = 330;
  const nm = asciiName({ text: NAME, cx: 300, baseline: 140, size: 110, maxW: 520, color: "#EDE3DC" });
  return svgDoc({
    w: W, h: H, label: `${NAME}: ${TAG}. A caped silhouette in profile against a red sun.`,
    css: waveCss("#EDE3DC", "#E0402A", 10, 3.6) + `text{${MONO}}`,
    body: `<rect width="${W}" height="${H}" fill="#000"/>${picture(art("profile"), W - 640, 0, 3.6, 6)}
${nm.svg}${tagline(TAG, 300, 190, "#A8968E", "#000")}`,
  });
}

// Divider 2: the stormy gothic city, bat signal in the clouds, caped figure on a tower.
export function city() {
  const H = 150, base = H - 8, r = 40, cx = W * 0.62, cy = 48, rn = rain(H, 80, 1), roof = base - 44;
  return svgDoc({
    w: W, h: H, label: "A stormy gothic city at night with the bat signal in the clouds",
    defs: DEFS(H),
    css: CSS + rn.css + `text{${MONO}}`,
    body: `<rect width="${W}" height="${H}" fill="url(#night)"/><rect class="flash" width="${W}" height="${H}" fill="#C8D4FF"/>${clouds(H, 6, 2, H * 0.45)}
${beam(cx - 120, base - 30, cx, cy, r, "bm")}${signal(cx, cy, r, 3)}
<g opacity=".6">${gothic(base - 10, 7, "#141B2A", "#C9A85A", H * 0.15, H * 0.4)}</g>${gothic(base, 3, "#080B12", "#E8C46A", H * 0.08, H * 0.25)}
<rect x="${W - 150}" y="${roof}" width="72" height="${H}" fill="#04060A"/><rect x="${W - 156}" y="${roof - 4}" width="84" height="5" fill="#04060A"/>${vigilante(W - 140, roof - 4, 0.6)}
${rn.svg}`,
  });
}

// Divider: rain over the rooftops while the signal sweeps across the sky.
export function sweep() {
  const H = 120, r = 32, rn = rain(H, 70, 5);
  return svgDoc({
    w: W, h: H, label: "Rain over gothic rooftops while the bat signal sweeps across the sky",
    defs: DEFS(H),
    css: CSS + rn.css + `text{${MONO}}@keyframes sweep{from{transform:translateX(-120px)}to{transform:translateX(${W + 120}px)}}.sw{animation:sweep 14s linear infinite}`,
    body: `<rect width="${W}" height="${H}" fill="url(#night)"/><rect class="flash" width="${W}" height="${H}" fill="#C8D4FF"/>${clouds(H, 6, 5, 40)}<g class="sw">${signal(0, 40, r, 6)}</g>
${gothic(H, 9, "#080B12", "#E8C46A", 14, 40)}${rn.svg}`,
  });
}

// Footer: the white-eyed close-up in the cowl (ASCII).
export function footer() {
  const H = 420;
  return svgDoc({
    w: W, h: H, label: "A close-up of a masked caped hero with glowing white eyes, against an orange background",
    css: `text{${MONO}}`,
    body: `<rect width="${W}" height="${H}" fill="#000"/>${picture(art("eyes"), 0, 0, 3.6, 6)}`,
  });
}
