// Opens case studies in place. The cover you tap is the same drawing as the cover
// on the case study, so GSAP moves and grows one into the other, and back again.
const { gsap, CustomEase } = window;
gsap.registerPlugin(CustomEase);
CustomEase.create('travel', '0.5, 0, 0.1, 1');

const index = document.querySelector('.index');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const home = { title: document.title, path: '/work/' };
// Keyboard users get focus back on the tile they opened; nobody else needs the outline.
let keys = false;
addEventListener('keydown', () => { keys = true; });
addEventListener('pointerdown', () => { keys = false; });
let view = null, tile = null, resting = 0, move = null;

// Case studies are fetched early, so nothing waits on the network after a tap.
const pages = new Map();
const load = (path) => {
  if (!pages.has(path)) {
    const page = fetch(path).then((r) => { if (!r.ok) throw r.status; return r.text(); });
    page.catch(() => pages.delete(path));
    pages.set(path, page);
  }
  return pages.get(path);
};
const kit = import('./case.js');
const tiles = [...index.querySelectorAll('.tiles a')];
addEventListener('load', () => setTimeout(() => tiles.forEach((a) => load(a.pathname)), 300));

const clean = (path) => path.replace(/\.html$/, '');
const tileFor = (path) => tiles.find((a) => a.pathname === clean(path));

// Lay the page cover over the tile: same place, same size, same crop.
function over(cover, spot) {
  const from = spot.getBoundingClientRect(), to = cover.getBoundingClientRect();
  const size = (r) => Math.min(r.width / 40, r.height / 30);
  const x = Math.max(0, (to.width - from.width) / 2), y = Math.max(0, (to.height - from.height) / 2);
  return {
    box: {
      x: from.left + from.width / 2 - (to.left + to.width / 2),
      y: from.top + from.height / 2 - (to.top + to.height / 2),
      clipPath: `inset(${y}px ${x}px round 16px)`,
    },
    art: { scale: size(from) / size(to) },
  };
}
const FLAT = { x: 0, y: 0, clipPath: 'inset(0px 0px round 16px)' };
const pin = (page, y) => { page.classList.add('pinned'); page.style.top = `${-y}px`; };
const unpin = (page) => { page.classList.remove('pinned'); page.style.top = ''; };
const texts = (page) => page.querySelectorAll('nav, article > :not(work-cover)');

// Bring in the devices once the cover has landed, so they never slow it down.
async function furnish(page, features, styles) {
  await Promise.all(styles.map((href) => new Promise((done) => {
    if (document.querySelector(`link[href="${href}"]`)) return done();
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href, onload: done, onerror: done });
    link.dataset.scene = href.match(/(\w+)\.css$/)[1];
    document.head.append(link);
  })));
  if (view !== page) return;
  page.querySelector('article').append(...features);
  gsap.from(features, { autoAlpha: 0, y: calm ? 0 : 16, duration: 0.45, ease: 'power2.out', clearProps: 'all' });
}

async function open(link, push) {
  move?.progress(1);
  let html;
  try { html = await load(link.pathname); } catch { location.href = link.href; return; }
  const { contents } = await kit;
  if (view) return;
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const page = document.adoptNode(doc.querySelector('main'));
  const styles = [...doc.querySelectorAll('link[data-scene]')].map((l) => l.getAttribute('href'));
  const back = page.querySelector('nav a');
  Object.assign(back, { href: home.path, textContent: 'Back to Work' });
  page.classList.add('view');
  contents(page);
  const features = [...page.querySelectorAll('.feature')];
  features.forEach((f) => f.remove());

  view = page;
  tile = link;
  resting = scrollY;
  const spot = link.querySelector('work-cover'), cover = page.querySelector('work-cover');
  const rect = spot.getBoundingClientRect();
  pin(index, resting);
  document.body.append(page);
  if (push) history.pushState({ work: true }, '', link.pathname);
  document.title = doc.title;
  scrollTo(0, 0);
  // Pick up the cover's loop exactly where the tile was.
  cover.held = spot.held = true;
  cover.tl.time(spot.tl.time());

  const done = () => {
    move = null;
    index.style.display = 'none';
    unpin(index);
    gsap.set([spot, index, ...texts(page), cover, cover.art], { clearProps: 'opacity,visibility,transform,clipPath' });
    cover.held = false;
    furnish(page, features, styles);
    const h1 = page.querySelector('h1');
    h1.tabIndex = -1;
    h1.focus({ preventScroll: true });
  };
  if (calm) return done();
  const start = over(cover, { getBoundingClientRect: () => rect });
  gsap.set(spot, { autoAlpha: 0 });
  move = gsap.timeline({ onComplete: done })
    .to(index, { autoAlpha: 0, duration: 0.22, ease: 'none' }, 0)
    .fromTo(cover, start.box, { ...FLAT, duration: 0.62, ease: 'travel' }, 0)
    .fromTo(cover.art, start.art, { scale: 1, duration: 0.62, ease: 'travel' }, 0)
    .fromTo(texts(page), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.05 }, 0.3);
}

function close(instant) {
  move?.progress(1);
  if (!view) return;
  const page = view, link = tile, y = scrollY;
  const spot = link.querySelector('work-cover'), cover = page.querySelector('work-cover');
  view = null;
  document.title = home.title;
  const seen = cover.getBoundingClientRect().bottom > 40;
  pin(page, y);
  index.style.display = '';
  scrollTo(0, resting);
  const done = () => {
    move = null;
    page.remove();
    gsap.set([spot, index], { clearProps: 'opacity,visibility' });
    spot.held = false;
    if (keys) link.focus({ preventScroll: true });
  };
  if (instant || calm) return done();
  move = gsap.timeline({ onComplete: done });
  if (!seen) {
    // The cover is far up the page, so there is nothing to shrink. Just fade.
    move.to(page, { autoAlpha: 0, duration: 0.18, ease: 'none' }, 0).fromTo(index, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'none' }, 0.12);
    return;
  }
  cover.held = true;
  spot.tl.time(cover.tl.time());
  const end = over(cover, spot);
  gsap.set(spot, { autoAlpha: 0 });
  move.to(texts(page), { autoAlpha: 0, duration: 0.16, ease: 'none' }, 0)
    .fromTo(cover, FLAT, { ...end.box, duration: 0.56, ease: 'travel' }, 0)
    .fromTo(cover.art, { scale: 1 }, { ...end.art, duration: 0.56, ease: 'travel' }, 0)
    .fromTo(index, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.34, ease: 'none' }, 0.2);
}

addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (tiles.includes(link)) { e.preventDefault(); open(link, true); return; }
  if (!view?.contains(link)) return;
  if (link.pathname === home.path) { e.preventDefault(); history.back(); return; }
  if (link.hash && link.pathname === location.pathname) {
    e.preventDefault();
    view.querySelector(link.hash)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  }
});

// Back and forward. When the browser already animated the swipe, just switch.
history.scrollRestoration = 'manual';
addEventListener('popstate', (e) => {
  const link = tileFor(location.pathname);
  if (link && !view) open(link, false);
  else if (!link) close(e.hasUAVisualTransition);
});
