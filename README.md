# Andika Portfolio — Taqy-inspired refinement

## What's updated
- Desktop navigation panel now opens from the right with a large editorial-style menu, rounded left corners, and subtle right-shift hover feedback.
- Mobile navigation opens as a bottom sheet; the open-menu trigger sits at the bottom-right.
- Spiral cards are smaller and orbit around a wider oval on mobile to avoid the previous tight pile-up. Desktop cards are also more compact.
- Ambient background follows the device's local time: warm daylight (06:00–15:59), sunset (16:00–18:59), white/neutral night lighting (19:00–03:59), and a softer dawn transition (04:00–05:59). It checks again every minute.
- Click sounds and spiral wheel/touch scroll sounds are generated with the Web Audio API. Browser audio is enabled after the user switches Sound on (browser gesture requirement).
- Loading percentage waits for app mount, font readiness, and initial paint before completing.

## Run locally
```bash
npm install
npm run dev
```

## Notes
- The ambient schedule uses the browser/device local time zone.
- Sound is synthesized in-browser; no external audio files are required. The first sound toggle also unlocks/resumes the browser audio context.
- A production build could not be verified in this environment because dependency installation did not complete. Run `npm install` and `npm run build` locally to validate with your environment.

## V8.9 changes
- The Spiral / List / Sound control is centered on desktop and sits beside the Andika identity on mobile.
- The mobile spiral uses a tighter centered orbit and smaller cards so the full composition stays inside the phone viewport.
- The About page is now a scroll-driven editorial text reveal: letters turn white in reading order as the user scrolls down and return to the muted color when scrolling upward.
- The Contact page follows an editorial layout with a large email address, copy-email action, and Location / Availability / Connect information columns.

## Replace these placeholders before publishing
- `hello@example.com` is a placeholder email address. Replace it in `src/App.jsx` with the real contact email.
- The GitHub, LinkedIn, and Instagram URLs are generic placeholders. Replace them with the actual profile URLs.
- The availability copy is editable and should reflect the owner's actual availability.

## V9 changes
- Mode "spiral" renamed to "deck". Project names use DM Sans (same as the open-menu tab).
- Deck cards are animated with GSAP: riffle shuffle on entry, flick-to-the-back on every scroll/swipe/arrow key.
- Case-study project switch is faster (.34s, no blur).

## V10 changes
- Cards redesigned after the black-foil reference deck: glossy black plastic body, blue foil for red suits and silver foil for black suits, foil corner indices, and a large ornate centre pip with the project icon in its medallion.
- Deck fan is wider so every card behind shows its corner index.
- Shine: static specular highlight, a periodic light glint sweeping across each card, slowly drifting foil, and a cursor-following sheen with neon-blue rim on the front card's hover.
- Deck hover tag, list-row chips, list hover and the cursor-following list card all use the same black foil style.
- Suit symbols are SVG (no emoji fallback). Foil gradients are defined once in `FoilDefs` in `App.jsx`; the styling lives in the V10 block at the end of `styles.css`.

## V10.1 — project images
Each project in `src/App.jsx` has an `image` field. Put screenshots in `public/projects/` and set e.g. `image: "/projects/nova.jpg"`. The image fills the centre window of the card (deck, list hover, detail hero card). While empty, the foil suit placeholder is shown. A portrait ratio of about 3:4 fits best.

## V11 — refined cards + matching theme
- Cards simplified: DM Sans only (serif removed), soft silver / ice-blue foil, thin lines, one quiet glint. The dotted engraving, medallion and glow effects are gone.
- Site theme follows the cards: neutral black with silver foil instead of gold; detail-page panels are dark glossy cards instead of ivory.

## V11.1
- Deck fan is tighter: only a thin sliver of the next three cards peeks out; cards deeper in the deck stay hidden.
- Five more dummy projects (05–09), dealt as 10♠ 9♥ 8♦ 7♣ 6♠. The list view now scrolls to fit nine rows.

## V11.2
- All nine cards now stay visible in the deck fan (thin slivers all the way back) instead of hiding everything beyond the fourth.
- Open-menu links: hovering a link changes its colour and nudges it to the right; the page you are on stays in place in blue. (The entry animation used to hold `transform` and block the shift.)
- Touch / mobile: swipe deals the deck, pressing the front card tilts it and lights the sheen, pressing a list row shows the card preview above your finger, menu links react on press, and fake mouse events after a tap no longer leave hover states stuck.
- With "reduce motion" turned on the deck still deals, just with a short calm slide instead of the flick and shuffle.

## V12 — ivory cards + hover fixes
- Cards are now white/ivory paper with a thin gold frame, a navy card-back window (gold lattice + medallion with the project icon) and a caption row (type label, title, round arrow). Suit colours: ink for ♠♣, crimson for ♥♦. Real project images (`image` field) still replace the navy window.
- Cards behind the front one are shaded, deeper = darker. Chips, the deck hover tag, the list cursor-card and the detail hero card all use the same ivory style.
- Hover on the front card: lift + 3D tilt, warm gold edge, cursor-following light, lattice parallax, medallion bloom, arrow button fills.
- Hover bugs fixed: (1) tilt no longer jitters (the card is measured once at rest instead of while tilted); (2) bigger invisible hit area, so the card doesn't flicker when the cursor is on its edge; (3) the hover tag no longer shows the previous project after you deal the deck.
- Corner-index font is `--card-index-font` (DM Sans by default); set it to a serif for the reference's look.

## V13 — luxury ivory cards, smaller on phones, card-room sound
- Cards: pearl paper with fine grain, gold-foil edge and frame (the foil shifts with the cursor), engraved double frame around a midnight window, "N° 01" label, dotted ring around the medallion, serif (Playfair Display) card indices.
- Phones: the deck is ~20% smaller (`min(166px, 43vw, 32svh)`).
- Sound (`src/sound.js`, Web Audio, no files): card flick on every scroll/swipe/key deal, riffle shuffle timed to the intro animation, paper brush on card/row hover, card slap + faint bell when opening a project, swoosh on menu open/close, fan-of-cards on deck/list switch, tap on other buttons, chimes for copy email and Sound on/off. Sound is off until the visitor switches it on (browser rule).
- Real recordings: put `shuffle.mp3`, `flick.mp3`, `tap.mp3`, `hover.mp3`, `open.mp3`, `close.mp3`, `menu.mp3`, `menuClose.mp3`, `switch.mp3`, `copy.mp3`, `on.mp3`, `off.mp3` in `public/sounds/`; any file present replaces that synthesised sound.

## V14 — three.js deck, true white cards, card-like sound, enter gate
- **Run `npm install` again** (new dependency: `three`; the old package-lock was removed so npm regenerates it).
- **3D deck (three.js).** `src/Deck3D.jsx` draws the deck in WebGL: every card is a plane with two textures painted by `src/cardTexture.js` (colour + a foil mask). The mask makes the platinum edge, lattice and medallion rings metallic, so they reflect the room and a light that follows the cursor. Same choreography as before (riffle shuffle, flick to the back, hover lift/tilt), now on 3D objects.
  - three.js is loaded on demand. If WebGL or three fails, the DOM deck is used automatically. Add `?dom` to the URL to force the DOM deck.
  - Lighting knobs are in `LOOK` at the top of `Deck3D.jsx` (exposure, env, ambient, key, pointer light, tilt/lift). Foil colours are in `PALETTE` in `cardTexture.js` (a gold set is in the comment).
- **White cards.** Pure white paper with platinum foil (no ivory tint). The DOM fallback + chips use the same palette.
- **Sound rewritten** (`src/sound.js`): card-edge ticks, paper rasp and thumps instead of swooshes; riffle shuffle = ~27 ticks. Much louder (peaks near full scale, limiter on the master). Still synthesised; drop recordings into `public/sounds/` (names in the file header) to replace any sound.
- **Enter gate.** After loading you choose *Enter with sound* or *Enter without sound*. The click is the user gesture browsers need, so with sound the first shuffle is already audible.

## V16 — back to the plain DOM deck (three.js removed), card-back shuffle, "chosen card" open
- **three.js is gone.** `Deck3D.jsx`, `cardTexture.js` and the `three` dependency are removed; the deck is the DOM + GSAP deck again (white cards, platinum foil). Run `npm install` to refresh.
- **Intro:** the pile starts **face-down** showing your card back (`src/assets/card-back.webp`, cropped from your image), is riffle-shuffled face-down, then every card **flips over** (back of the fan first, front card last) with a "reveal" sound. Replace the webp with a higher-resolution file of the same name for crisper edges on big screens.
- **Opening a project:** the clicked card is picked up, squares up, flies toward the camera and dissolves into the detail view while the rest of the deck fades; the deck resets behind the overlay. (Not used with reduced-motion.)

## V17 — performance
- **Blur removed from full-screen layers** (enter gate, menu backdrop, project-detail backdrop, sticky case header, mode switch, hover tag). They re-blurred the animating deck behind them every frame; they are now plain dark veils.
- **Hover/tilt and the list-mode preview card update once per animation frame** instead of on every mouse event.
- **Cheaper shadows:** only the front card has the big soft shadow; cards behind it use a small one.
- **Removed the never-ending light-sweep animation** that ran on every card (invisible on white cards anyway).
- **CSS cleanup:** 121 rules / unused keyframes for elements that no longer exist were dropped (130 KB -> ~121 KB source, ~97 KB minified); screenshots of every page were compared before/after and are pixel-identical.
- **Fonts:** Space Grotesk was only used by the contact e-mail and is gone; Playfair Display is loaded at one weight; the duplicate render-blocking `@import` was removed (fonts load once from `index.html`).
- To feel the production speed locally: `npm run build && npm run preview`.

## V18 — printed-deck card layout
- Layout inspired by a classic ace card: **big serif rank** (Playfair Display) with a **small suit** underneath in the top-left and (rotated) bottom-right corners; the title and project type centred under the picture; the ↗ arrow in the top-right corner; "N° 01" at the top centre.
- **The image window is square.** Set `image: "/your-picture.jpg"` on a project (use a 1:1 picture, e.g. 1200×1200); it is cropped to a square with `object-fit: cover`. Until then a graphite placeholder (lattice + platinum medallion with the project icon) is shown.
- **Paper is neutral bright white** (no warm tint): the old gradient ended in a greyish tone, the paper grain was tan and cards behind the front one were shaded brown. All three are now neutral.
- Hover (front card): lift + tilt, platinum edge shift, light following the cursor, image zooms slightly (placeholder: lattice parallax + medallion bloom), arrow button fills black.
- Old card-frame CSS was removed (pruned) along with the markup it styled; titles are lowercase as before.

## V19 — rank font
- Card rank letters/numbers (A, K, Q, J, 10...) now use **Bodoni Moda** (high-contrast Didone, bold, large optical size) to match the printed-ace reference. Loaded from Google Fonts in `index.html`; fallbacks: Bodoni 72, Didot, Times. The gate "A" mark and the small chips use the same font through `--card-index-font`.

## V20 — calmer card layout
- Wider square picture (84% of the card width) with no mat rings, caption (title + type) **bottom-left**, rank + small suit in the corners, small outline arrow top-right. The centred "N°" label was removed.
- Rank font: Bodoni Moda at normal weight (600) and automatic optical size (the previous forced largest size could make the hairlines disappear on small screens).

## V21 — smaller picture
- The square image window is now 60% of the card width, centred (`.cf-art` in `styles.css`, last block). Change `width`/`left`/`top` there (and `.cf-caption` `left`/`top`) if you want it bigger or smaller.

## V22 — detail page + list "chosen card" + closing animation
- **Detail page:** the duplicate stack chips under the description were removed; the stack is shown once, in the facts row.
- **List mode:** clicking a row now picks up the preview card, brings it toward the camera and dissolves into the detail view (the rows fade out while it flies). Also works with Enter/Space and on touch.
- **Closing (deck and list, close button / backdrop / Esc):** the opening is played backwards. The detail view fades, the card comes back from the camera and lands on the deck (the project you were viewing becomes the front card, even if you switched projects inside the detail view), or flies back next to its row in list mode while the rows fade in again.
- Timings are the `duration`/position values in `openProject`, `openFromList`, `closeToDeck`, `closeToList` in `App.jsx`.

## V23 — bigger text + profile easter egg
- **Scroll hint** 9px -> 13px, brighter, and on phones it reads "SWIPE TO SHUFFLE" and sits above the bottom menu bar (it used to be hidden behind it).
- **Card captions:** project name ~17px -> ~22px on desktop (min 12px on phones); the type label under it 6.8px -> ~9px (min 8.5px) and may wrap to two lines instead of being cut off. List-mode type/tag labels 9px -> 12px.
- **"open menu"** 11px -> 14px on desktop; on phones the bottom bar text is 11-13px.
- **Stack chips** in the project detail 9px -> 13px (12px on phones).
- **Profile (top-left):** clicking no longer goes to the main page. Hovering shows a "click me" bubble (mouse devices); clicking shows "yeaayyy" for 1 second while the photo does a happy hop + spin with a ring pulse and sparks, plus a little chime when sound is on. Use the menu (works / about / contact) to navigate.
- **Avatar image:** `src/assets/andika-profile.webp` (512px, ~28 KB) is used instead of the 1.6 MB PNG. The original PNG is still in the folder but unused; you can delete it.

## V24 — bigger small text + contact e-mail on phones
- Every label that was below ~12px is now 12px or more on desktop (11.5px+ on phones): eyebrows ("LET'S TALK", "A LITTLE ABOUT ME"), project-detail labels (PROJECT PREVIEW, ROLE/STACK/TIMELINE, OVERVIEW, disclaimer, PREVIOUS WORK, "selected work"), contact labels/buttons, gate label, list tags, the phone top-bar buttons, and card type labels (now 10px minimum). The decorative mock-up UI inside the project preview was left as is.
- **Contact e-mail on phones** is no longer cut mid-word: it is big and sits on two clean lines (`andikakamaluddin1` / `@gmail.com`), sized from the screen width (checked at 320 / 360 / 390 / 430 px). Desktop is unchanged.

## V25 — name vs. type on small cards
- On phones (and other small cards such as the list preview and the detail hero card) the project name had a 12px floor while the uppercase, letter-spaced type label was 10px, so the label looked bigger ("DESIGN TOOLING" vs "palette lab"). The name now has a 15px floor (full-width row, never cut), the type label 9.5px and capped to 59% of the card width so it stays clear of the corner index. Desktop is visually unchanged (name ~22px, label ~9.5px).

## V26 — About first in the menu + a full About page
- Menu order is now **about, works, contact** (the site still opens on Works, with the shuffle intro; to open on About instead, change `useState("works")` for `page` in `App.jsx`).
- **About** keeps the scrolling intro paragraph and now continues below it with: At a glance (photo, role, status, facts, CV + "Say hello" buttons), My story, What I do, Skills & tools, Experience (timeline), Education & certificates, How I work, Beyond code, and a closing call to action. Sections fade in as you scroll; on phones they stack in one column.
- **All content is in `src/aboutData.js`.** Replace every `[bracketed]` placeholder with your own information (they are visible on purpose so nothing fake gets published), and delete a section by emptying its list. To show a **Download CV** button put the PDF in `/public` and set `cvUrl` (e.g. `"/andika-cv.pdf"`).
- Layout/design: `src/AboutDetails.jsx` and the "V26" block at the end of `styles.css`.

## V27 — the site opens on About
- After the loading screen and the "Enter with / without sound" gate, the site now opens on **About** (first item in the menu). The card shuffle (face-down pile, riffle, flip) plays **every time Works is opened**, not at the start. To change the starting page, edit `useState("about")` for `page` in `App.jsx`.
