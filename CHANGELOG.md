# Changelog

## v2.4.0 — 2026-12-19
- Wish-relay MVP. The homepage is simplified: 心愿净化 and 心愿实现 are no longer on the main page. Under the wish input, the three items are now 许愿 · Make a Wish / 领愿 · Claim a Wish / 回愿 · Return the Vow (bilingual in all 14 languages), aligned one-to-one above the three number reels.
- 许愿 keeps the existing wish input and reading flow (Stripe unlocks, download, burn-after-reading). 领愿 scrolls to the list of public wishes. 回愿 opens the new temple.html, which holds the moved purification and 天长观 / 三清山 content plus the wish-relay copy.
- New small line under Start: 领愿人 点击心愿 助力实现 (translated in all languages).
- Floating wishes in the starry background: Jessica's two public wishes (highlighted, clickable) and six decorative example wishes (not clickable). On phones they drift in a sky band under the Start hint, with decorative wishes beside the logo.
- New wishes.json with the public wishes (translated into all 14 languages). Each public wish has a static page: /w/birthday-0519/ and /w/cofounder/, with Open Graph tags, details, 领愿 · I can help (mailto to info@wishcode.ch), share (Web Share API or copy link) and a link home.
- Public/private note under the wish input: private by default; publishing a public wish is coming soon.
- Privacy page: new section on private wishes (burn-after-reading, nothing stored) and public wishes (only wishes the wisher chooses to publish; currently only Jessica's, curated by the site owner).

## v2.3.2 — 2026-12-19
- The "01 / 02 / 03" numbers are removed from the three section items below the wish input (all languages) and from the small labels above the 心愿净化 and 心愿实现 section headers. No numbering remains on the page.

## v2.3.1 — 2026-12-19
- Homepage layout (Jessica's review on her phone): the entry to the three sections now sits directly below the wish input. The top navigation, the flow strip and the three cards above the logo, and the "01 心愿预测" header above the logo, are removed.
- The row of five small items under the input (预测心愿, 加持心愿, 助力心愿, 净化心愿, 配对心愿) is replaced by exactly three items: 01 心愿预测 · Wish Predict, 02 心愿净化 · Wish Purify, 03 心愿实现 · Wish Fulfill, with bilingual labels in all 14 site languages (the English subtitle is omitted when the page is in English). Each item jumps to its section.
- The three number-code reels and the start button are directly below the three items and visible from the start. While idle, the reels roll continuously as an ambient animation. Starting a reading hands the reels to the existing start/stop logic, so the reading, result, Stripe unlocks and paid return work as before; the reels resume rolling for a new wish.
- The nearby-resource search (send button and Enter in the wish box) is unchanged; the old 配对心愿 shortcut is gone with the five-item row.
- Founder's Message (创始人寄语) text changed to "让我们心愿相连，编织最美好的世界。Wish Code 实现梦想。" with translations in all 14 languages (en: "Let our wishes connect and weave the most beautiful world. Wish Code makes dreams come true.").
- Stripe buttons, download result, privacy link and burn-after-reading unchanged.

## v2.3.0 — 2026-12-19
- Three sections forming the loop 预测 → 净化 → 实现 → 还愿 → 新心愿 (Predict → Purify → Fulfill → Give thanks → New wish): a top navigation and three homepage cards link to the three sections. Labels and copy in all 14 site languages (中文, English, Deutsch, Français, Italiano, Español, Português, Svenska, Suomi, 한국어, 日本語, ไทย, العربية, فارسی); English names Wish Predict, Wish Purify, Wish Fulfill.
- 01 心愿预测 · Wish Predict: the existing wish input, three-number / 易经 · 梅花易数 · 星象 reading, read-aloud, share, download result, burn-after-reading and the six Stripe 9.90 category unlocks with the paid-return flow, unchanged. Choosing it in the navigation reveals the number reels (same as the existing 预测心愿 button). A "Next: Wish Purify" link follows the section.
- 02 心愿净化 · Wish Purify: new section framed as entering 三清山 · 天长观, a quiet sanctuary to let go of 杂念 / 负面 / 焦虑 (mindfulness moment, for entertainment). New client-side purification: write a distracting or negative thought and it dissolves into mist; optional calm-breathing orb (4 s in, 6 s out). Nothing typed is stored or sent. The existing 天长观 entry (许愿、还愿、静坐、诵经 in the Tianchang page) moved from below the wish box into this section and is labelled 进入天长观 · 三清山.
- 03 心愿实现 · Wish Fulfill (MVP, client-side only): wish field (prefilled from the wish typed in section 1 when focused), five small action steps as a check-in checklist with progress, downloadable as a text file; "Invite a friend as witness" via the Web Share API or copy-link (generic invitation text plus https://wishcode.ch/, no personal data); "心愿配对 · Wish pairing — coming soon" teaser (朋友见证 / 同愿伙伴 / 助愿人); 还愿 · 许下新心愿 clears the page and returns to section 1.
- Returning from Stripe still restores and unlocks the reading and scrolls to it. Deep links to each section are supported.
- New files sections.js and sections.css. No new third-party services, trackers or storage. Privacy page and footer unchanged.

## v2.2.0 — 2026-12-09
- Privacy notice page `privacy.html` (中文, English, Deutsch, Français, Italiano; other languages show English; language switcher follows the site's saved language). Describes only what the code does: no backend, no accounts, no analytics, no cookies; Stripe, OpenStreetMap Nominatim, Google links, browser speech and GitHub Pages hosting named as the third parties involved. Contact via GitHub Issues.
- Location only after a click: the page no longer asks for geolocation on load. A button in the sky panel ("Use my location for the real sky", 14 languages) requests it with `enableHighAccuracy:false`; the choice is not remembered. Until then a generic sky preview is shown. The nearby-resource search shows a one-line note (14 languages) that an approximate location will be used and can be declined.
- Burn-after-reading: the wish and the reading are never persisted. `wc_pending` is only written for the Stripe round trip, carries a timestamp, is deleted the moment the page reads it on `?paid=` return, ignored after 1 hour and removed on any normal load; unlocked categories (`wc_unlocked`) now live in memory only and apply to the current reading (legacy localStorage copies from v2.1.0 are removed on load). Wish input and result are cleared on "new wish" and when leaving the page. Tianchang wishes, lamps, ritual drafts, contributions and nickname/avatar moved from localStorage to sessionStorage (legacy copies removed); only time zone and the "entered" flag stay.
- "Download result" button on the result (free reading and unlocked detailed readings): generates `WishCode_Reading_YYYYMMDD_HHMM.txt` in the browser (no upload). Burn-after-reading notice shown under the result (中文, English, Deutsch, Français, Italiano; others English).
- Footer link "Privacy" (14 languages, keeps `?lang=`) on the home page and in Tianchang, plus link to the open-source repository. New shared `footer.js`.
- README: new Privacy section; version v2.2.0.

## v2.1.0 — 2026-12-09
- Stripe payments: the unlock button now opens the Stripe Payment Link of the selected category (love, career, study, promotion, friendship, family; CHF with a EUR 9.90 option). The reading (wish, numbers, language, category, currency) is saved in localStorage first.
- Return from Stripe (`/?paid=<category>`): the reading is restored, the category is unlocked (kept in localStorage) and the detailed reading opens. `?paid=annual` / `?paid=lifetime` unlock all six categories (no membership UI yet). The return is not verified server-side (static site).
- New Stage 2 detailed reading: line-by-line hexagram analysis, timing window with dates, action plan; written in 中文, English and Deutsch (other languages show English). Entertainment-only note included.
- Demo wording and the "(demo)" suffix removed from the unlock button in all 14 languages; replaced by a note that payment is handled by Stripe. The Stripe link cannot be told to use EUR (only `locale` is passed), so the currency is chosen at checkout.
- Open source: MIT LICENSE added, README rewritten (run/deploy notes, payments caveat, credits).
- Builds on Wishcode 2.0 (2026-11-29); Tianchang Temple section unchanged.

## v0.9.2 — 2026-11-11
- Official Wish Code logo in the hero: circular asset feathered into the cosmic background, subtle glow pulse (respects prefers-reduced-motion; the text ring does not rotate)
- Favicon (32×32), apple-touch icon (180×180, taiji and trigram centre) and Open Graph image (1200×630)
- Visible last-updated timestamp on the page (Europe/Zurich, to the minute)


## v0.9.1 — 2026-10-25
- Read-aloud fixed for iPhone/iOS Safari: all sentence chunks are queued synchronously inside the tap (setTimeout-chained speak() was dropped by iOS after the first sentence); no cancel() right before speak (iOS WebKit bug); speech engine unlocked with a silent utterance on the first tap; voices reloaded at speak time, fallback to any voice of the language, else system default.
- Read-aloud button is now a Play/Stop toggle (🔊 / ⏹), localized in 9 languages.
- Clear message when no sound starts within 4 s (silent switch, in-app browser) or the browser has no speech support (replaces alert), 9 languages.
- Wish opening greeting removed (per Jessica); mic button starts recognition directly in the tap (no greeting wait, no async getUserMedia preflight on iOS which lost the gesture).
- Voice input dimmed and replaced by a "please type / open in browser" hint when SpeechRecognition is missing or in in-app browsers (WeChat, Instagram, Facebook, Line, Grok, Android WebView).
- Background music keeps ducking while speaking.

## 2026-10-25
- Custom domain wishcode.ch (CNAME file, GitHub Pages)

## v0.9 — 2026-10-24
- Background music (Jessica's recording): assets/wish_bgm_20261024.mp3 (+ .m4a fallback), 30 s, fade-in 0.3 s / fade-out 1.5 s, 128 kbps.
- Plays once from the start on every new page load; autoplay attempted, otherwise starts on first tap/click/key. No loop.
- Floating ♪ mute/unmute toggle (bottom-right), localized aria label in 9 languages, preference remembered.
- Music ducks to low volume while TTS speaks (Wish greeting, readings) and restores afterwards.

## v0.8 — 2026-10-24
- New voice fairy **Wish Angel**: greets once per session on the first tap/click (or mic tap) with the signature line "I am Wish Angel. Make a wish come true!" in English, followed by a localized line in the selected language (9 languages); cute voice (female, pitch 1.6, rate 1.08, short playful pauses)
- Wish Angel is now the default narrator (top of the voice picker, e.g. 心愿天使 Wish); the other 13 voices remain
- Sparkling fairy indicator flutters beside the breathing voice star while Wish speaks

## v0.7 — 2026-10-24
- Rebrand: Miracle Code / 奇迹代码 → **Wish Code / 心愿密码** (title, header with localized subtitle, meta & Open Graph tags, disclaimer, read-aloud brand line) in all 9 languages; slogan stays "Make a wish come true"
- New share button (Web Share API, clipboard fallback) with localized share text
- Voice group renamed to 神明与传奇之声 / Divine & legendary voices (9 languages)
- Repo renamed to j19-plusone/wish-code-20261024

## v0.6 — 2026-10-24
- Three new read-aloud personas in 9 languages: Fuxi (伏羲, primordial creator of the bagua; very low, slow, long pauses), Li Chunfeng (李淳风, Tang astronomer-diviner; scholarly, measured), Empress Wu Zetian (武则天; imperial, commanding yet elegant)

## v0.5 — 2026-10-24
- Voice input rebuilt: secure-context check, explicit microphone permission flow, live listening state with interim transcript, 15 s auto-stop, clear error/unsupported messages in 9 languages
- Read-aloud: female/male voice picker choosing the most natural installed voice per language; 8 deity personas (Zeus, Venus, Prometheus, Shakyamuni, Guanyin, Taishang Laojun, Queen Mother of the West, Green Tara) with pitch/rate/pauses and opening lines; sentence chunking
- Pluggable TTS layer (browser provider + remote provider stub for ElevenLabs/OpenAI backend)
- Stage 2 price CHF 9.90 / EUR 9.90 per reading, currency selector (auto by locale), demo only
- Shooting stars: variable speeds, far-to-near perspective (grow larger/brighter, accelerate)

## v0.4 — 2026-10-24
- Home page: single free wish input + breathing-star voice button; no limits, no premium hints
- Stage 2 (paid) category buttons appear only after the reading
- Single Start/Stop toggle; real-time sky (IAU 88 constellations, geolocation, fallback Zurich), meteor trails
- 9 languages with native interpretations; voice follows language
