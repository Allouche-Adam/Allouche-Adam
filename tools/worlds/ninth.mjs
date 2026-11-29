// World 5: 9th round. A black night sky with a yellow signal light projected into the
// clouds, "IX" cut out of it (the persona's numeral), a searchlight beam, the name in ASCII.
import { hash, mix, svgDoc, asciiName, waveCss, tagline, shapesAscii, MONO, TAGLINE } from "../lib.mjs";

const W = 900, BG = "#050505", CW = 4.6, LH = 7.6;
const SIG_CSS = `@keyframes flick{0%,100%{opacity:1}46%{opacity:1}48%{opacity:.82}50%{opacity:1}83%{opacity:.93}85%{opacity:1}}.sig{animation:flick 5s linear infinite}
@keyframes drift{from{transform:translateX(0)}to{transform:translateX(-70px)}}.cloud{animation:drift 26s ease-in-out infinite alternate}`;

// The signal: an ASCII disc, pale in the middle and gold at the rim. "IX" is drawn on top
// in the sky's color, so it reads as a hole cut out of the light.
function signal(cx, cy, r, seed) {
  const x0 = cx - r, y0 = cy - r;
  const glow = (d, c, row) => {
    const t = Math.min(1, Math.hypot(x0 + c * CW - cx, y0 + row * LH - cy) / r);
    return t < 0.75 ? mix("#FFFBE6", "#FFE680", t / 0.75) : mix("#FFE680", "#F0B020", (t - 0.75) / 0.25);
  };
  const h = r * 1.05, top = cy - h / 2, bot = cy + h / 2, sw = r * 0.2;
  const rect = (x1, y1, x2, y2) => ({ kind: "poly", pts: [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], color: BG });
  const ix = [
    rect(cx - r * 0.56, top, cx - r * 0.36, bot),                 // I
    rect(cx - r * 0.7, top, cx - r * 0.22, top + sw * 0.6),       // its serifs
    rect(cx - r * 0.7, bot - sw * 0.6, cx - r * 0.22, bot),
    { kind: "line", x1: cx - r * 0.12, y1: top, x2: cx + r * 0.6, y2: bot, w: sw, color: BG },   // X
    { kind: "line", x1: cx + r * 0.6, y1: top, x2: cx - r * 0.12, y2: bot, w: sw * 0.7, color: BG },
  ];
  const art = shapesAscii([{ kind: "circle", cx, cy, r, color: glow }, ...ix],
    { x0, y0, w: 2 * r, h: 2 * r, cw: CW, lh: LH, ramp: " .:-=+*#%@", seed, grain: 0.22 });
  return `<g class="sig">${art}</g>`;
}

// Low grey ASCII clouds the light is projected onto.
function clouds(H, n, seed, maxY) {
  const shapes = [];
  for (let i = 0; i < n; i++) {
    const cx = hash(i, 1, seed) * (W + 80), cy = 20 + hash(i, 2, seed) * maxY;
    shapes.push({ kind: "ellipse", cx, cy, rx: 50 + hash(i, 3, seed) * 70, ry: 8 + hash(i, 4, seed) * 10, color: (d) => mix("#141414", "#2E2E2E", d) });
  }
  return `<g class="cloud">${shapesAscii(shapes, { x0: 0, y0: 0, w: W + 80, h: H, cw: CW, lh: LH, ramp: " .:-=", seed, grain: 0.3 })}</g>`;
}

// A searchlight cone from below the frame up to the signal.
const beam = (fx, fy, cx, cy, r, id) =>
  `<polygon points="${fx - 14},${fy} ${fx + 14},${fy} ${cx + r * 0.8},${cy + r * 0.6} ${cx - r * 0.8},${cy + r * 0.6}" fill="url(#${id})"/>`;
const beamGrad = (id) => `<linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFE680" stop-opacity=".22"/><stop offset="1" stop-color="#FFE680" stop-opacity=".04"/></linearGradient>`;

export function header({ withName = true } = {}) {
  const H = withName ? 330 : 150;
  const r = withName ? 92 : 46, cx = withName ? 690 : W / 2, cy = withName ? 132 : 62;
  const nm = withName && asciiName({ text: "9th round", cx: 300, baseline: 150, size: 130, maxW: 470, color: "#E7E7E5" });
  return svgDoc({
    w: W, h: H,
    label: withName ? `9th round, Adam Allouche: ${TAGLINE}. A yellow signal light with IX in it, shining into a night sky.` : "A yellow signal light with IX in it, shining into a night sky",
    defs: beamGrad("bm"),
    css: SIG_CSS + waveCss("#E7E7E5", "#FFE680", 10, 3.6).replace(".lt{", ".nm .lt{") + `text{${MONO}}`,
    body: `<rect width="${W}" height="${H}" fill="${BG}"/>${clouds(H, withName ? 9 : 5, 2, H * 0.7)}
${beam(cx + (withName ? 140 : 0), H + 10, cx, cy, r, "bm")}${signal(cx, cy, r, 3)}
${nm ? `<g class="nm">${nm.svg}</g>${tagline(TAGLINE, 300, 200, "#9A9A96", BG)}` : ""}`,
  });
}

// Divider: the signal sweeping slowly across the sky, like a searchlight looking for someone.
export function sweep() {
  const H = 120, r = 38;
  return svgDoc({
    w: W, h: H, label: "A small IX signal light sweeping across a dark sky",
    css: SIG_CSS + `text{${MONO}}@keyframes sweep{from{transform:translateX(-120px)}to{transform:translateX(${W + 120}px)}}.sw{animation:sweep 14s linear infinite}`,
    body: `<rect width="${W}" height="${H}" fill="${BG}"/>${clouds(H, 6, 5, H * 0.6)}<g class="sw">${signal(0, H / 2, r, 6)}</g>`,
  });
}

export function footer() {
  const H = 240, r = 62, cx = W / 2, cy = 92;
  return svgDoc({
    w: W, h: H, label: "The IX signal light over a dark sky: see you next round",
    defs: beamGrad("bf"),
    css: SIG_CSS + `text{${MONO}}`,
    body: `<rect width="${W}" height="${H}" fill="${BG}"/>${clouds(H, 7, 8, 150)}${beam(cx, H + 10, cx, cy, r, "bf")}${signal(cx, cy, r, 9)}
<text x="${cx}" y="${H - 34}" text-anchor="middle" fill="#9A9A96" style="font-family:ui-monospace,Consolas,Menlo,monospace;font-size:11px;letter-spacing:3px;font-weight:400">see you next round</text>`,
  });
}
