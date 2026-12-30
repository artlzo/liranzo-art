# Case studies

One HTML file per company. `/site.css` holds the base for the whole site: column, type, links and the `.sitebar` top row that every page starts with. `case.css` and `case.js` add the case study parts. Every page is one centered column (40rem of content plus 2rem side padding), set in Inter at one size. Weight and gray carry the hierarchy, so don't add new sizes.

## Add a feature

```html
<section class="feature">
  <h2>Investment account</h2>
  <p>One or two short sentences.</p>
  <device-view desktop="signal/account" mobile="/work/media/account.png">Optional caption</device-view>
</section>
```

- `desktop` shows a laptop and `mobile` shows a phone. Use one or both. With both, a switch appears.
- A value is one of two things:
  - A **file**: `.png`, `.jpg`, `.webp`, `.mp4` or `.webm`. Best sizes are 2048 x 1280 for desktop and 1179 x 2556 for mobile. Taller screenshots scroll.
  - A **scene**: `signal/account` means the `account` export in `scenes/signal.js`, styled by `scenes/signal.css`.
- Everything that moves gets pause and half speed icons, stops when it is off screen, and does not autoplay for people who prefer reduced motion.

## Show before and after

```html
<before-after before="acclivity/reportBefore" after="acclivity/risk">Optional caption</before-after>
```

One plain window with a divider to drag, and "Before" and "After" buttons that slide it all the way. Put it in a `.feature`. Values work like `device-view` (a desktop scene, shown still, or an image). On phones the window is 720 x 760 instead of 1024 x 640, and has the class `narrow`, so a scene can drop side menus there. It sweeps once when first seen, unless the person prefers reduced motion.

Older screens are redrawn, never screenshots, because the originals show real names and contact details.

## Make a scene

A scene is real HTML drawn at device size (1024 x 640 or 393 x 852) plus a script that acts it out:

```js
export const account = {
  mobile: {
    html: `<div class="sg">…</div>`,
    run: async (t) => {
      await t.stagger('.row');
      await t.tap('.save');
      await t.scroll('.page', 300);
    },
  },
};
```

Helpers: `tap`, `move`, `type`, `scroll`, `stagger`, `tween`, `wait`. They live in `Player` in `case.js`. Shared icons, status bar and keyboard are in `scenes/kit.js`.

## Add a company

Copy `signal-advisors.html`, change the text, and link it from `cv.html` and `resume.md`.

## Covers and the Work page

`/work/` shows one cover per project. The same cover sits at the top of the case study, as `<work-cover name="ritmo">`. Covers are drawn in `covers.js` and `covers.css` from pieces of the real UI, on a 40 x 30 em board that scales to any size. Each has a short GSAP loop, with a pause button. Pausing is remembered per project for the visit, and starts paused for people who prefer reduced motion.

`work.js` opens a case study in place. It loads the page early, lays its cover over the tile, and GSAP moves it to its spot, then brings in the text and the devices. Going back does the reverse. Every case study still works at its own address.

To add one: draw the cover in `covers.js`, put `<work-cover>` first in the page's `<article>`, and add a tile to `index.html`. The home page shows three of the same tiles.

## Summary card

Role, timeline and collaborators sit under the intro: `<dl class="facts">` with one `<div><dt>…</dt><dd>…</dd></div>` per fact. When a page covers several clients, use `<div class="facts table">` around a table instead, and give each cell a `data-l` label, which phones show (see `dept.html`).

## Component tiles

`<ui-pieces name="signal" n="2"></ui-pieces>` shows one component from a project (`n` counts from 0), looping in its own tile, some on color and some on gray. Tile 0 opens the page under "Building blocks". The others sit under the device they belong to. They live in `pieces.js` and `pieces.css`. The first tile of a set is a `strip(…)` of parts that drifts by; the rest are one component each: `{ look, html, loop({ all, one, at, tl, anim }) }`. `look` is the project's font class plus a background, `at(seconds, fn)` changes a class, and CSS transitions do the rest. End a loop in the state it started in (`walk` steps there and back). Animate only `transform` and `opacity`, never sizes, shadows or whole backgrounds, and copy parts from the real designs. Selectors start with `.piece` or the `.p-` class, so they never touch the devices or covers. Only tiles on screen run, each tile's button pauses the whole set, and it starts paused for people who prefer reduced motion.

Device stages use `content-visibility: auto`, so the browser skips them off screen. Without it, the big scenes slow every other animation on the page.

The Indigo map is a real Sentinel-2 image (tile 21KYB, 19 May 2019, from the open `sentinel-cogs` bucket on AWS). CHI, NDVI and NDWI come from its B05, B08, B04 and B11 bands, stretched across the five fields and colored with the scales from the original design. Keep the credit line under the map: "contains modified Copernicus Sentinel data, 2019".

GSAP 3.15 is in `vendor/`, under its standard no charge license (gsap.com/standard-license).

The font is Inter, under the SIL Open Font License (see `fonts/`), also inside the devices and tiles. Only logos, older "before" screens and photos keep their own type.

List the page's scene files in its `<head>`, like the other pages do, so the device is complete before the page appears.
