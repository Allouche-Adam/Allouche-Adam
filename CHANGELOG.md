# Changelog

## 2026-11-30
- A small "views" counter (hits.sh, flat badge in the page colors) sits bottom-right under the footer.

## 2026-11-29
- **The profile README is now the 9th round page** (a Batman homage), replacing meadow:
  - The header is a wide strip (1400px). "Adam Allouche" is big on one line in ASCII on the left, side by side with the caped profile from the 90s animated show (also ASCII) on the right. Under the name: "dev · data · open to work-study 2027", BUT Informatique · data track · IUT Toulouse, "open to work-study · from February 2027", and blinking yellow panel lights. Weather: rain falls over the whole header, and lightning flickers every 8 seconds.
  - The links are chunky black-and-yellow buttons: MusicMax users, MeetTogether users, LinkedIn, Email (adam.allouche@proton.me), Buy me a coffee.
  - Section titles are Batcomputer-style strips (what I've built, what I use, right now). The footer is the white-eyed close-up in ASCII.
  - Removed from the page: the middle images, "pick a world", "want a README like this?" and the "every picture is code" line. The other worlds are still built as previews.
- New `tools/image_cells.py` (Pillow) turns a picture into ASCII cells (`tools/art/*.json`) that the build reads. The source pictures stay out of git (`tools/art-src/`).
- The MeetTogether count lives in one constant, `MEET_USERS`, in `tools/readmes.mjs`. "Effortcam" is now "EffortCam".

## 2026-11-23
- The MeetTogether badge now shows its user count ("MeetTogether users 5"), typed in by hand, in place of the plain "Chrome Web Store" badge.

## 2026-11-21
- The main README is now the **meadow** world (ocean stays under "pick a world").
- Intro is centered. New badges: MeetTogether on the Chrome Web Store and LinkedIn (no MeetTogether user count: its mature listing hides the number from the badge service).

## 2026-11-19
- MeetTogether is live: its project card links to the Chrome Web Store and the website instead of saying "coming to the Chrome Web Store".

## 2026-11-18
- New intro: building for real users and a niche of like-minded people, and mastering hard problems, instead of "getting into creative code / art". Removed the "next: creative coding" line from "right now".

## 2026-11-17 (later)
- The main README is now the **ocean** world (with "pick a world" at the bottom of every version); the 4-phase page is kept as a preview only.
- The "anime" world is renamed **midnight** (files, code and labels).
- Smoother ASCII name on the meadow: smaller cells and a softer character ramp.
- Project icons for every project; Pair Narrator, Épure and ASCII Lab icons made with Gemini (corners made transparent). Buildune removed from the project list (the repo stays).

## 2026-11-17
- Added ASCII Lab to "what I've built" and a "want a README like this?" section; removed the MeetTogether screenshot.
- First version: four animated ASCII worlds (ocean, spirit, meadow, anime), each with a header, two dividers and a footer; a 4-phase README with clickable "pick a world" sections.
- Fixed while building: duplicated `style` attributes made SVGs invalid; a `\n` broke the README generator; sunflowers and the meadow name were too faint on the light sky (denser characters).
