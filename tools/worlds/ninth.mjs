// The 9th round page: a Batman homage in the 90s animated show's look (deep blue, black,
// one yellow accent). Header: the caped profile on the right (a picture turned into ASCII
// by tools/image_cells.py -> tools/art/*.json) and an info panel on the left. Footer: the
// white-eyed close-up. Section titles are small Batcomputer-style strips.
import fs from "node:fs";
import path from "node:path";
import { hash, svgDoc, asciiName, waveCss, tagline, charLine, MONO, NAME } from "../lib.mjs";

const W = 900, BLUE = "#7F9BFF", PALE = "#E8EEFF", YELLOW = "#FFD84A";
const UI = (size, color, extra = "") => `fill="${color}" style="font-family:ui-monospace,Consolas,Menlo,monospace;font-size:${size}px;letter-spacing:3px;font-weight:600${extra}"`;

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

// The yellow status lights from the Batcomputer panel, blinking one after another.
const LIGHTS_CSS = `@keyframes lamp{0%,100%{opacity:.35}30%,60%{opacity:1}}.lamp{animation:lamp 2.4s ease-in-out infinite}`;
const lights = (x, y) => [0, 1, 2].map((i) => `<ellipse class="lamp" cx="${x + i * 26}" cy="${y}" rx="9" ry="6" fill="${YELLOW}" style="animation-delay:${i * 0.4}s"/>`).join("");

// Weather: rain streaks in a strip that loops downwards (two copies stacked, so the loop
// has no gap), plus a lightning flash every few seconds (a double flicker, like the real thing).
function rain(w, h, n, seed) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = hash(i, 1, seed) * (w + 80), y = hash(i, 2, seed) * h, len = 9 + hash(i, 3, seed) * 8;
    s += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - len * 0.28).toFixed(0)}" y2="${(y + len).toFixed(0)}"/>`;
  }
  return `<g class="rain" stroke="#9FB2E0" stroke-width="1.1" opacity=".38"><g>${s}</g><g transform="translate(0,-${h})">${s}</g></g>`;
}
const WEATHER_CSS = (h) => `@keyframes rain{from{transform:translate(0,0)}to{transform:translate(-${Math.round(h * 0.28)}px,${h}px)}}.rain{animation:rain .75s linear infinite}
@keyframes flash{0%,90%,100%{opacity:0}91%{opacity:.28}92.5%{opacity:0}94%{opacity:.18}96%{opacity:0}}.flash{animation:flash 8s linear infinite}`;
// The flash is drawn last, on top of everything (name, picture, rain), so one flash lights the whole header.

export function header() {
  // A wide strip: the name big on one line on the left, side by side with the picture on
  // the right; tagline and info under the name.
  const HW = 1400, H = 440, imgX = HW - 550, cx = 420;
  const nm = asciiName({ text: NAME, cx, baseline: 165, size: 150, maxW: 760, color: PALE });
  const line = (y, s, color = BLUE, size = 13) => `<text x="${cx}" y="${y}" text-anchor="middle" ${UI(size, color)}>${s}</text>`;
  return svgDoc({
    w: HW, h: H, label: `${NAME}: dev and data, BUT Informatique at IUT Toulouse, open to work-study from February 2027. A caped silhouette in profile, Batman-style.`,
    defs: `<linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>`,
    css: waveCss(PALE, YELLOW, 8, 3.6) + LIGHTS_CSS + WEATHER_CSS(H) + `text{${MONO}}`,
    body: `<rect width="${HW}" height="${H}" fill="#000"/>${picture(art("batcomputer"), imgX, 0, 3.6, 6)}
<rect x="${imgX - 2}" width="200" height="${H}" fill="url(#fade)"/>
${nm.svg}${tagline("dev · data · open to work-study 2027", cx, 222, "#B8C4E8", "#000").replace("font-size:13px", "font-size:17px")}
<rect x="${cx - 220}" y="252" width="440" height="2" fill="#1E2A5A"/>
${line(290, "BUT INFORMATIQUE · DATA TRACK · IUT TOULOUSE")}${line(322, "OPEN TO WORK-STUDY · FROM FEBRUARY 2027", YELLOW, 15)}
${lights(cx - 26, 370)}${rain(HW, H, 220, 4)}
<rect class="flash" width="${HW}" height="${H}" fill="#C8D4FF"/>`,
  });
}

// Section title strip: blue light band, yellow lamp, title in caps.
export function title(text) {
  const H = 58;
  return svgDoc({
    w: W, h: H, label: text, radius: 10,
    defs: `<linearGradient id="band" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2A3C9A"/><stop offset=".55" stop-color="#121A45"/><stop offset="1" stop-color="#000"/></linearGradient>`,
    css: LIGHTS_CSS,
    body: `<rect width="${W}" height="${H}" fill="#000"/><rect y="12" width="${W}" height="34" fill="url(#band)"/>
<ellipse class="lamp" cx="30" cy="29" rx="9" ry="6" fill="${YELLOW}"/><text x="54" y="35" ${UI(16, PALE)}>${text}</text>`,
  });
}

// Footer: the white-eyed close-up in the cowl.
export function footer() {
  return svgDoc({
    w: W, h: 420, label: "A close-up of a masked caped hero with glowing white eyes, against an orange background",
    css: `text{${MONO}}`,
    body: `<rect width="${W}" height="420" fill="#000"/>${picture(art("eyes"), 0, 0, 3.6, 6)}`,
  });
}
