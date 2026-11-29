// The 9th round page: a Batman homage in the 90s animated show's look (deep blue, black,
// one yellow accent). Header: the caped profile on the right (a picture turned into ASCII
// by tools/image_cells.py -> tools/art/*.json) and an info panel on the left. Footer: the
// white-eyed close-up. Section titles are small Batcomputer-style strips.
import fs from "node:fs";
import path from "node:path";
import { svgDoc, asciiName, waveCss, tagline, charLine, MONO, NAME } from "../lib.mjs";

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

export function header() {
  // the name big on one line across the top (like the other worlds), the tagline under it,
  // then the info panel (left) and the picture (right) below
  const H = 640, imgX = 350, imgY = 200;
  const nm = asciiName({ text: NAME, cx: W / 2, baseline: 140, size: 150, maxW: 840, color: PALE });
  const line = (y, s, color = BLUE, size = 11) => `<text x="28" y="${y}" ${UI(size, color)}>${s}</text>`;
  return svgDoc({
    w: W, h: H, label: `${NAME}: dev and data, BUT Informatique at IUT Toulouse, open to work-study from February 2027. A caped silhouette in profile, Batman-style.`,
    defs: `<linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>`,
    css: waveCss(PALE, YELLOW, 8, 3.6) + LIGHTS_CSS + `text{${MONO}}`,
    body: `<rect width="${W}" height="${H}" fill="#000"/>${picture(art("batcomputer"), imgX, imgY, 3.6, 6)}
<rect x="${imgX - 2}" y="${imgY}" width="200" height="${H - imgY}" fill="url(#fade)"/>
${nm.svg}${tagline("dev · data · open to work-study 2027", W / 2, 192, "#B8C4E8", "#000")}
${line(290, "BUT INFORMATIQUE · DATA TRACK")}${line(314, "IUT TOULOUSE")}
<rect x="28" y="336" width="290" height="2" fill="#1E2A5A"/>
${line(370, "OPEN TO WORK-STUDY", YELLOW, 13)}${line(394, "FROM FEBRUARY 2027", YELLOW, 13)}
${lights(37, 450)}<rect x="118" y="440" width="6" height="22" fill="${BLUE}"/><rect x="132" y="440" width="6" height="22" fill="${BLUE}"/>
${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${28 + i * 16}" y="482" width="8" height="10" fill="#3D5AC8"/>`).join("")}`,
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
