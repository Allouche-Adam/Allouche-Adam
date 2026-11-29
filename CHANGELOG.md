# Changelog

## 2026-11-29
- New world, **9th round**, a Batman homage (`tools/worlds/ninth.mjs`, `assets/ninth-*.svg`):
  - The header is the caped profile against a red sun, turned into ASCII, with "Adam Allouche" and "dev · data · open to work-study 2027".
  - The footer is the white-eyed close-up in ASCII.
  - Dividers:
    - The bat signal sweeping over rainy gothic rooftops.
    - The stormy city with the signal in the clouds and a caped figure on a tower.
  - New `tools/image_cells.py` (Pillow) turns a picture into ASCII cells (`tools/art/*.json`) that the build reads. The source pictures stay out of git (`tools/art-src/`).
  - Not on the profile yet (README.md is still meadow).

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
