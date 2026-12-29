# Case studies

One HTML file per company. `case.css` and `case.js` are shared.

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
- The side list is built from the headings.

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

Fonts are Figtree, Nunito Sans, Lato, Hanken Grotesk, Roboto Condensed and IBM Plex Sans, under the SIL Open Font License (see `fonts/`).

## Thumbnails on the CV

Each case study link in `cv.html` has a picture, `media/thumb-<name>.webp` (960 x 640), a close-up of one clear detail of the screen. `-phone.webp` is for small screens, when the page opens on the phone view there.

`data-crop="x y width"` on the link says which part of the screen the picture shows, as fractions of the screen's width (`data-crop-phone` for the phone picture). The page uses it to open zoomed in on that same detail and pull back to the whole device, so keep the crop and the picture in step. When you replace a picture, raise its `?v=` number so phones do not show a saved copy. The picture grows into the first device view of the page, or the one inside the linked section when the link has a `#section`. That first scene opens already filled in, and starts moving once it has landed.

List the page's scene files in its `<head>`, like the other pages do, so the device is complete before the page appears. Browsers without cross-page view transitions just open the page.
