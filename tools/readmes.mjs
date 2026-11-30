// npm run readmes  ->  previews/*.md (one README per world, plus "phases": all four in one page)
// The text lives here once; each version only changes which pictures go around it.
import fs from "node:fs";
import path from "node:path";

const MEET_USERS = 5; // typed by hand: the store hides this listing from the badge service

const img = (file, alt, base) => `<img src="${base}assets/${file}" alt="${alt}" width="100%">`;

// The page content, split in parts so pictures can go between them.
const INTRO = `<div align="center">

### hey, I'm Adam 👋

Second-year computer science student (BUT Informatique, data track) at IUT Toulouse.
I build things for **real users**, especially for a niche of people who think like me.
I want to truly understand what I build and get good at it: someone who can take on hard problems that keep the brain busy.

🎯 **Open to a work-study position (alternance)** in development, data or databases from **February 2027**,
in or around Toulouse.

<a href="https://chromewebstore.google.com/detail/musicmax/ofhnlejlgcdpbbcbchlgeoeiljaageij"><img src="https://img.shields.io/chrome-web-store/users/ofhnlejlgcdpbbcbchlgeoeiljaageij?style=flat-square&label=MusicMax%20users&color=1DB954" alt="MusicMax users"></a>&nbsp;<a href="https://chromewebstore.google.com/detail/dclibfnmfmaiholhdilomkgdadganfmo"><img src="https://img.shields.io/badge/MeetTogether%20users-${MEET_USERS}-5CC8FF?style=flat-square" alt="MeetTogether users: ${MEET_USERS}"></a>&nbsp;<a href="https://www.linkedin.com/in/adam-allouche/"><img src="https://img.shields.io/badge/LinkedIn-adam--allouche-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn"></a>&nbsp;<a href="https://buymeacoffee.com/thock"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-thock-FFC93C?style=flat-square&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee"></a>

</div>`;

const PROJECT_TABLE = (base) => `<table>
<tr>
<td width="50%" valign="top">

<img src="https://raw.githubusercontent.com/Allouche-Adam/MusicMax/main/icons/icon128.png" width="40" align="left" alt="">

**[MusicMax](https://github.com/Allouche-Adam/MusicMax)**<br>
Lyrics for the songs Spotify Web is missing: synced, karaoke, translations. Chrome & Firefox.

</td>
<td width="50%" valign="top">

<img src="https://raw.githubusercontent.com/Allouche-Adam/EffortCam/main/docs/logo.png" width="40" align="left" alt="">

**[EffortCam](https://github.com/Allouche-Adam/EffortCam)**<br>
Proof of effort: a timelapse screen recorder + focus timer for Windows. Ends every session with a video of how long you really worked.

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="${base}assets/icons/meettogether.png" width="40" align="left" alt="">

**[MeetTogether](https://chromewebstore.google.com/detail/dclibfnmfmaiholhdilomkgdadganfmo)** · [website](https://meettogether.vercel.app)<br>
Video chat with strangers on ome.tv & umingle, together with up to 5 friends on one shared camera. Friends join from a link.

</td>
<td width="50%" valign="top">

<img src="${base}assets/icons/pair-narrator.png" width="40" align="left" alt="">

**[Pair Narrator](https://github.com/Allouche-Adam/pair-narrator)**<br>
A Claude Code plugin that talks you through what the AI is building, and why. Out loud, if you want. Made for learners.

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="${base}assets/icons/epure.png" width="40" align="left" alt="">

**[Épure](https://github.com/Allouche-Adam/Epure)** · [live](https://epure-cleaner.vercel.app)<br>
Cleans your browser's password export (duplicates, weak and reused passwords) without sending it anywhere.

</td>
<td width="50%" valign="top">

<img src="${base}assets/icons/ascii-lab.png" width="40" align="left" alt="">

**[ASCII Lab](https://ascii-lab-adam.vercel.app)** · [code](https://github.com/Allouche-Adam/ascii-lab)<br>
Turn pictures, GIFs, videos or your webcam into colored, animated ASCII art. Free, runs in your browser. Save as PNG, animated SVG or video.

</td>
</tr>
</table>`;
const PROJECTS = (base) => `### what I've built

${PROJECT_TABLE(base)}`;

const USE = `**data:** \`SQL\` \`PL/SQL\` \`PostgreSQL\` \`Oracle APEX\` \`Python\`<br>
**dev:** \`Java\` \`JavaScript\` \`TypeScript\` \`Next.js\` \`Node.js\` \`Supabase\` \`WebRTC\` \`Playwright\`<br>
**tools:** \`Git\` \`Vercel\` \`Claude Code\``;

const NOW = `- 🧪 building **SkillSwiper**: helps anyone (not just developers) find and install AI tools through short videos and plain-language search
- 📚 writing down every decision, so I understand my own code`;

const STACK = `### what I use

${USE}

### right now

${NOW}`;

// For visitors who want a page like this one.
const MAKE_YOUR_OWN = (base) => `### want a README like this?

- 🎨 **Turn any picture, GIF or video into ASCII art** with **[ASCII Lab](https://ascii-lab-adam.vercel.app)** (free, [code here](https://github.com/Allouche-Adam/ascii-lab)). Press Download → *Animated image (SVG)*, put the file in your repo, and show it with \`<img src="your-file.svg" width="100%">\`: it keeps moving on GitHub.
- 🌊 **Want the scenes on this page?** They're generated by code in [\`tools/\`](${base}tools/): fork [this repo](https://github.com/Allouche-Adam/Allouche-Adam), change the name in \`tools/lib.mjs\`, then run \`npm install\`, \`npm run build\` and \`npm run readmes\`.

If you make one, I'd love to see it ✨`;

const CREDIT = (base) =>`<div align="center"><sub>every picture on this page is code: text characters and shapes, animated. <a href="${base}tools/">here's how</a>.</sub></div>`;

const page = (base, parts) => parts.join("\n\n") + "\n";

const WORLDS = {
  ocean: { emoji: "🌊", alt: "the ocean", d1: "rolling waves with a fish", d2: "glowing jellyfish" },
  spirit: { emoji: "🔮", alt: "flowing colors", d1: "flowing colors", d2: "a constellation drawing itself" },
  meadow: { emoji: "🌳", alt: "a sunny meadow", d1: "butterflies over flowers", d2: "sunflowers by a fence" },
  midnight: { emoji: "🌙", alt: "a purple midnight city", d1: "a city at dusk", d2: "a train crossing a bridge at dusk" },
};
const nameAlt = "Adam Allouche, in animated ASCII art: dev, data, creative code, open to work-study 2027";
const scene = (k, part, alt, base) => img(`${k}-${part}.svg`, alt, base);

// GitHub has no buttons or tabs, but <details> opens in place when clicked:
// each world can be previewed without leaving the page.
const PICK = (base) => `### pick a world

${Object.entries(WORLDS).map(([k, w]) => `<details><summary><b>${w.emoji} ${k}</b></summary>

${scene(k, "header", `${nameAlt}, over ${w.alt}`, base)}
${scene(k, "div1", w.d1, base)}
${scene(k, "div2", w.d2, base)}
${scene(k, "footer", `${w.alt}, footer`, base)}

</details>`).join("\n")}`;

// ---------------- 9th round: the main profile page ----------------
// Batman homage (tools/worlds/ninth.mjs). Links are chunky black/yellow buttons.
const button = (href, label, message, logo = "") =>
  `<a href="${href}"><img src="https://img.shields.io/badge/${encodeURIComponent(label.replace(/-/g, "--"))}-${encodeURIComponent(message.replace(/-/g, "--"))}-05070D?style=for-the-badge&labelColor=2B3F9E${logo ? `&logo=${logo}&logoColor=FFD84A` : ""}" alt="${label}: ${message}"></a>`;
const NINTH_INTRO = `<div align="center">

Second-year computer science student (BUT Informatique, data track) at IUT Toulouse.<br>
I build things for **real users**, especially for a niche of people who think like me.<br>
I want to truly understand what I build and get good at it: someone who can take on hard problems that keep the brain busy.

<a href="https://chromewebstore.google.com/detail/musicmax/ofhnlejlgcdpbbcbchlgeoeiljaageij"><img src="https://img.shields.io/chrome-web-store/users/ofhnlejlgcdpbbcbchlgeoeiljaageij?style=for-the-badge&label=MusicMax%20users&color=05070D&labelColor=2B3F9E&logo=googlechrome&logoColor=FFD84A" alt="MusicMax users"></a>&nbsp;${button("https://chromewebstore.google.com/detail/dclibfnmfmaiholhdilomkgdadganfmo", "MeetTogether users", String(MEET_USERS), "googlechrome")}&nbsp;${button("https://www.linkedin.com/in/adam-allouche/", "LinkedIn", "adam-allouche", "linkedin")}&nbsp;${button("mailto:adam.allouche@proton.me", "Email", "adam.allouche@proton.me", "protonmail")}&nbsp;${button("https://buymeacoffee.com/thock", "Buy me a coffee", "thock", "buymeacoffee")}

</div>`;

export function ninthPage(base) {
  const a = (f, alt) => img(f, alt, base);
  return page(base, [
    a("ninth-header.svg", "Adam Allouche: dev and data, BUT Informatique at IUT Toulouse, open to work-study from February 2027, next to a caped silhouette in profile"),
    NINTH_INTRO,
    a("ninth-title-built.svg", "what I've built"), PROJECT_TABLE(base),
    a("ninth-title-stack.svg", "what I use"), USE,
    a("ninth-title-now.svg", "right now"), NOW,
    a("ninth-footer.svg", "a masked caped hero with glowing white eyes"),
    // Small on purpose: a quiet view counter, not one of the big buttons.
    `<p align="right"><img src="https://hits.sh/github.com/Allouche-Adam.svg?style=flat-square&label=views&color=05070D&labelColor=2B3F9E" alt="profile views"></p>`,
  ]);
}

export function build(base = "../") {
  const out = {};
  for (const [k, w] of Object.entries(WORLDS)) {
    out[k] = page(base, [scene(k, "header", `${nameAlt}, over ${w.alt}`, base), INTRO, scene(k, "div1", w.d1, base), PROJECTS(base),
      scene(k, "div2", w.d2, base), STACK, scene(k, "footer", `${w.alt}, animated`, base), PICK(base), MAKE_YOUR_OWN(base), CREDIT(base)]);
  }
  // all four worlds in one scroll: sea -> colors -> city sunset -> meadow, then pick a world
  out.phases = page(base, [
    scene("ocean", "header", `${nameAlt}, over the ocean`, base), INTRO,
    scene("spirit", "div1", "flowing colors", base), PROJECTS(base),
    scene("midnight", "div1", "a purple dusk over the city", base), STACK,
    scene("meadow", "footer", "a meadow with a tree whose apple falls", base), PICK(base), MAKE_YOUR_OWN(base), CREDIT(base),
  ]);
  out.ninth = ninthPage(base);
  return out;
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, "/")}`) {
  const dir = path.join(import.meta.dirname, "..", "previews");
  fs.mkdirSync(dir, { recursive: true });
  for (const [k, md] of Object.entries(build("../"))) {
    fs.writeFileSync(path.join(dir, `${k}.md`), md);
    console.log(`  previews/${k}.md`);
  }
  // The real profile page: the version picked (change MAIN to switch).
  const MAIN = "ninth";
  fs.writeFileSync(path.join(import.meta.dirname, "..", "README.md"), build("")[MAIN]);
  console.log(`  README.md = ${MAIN}`);
}
