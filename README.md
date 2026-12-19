# Wish Code · 心愿密码 — Make a wish come true

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

- Live site: https://wishcode.ch/
- Source (open source, MIT): https://github.com/j19-plusone/wish-code-20261024

Version v2.3.1 · 2026-12-19. Wish Code is an entertainment AI-divination web app, first shown at the Zurich Hackathon (27–28 Nov 2026). Formerly "Miracle Code / 奇迹代码".

Silently make a wish, spin three 1–99 slot reels, and get a Meihua Yishu (梅花易数) I Ching reading (primary / process / outcome hexagrams, five-element Body/Use) with a 0–100 fortune score, strengths, weaknesses and advice — framed by the real night sky above you (IAU 88 constellations computed for your location and time).

## Features
- 14 interface languages (中文, English, Deutsch, Italiano, Français, Español, Português, Svenska, Suomi, 한국어, 日本語, ไทย, العربية, فارسی)
- Voice read-aloud and voice wish input in the selected language (browser speech APIs)
- Download your result as a text file; results are burn-after-reading (nothing is kept on a server or in storage)
- Free reading; Stage 2 paid detailed reading by category (Love, Career, Study, Promotion, Friendship, Family), CHF/EUR 9.90 each, paid through Stripe Payment Links. The detailed reading (line-by-line analysis, timing window, action plan) is written in 中文, English and Deutsch; other languages show it in English.
- Read-aloud with female/male voices and 11 divine & legendary personas
- Tianchang Temple (天长观) section in `tianchang/`
- No build step and no dependencies: a single self-contained `index.html`

## Run locally
It is a static site.

```bash
git clone https://github.com/j19-plusone/wish-code-20261024.git
cd wish-code-20261024
python3 -m http.server 8000   # then open http://localhost:8000
```

Opening `index.html` directly also works, but voice input and geolocation need HTTPS or localhost.

## Deploy
Deployed with GitHub Pages from the `main` branch (custom domain in `CNAME`, `.nojekyll` so files are served as-is). Any static host works: copy the repository contents.

## Payments (and an honest limitation)
The unlock button sends the visitor to the Stripe Payment Link for the chosen category; after payment Stripe redirects to `https://wishcode.ch/?paid=<category>`, and the page restores the reading and unlocks it (kept in the browser's localStorage). Because the site is static, this return is **not verified on a server**: anyone can type the URL to unlock the entertainment content. Payment Link URLs are public by design; no secret keys are in this repository. If you fork the project, replace `PAYLINKS` in `index.html` with your own links.

## Privacy
Full notice (5 languages): [privacy.html](privacy.html) · https://wishcode.ch/privacy.html

- Wish Code only performs the reading and stores no personal information. To keep a result, download it yourself (`Download result` button, generated in your browser). Results are burn-after-reading.
- No backend, no accounts, no analytics, no cookies, no ads or trackers; no external fonts or CDN. The repository contains no visitor data.
- Your wish, numbers, reading and unlock state live in page memory only and are cleared on a new wish or when you leave. `wc_pending` (the reading) exists in localStorage only during the Stripe round trip: it is deleted the moment you return, ignored after one hour and removed on any normal load. Tianchang drafts you type are session-only. Settings (language, currency, voice, music mute, Tianchang time zone/progress) stay in localStorage; they are not personal information.
- Location is requested only after you tap "Use my location for the real sky" (coordinates go to OpenStreetMap Nominatim for the city name; nothing is stored or remembered). The nearby-resource search asks for an approximate location only when you send a wish, and opens Google Maps/Search links that contain the wish text.
- Voice input/read-aloud use your browser's speech features (audio may be processed by the browser vendor).
- Payments are handled by Stripe Payment Links (card/contact data go to Stripe; Wish Code never sees card numbers). Hosting is GitHub Pages.
- Operator: WDEO Forum GmbH, Zurich. Privacy questions: https://github.com/j19-plusone/wish-code-20261024/issues

## Contributing
Issues and pull requests are welcome. Keep the site static and dependency-free, keep release notes in `CHANGELOG.md`, and keep the visible "Updated … Europe/Zurich" line current.

## License
MIT — see [LICENSE](LICENSE). Copyright (c) 2026 Wish Code contributors.

## Credits
Constellation data: d3-celestial by Olaf Frohn (BSD-3-Clause), https://github.com/ofrohn/d3-celestial

⚠️ For entertainment only. Not medical, legal, financial or other professional advice.
