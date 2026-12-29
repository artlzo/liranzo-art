# Case studies

One HTML file per company. `case.css` and `case.js` are shared, so a page is only text and file names.

## Add a feature

Put the screenshots in `work/media/`, then copy this block into the page:

```html
<section class="feature">
  <h2>Ticketing</h2>
  <p>One or two short sentences.</p>
  <device-view desktop="/work/media/signal-ticketing-desktop.png" mobile="/work/media/signal-ticketing-mobile.png">Short caption</device-view>
</section>
```

- Views: `desktop`, `mobile`, `ios`, `android`. Use one or several. With two or more, a switch appears.
- `desktop=""` shows a placeholder. Leaving `desktop` out removes that view.
- Images (`.png`, `.jpg`, `.webp`) and silent screen recordings (`.mp4`, `.webm`) both work. Recordings get pause and half speed buttons.
- Long screenshots scroll inside the device.
- Export at 2x: about 1400px wide for desktop and 800px for phones.
- The side list is built from the headings.

## Add a company

Copy `signal-advisors.html`, change the text, and link it from `cv.html` and `resume.md`.
