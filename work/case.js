// <device-view desktop="signal/account" mobile="shot.png">Caption</device-view>
// A value is either a scene ("file/name" in /work/scenes) or an image or video file.
// See README.md.
import './pieces.js';

const VIEWS = {
  desktop: { label: 'Desktop', device: 'laptop', size: [1024, 640] },
  mobile: { label: 'Mobile', device: 'phone', size: [393, 852] },
};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = matchMedia('(max-width: 40rem)');
const GLIDE = 'cubic-bezier(0.45, 0, 0.15, 1)';
const EASE = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
const FRAMES = {
  phone: '<div class="phone"><i class="btn action"></i><i class="btn up"></i><i class="btn down"></i><i class="btn power"></i><div class="shell"><div class="bezel"><div class="screen"></div><i class="island"></i></div></div></div>',
  laptop: '<div class="laptop"><div class="lid"><div class="screen"></div></div><div class="base"></div></div>',
};
const POINTER = {
  phone: '<i class="pointer touch"></i>',
  laptop: '<i class="pointer cursor"><svg viewBox="0 0 20 24"><path d="M2 1.5v17.2l4.5-4 2.8 6.5 3.3-1.4-2.8-6.4h6z" fill="#111" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg></i>',
};
const ICON = {
  pause: '<svg viewBox="0 0 16 16"><path d="M5 3.5v9M11 3.5v9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  play: '<svg viewBox="0 0 16 16"><path d="M5 3.2v9.6L12.5 8z" fill="currentColor"/></svg>',
  slow: '<svg viewBox="0 0 24 24" class="line"><path d="m12 10 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a8 8 0 1 0-16 0v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3l2-4h4zM4.8 14h14.4M18 12h2a2 2 0 0 0 0-4h-1.500"/></svg>',
  desktop: '<svg viewBox="0 0 24 24" class="line"><rect x="4.500" y="5" width="15" height="10.500" rx="1.800"/><path d="M2.500 19h19"/></svg>',
  mobile: '<svg viewBox="0 0 24 24" class="line"><rect x="7" y="2.800" width="10" height="18.400" rx="2.600"/><path d="M11 18.200h2"/></svg>',
};

const node = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};

// Runs one scene in a loop. All timing goes through one clock, so pause and
// half speed apply to scripted steps and CSS transitions alike.
class Player {
  // `filled` opens the first take with everything in place, so the page never opens on an empty screen.
  constructor(screen, device, scene, filled) {
    Object.assign(this, { screen, device, scene, filled, rate: 1, playing: false, jobs: new Set(), run: 0 });
    this.screen.innerHTML = POINTER[this.device];
    this.pointer = this.screen.firstElementChild;
    this.reset();
    // Set up the opening pose now, so nothing jumps when the scene scrolls into view.
    if (!calm) this.loop();
  }
  // Each take fades in over the last one. The new take goes first in the DOM,
  // so scenes always find their own elements.
  reset() {
    this.jobs.clear();
    this.hide();
    const old = this.screen.querySelector('.ui');
    const ui = node(`<div class="ui">${this.scene.html}</div>`);
    this.screen.prepend(ui);
    if (old) {
      ui.style.zIndex = 1;
      this.animate(ui, { opacity: [0, 1] }, 500, 'ease').then(() => { old.remove(); ui.style.zIndex = ''; });
    }
    this.at = this.device === 'phone' ? [300, 700] : [620, 420];
    this.place();
  }
  start() {
    if (this.playing) return;
    this.playing = true;
    this.animations().forEach((a) => a.playState === 'paused' && a.play());
    this.last = performance.now();
    this.raf = requestAnimationFrame((n) => this.tick(n));
    if (!this.run) this.loop();
  }
  stop() {
    this.playing = false;
    cancelAnimationFrame(this.raf);
    this.animations().forEach((a) => a.playState === 'running' && a.pause());
  }
  async loop() {
    const id = ++this.run;
    while (id === this.run) {
      await this.scene.run(this);
      await this.wait(1600);
      this.reset();
    }
  }
  animations() { return this.screen.getAnimations({ subtree: true }); }
  tick(now) {
    if (!this.playing) return;
    const dt = Math.min(now - this.last, 60) * this.rate;
    this.last = now;
    for (const job of [...this.jobs]) job(dt);
    if (this.rate !== 1 || this.slowed) {
      this.slowed = this.rate !== 1;
      for (const a of this.animations()) if (a.playbackRate !== this.rate) a.playbackRate = this.rate;
    }
    this.raf = requestAnimationFrame((n) => this.tick(n));
  }

  // Helpers for scenes.
  // Only the newest take, because the last one is still fading out.
  $(s) { return this.screen.querySelector('.ui').querySelector(s); }
  $$(s) { return [...this.screen.querySelector('.ui').querySelectorAll(s)]; }
  tween(ms, fn, ease = EASE) {
    if (this.filled) { fn(1, 1); return Promise.resolve(); }
    fn(ease(0), 0);
    return new Promise((done) => {
      let t = 0;
      const job = (dt) => {
        t += dt;
        const x = Math.min(t / ms, 1);
        fn(ease(x), x);
        if (x === 1) { this.jobs.delete(job); done(); }
      };
      this.jobs.add(job);
    });
  }
  // Movement runs as a browser animation, off the main thread, so it stays
  // smooth on phones while numbers and charts update.
  async animate(el, frames, ms, easing = GLIDE) {
    const a = el.animate(frames, { duration: ms, easing, fill: 'both' });
    a.playbackRate = this.rate;
    if (!this.playing) a.pause();
    await a.finished;
    for (const [k, v] of Object.entries(frames)) el.style[k] = v.at(-1);
    a.cancel();
  }
  // Slide existing elements out of the way after a layout change.
  async shift(els, y, ms = 480) {
    await Promise.all(els.map((el) => this.animate(el, { transform: [`translateY(${y}px)`, 'none'] }, ms, 'cubic-bezier(0.2, 0.9, 0.3, 1)')));
  }
  wait(ms) { this.filled = false; return this.tween(ms, () => {}); }
  place() {
    const [x, y] = this.at;
    this.pointer.style.translate = `${x}px ${y}px`;
  }
  async move(target, { dx = 0.5, dy = 0.5, ms = 650 } = {}) {
    const el = typeof target === 'string' ? this.$(target) : target;
    const s = this.screen.getBoundingClientRect(), r = el.getBoundingClientRect();
    const k = s.width / this.screen.offsetWidth;
    const from = this.at;
    const to = [(r.left - s.left + r.width * dx) / k, (r.top - s.top + r.height * dy) / k];
    this.pointer.classList.add('seen');
    await this.glide(to, ms, from);
    return el;
  }
  glide(to, ms, from = this.at) {
    this.at = to;
    return this.animate(this.pointer, { translate: [from, to].map(([x, y]) => `${x}px ${y}px`) }, ms);
  }
  async tap(target, opts) {
    const el = await this.move(target, opts);
    this.pointer.classList.add('down');
    el.classList.add('press');
    await this.wait(170);
    this.pointer.classList.remove('down');
    el.classList.remove('press');
    await this.wait(60);
    return el;
  }
  hide() { this.pointer.classList.remove('seen'); }
  async type(el, text, ms = 62) {
    for (const ch of text) {
      const key = this.$(`[data-k="${ch === ' ' ? 'space' : ch.toLowerCase()}"]`);
      key?.classList.add('hit');
      el.textContent += ch;
      await this.wait(ms);
      key?.classList.remove('hit');
      await this.wait(ms * (0.3 + Math.random() * 0.6));
    }
  }
  scroll(el, y, ms = 900) {
    const box = typeof el === 'string' ? this.$(el) : el;
    const from = box._y ?? 0;
    box._y = y;
    return this.animate(box, { translate: [`0 ${-from}px`, `0 ${-y}px`] }, ms);
  }
  async stagger(sel, gap = 90) {
    const all = this.$$(sel);
    if (this.filled) { all.forEach((el) => el.classList.remove('pre')); return; }
    all.forEach((el) => el.classList.add('pre'));
    await this.wait(60);
    for (const el of all) { el.classList.remove('pre'); await this.wait(gap); }
  }
}

class DeviceView extends HTMLElement {
  async connectedCallback() {
    if (this.ready) return;
    this.ready = true;
    const caption = this.textContent.trim();
    const title = this.closest('.feature')?.querySelector('h2')?.textContent ?? caption;
    const names = Object.keys(VIEWS).filter((n) => this.getAttribute(n));
    if (!names.length) return;
    this.replaceChildren(node(`<div class="stage"><div class="tools"><button type="button" class="play"></button><button type="button" class="speed" aria-label="Half speed" title="Half speed">${ICON.slow}</button></div></div>`));
    this.stage = this.firstElementChild;
    this.views = names.map((n) => this.build(n, this.getAttribute(n), title));
    this.stage.prepend(...this.views.map((v) => v.frame));

    if (names.length > 1) {
      this.seg = node('<div class="seg" role="group" aria-label="Device"><i></i></div>');
      this.seg.append(...this.views.map((v) => v.button));
      this.stage.append(this.seg);
    }
    if (caption) this.append(Object.assign(node('<p class="caption"></p>'), { textContent: caption }));

    this.play = this.querySelector('.tools .play');
    this.speed = this.querySelector('.tools .speed');
    this.wanted = !calm;
    this.play.onclick = () => { this.wanted = !this.wanted; this.sync(); };
    this.speed.onclick = () => { this.rate = this.rate === 0.5 ? 1 : 0.5; this.sync(); };
    this.rate = 1;

    new ResizeObserver(() => this.fit()).observe(this.stage);
    this.show(this.views.find((v) => v.name === (small.matches ? 'mobile' : 'desktop')) ?? this.views[0]);
    new IntersectionObserver(([e]) => { this.seen = e.isIntersecting; this.sync(); }, { threshold: 0.35 }).observe(this.stage);
    await Promise.all(this.views.map((v) => v.load));
    this.sync();
  }

  build(name, src, title) {
    const { label, device, size } = VIEWS[name];
    const frame = node(`<div class="frame" data-view="${name}">${FRAMES[device]}</div>`);
    const screen = frame.querySelector('.screen');
    const view = { name, frame, device, size, screen, body: frame.firstElementChild };
    const alt = `${title}, ${label.toLowerCase()} view`;
    if (/\.(mp4|webm|mov)$/i.test(src)) {
      view.video = node('<video muted loop playsinline preload="metadata"></video>');
      Object.assign(view.video, { src, muted: true });
      view.video.setAttribute('aria-label', alt);
      screen.append(view.video);
    } else if (/\.\w+$/.test(src)) {
      const img = node('<img>');
      Object.assign(img, { src, alt });
      screen.append(img);
      screen.classList.add('still');
    } else {
      const [file, scene] = src.split('/');
      screen.setAttribute('role', 'img');
      screen.setAttribute('aria-label', alt);
      screen.inert = true;
      const css = document.querySelector(`link[data-scene="${file}"]`) ?? document.head.appendChild(node(`<link rel="stylesheet" data-scene="${file}" href="/work/scenes/${file}.css">`));
      css.loaded ??= css.sheet ? Promise.resolve() : new Promise((done) => { css.onload = css.onerror = done; });
      view.load = Promise.all([import(`./scenes/${file}.js`), css.loaded]).then(([m]) => {
        view.player = new Player(screen, device, m[scene][name], this === document.querySelector('device-view'));
        // Start only once the pictures are in, so the screen never plays blank.
        return Promise.all([...screen.querySelectorAll('img')].map((i) => i.decode().catch(() => {})));
      });
    }
    view.button = node(`<button type="button" aria-label="${label}" title="${label}">${ICON[name]}</button>`);
    view.button.onclick = () => this.show(view);
    return view;
  }

  fit() { this.views.forEach((v) => this.fitOne(v)); }
  // Scale the device so all of it fits the stage.
  fitOne(v) {
    const W = this.stage.clientWidth, w = v.body.offsetWidth;
    if (!W || !w) return;
    const k = v.device === 'phone' ? Math.min(small.matches ? 0.68 : 0.76, (W - 24) / w) : (W - (small.matches ? 16 : 64)) / w;
    v.body.style.transform = `translate(${(W - w * k) / 2}px, 0) scale(${k})`;
    v.frame.style.height = `${v.body.offsetHeight * k}px`;
    if (v === this.current) this.stage.style.height = `${v.body.offsetHeight * k + (small.matches ? 108 : 120)}px`;
  }

  show(view) {
    this.current = view;
    for (const v of this.views) {
      v.frame.classList.toggle('off', v !== view);
      v.button.setAttribute('aria-pressed', v === view);
    }
    this.seg?.style.setProperty('--i', this.views.indexOf(view));
    this.fit();
    this.sync();
  }

  sync() {
    if (!this.play) return;
    const moving = this.current.player || this.current.video;
    this.querySelector('.tools').hidden = !moving;
    this.play.innerHTML = this.wanted ? ICON.pause : ICON.play;
    this.play.title = this.wanted ? 'Pause' : 'Play';
    this.play.setAttribute('aria-label', this.play.title);
    this.speed.setAttribute('aria-pressed', this.rate !== 1);
    for (const v of this.views) {
      const on = v === this.current && this.seen && this.wanted;
      if (v.player) { v.player.rate = this.rate; on ? v.player.start() : v.player.stop(); }
      if (v.video) { v.video.playbackRate = this.rate; on ? v.video.play().catch(() => {}) : v.video.pause(); }
    }
  }
}
customElements.define('device-view', DeviceView);

// <before-after before="acclivity/reportBefore" after="acclivity/risk">Caption</before-after>
// Two desktop screens in one window, with a divider to drag. No device around it.
// Values work like device-view: a scene, shown still, or an image. Before is on the left.
class BeforeAfter extends HTMLElement {
  async connectedCallback() {
    if (this.ready) return;
    this.ready = true;
    const caption = this.textContent.trim();
    const title = this.closest('.feature')?.querySelector('h2')?.textContent ?? caption;
    this.replaceChildren(node(`<div class="compare"><div class="ends"><button type="button">Before</button><button type="button">After</button></div>
      <div class="window"><div class="half" role="img" aria-label="${title}, before"></div><div class="half after" role="img" aria-label="${title}, after"></div>
      <div class="divider" role="slider" tabindex="0" aria-label="Compare before and after" aria-valuemin="0" aria-valuemax="100"><i><svg viewBox="0 0 24 24"><path d="m9 7-5 5 5 5M15 7l5 5-5 5"/></svg></i></div></div></div>`));
    if (caption) this.append(Object.assign(node('<p class="caption"></p>'), { textContent: caption }));
    this.window = this.querySelector('.window');
    this.divider = this.querySelector('.divider');
    this.ends = [...this.querySelectorAll('.ends button')];
    this.halves = [...this.querySelectorAll('.half')];
    this.set(50);
    this.ends[0].onclick = () => this.slide(100);
    this.ends[1].onclick = () => this.slide(0);
    this.divider.onkeydown = (e) => {
      const to = { ArrowLeft: this.at - 5, ArrowDown: this.at - 5, ArrowRight: this.at + 5, ArrowUp: this.at + 5, Home: 0, End: 100 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      this.halt();
      this.set(to);
    };
    this.drag();
    new ResizeObserver(() => this.fit()).observe(this.window);
    await Promise.all(['before', 'after'].map((side, i) => this.fill(this.halves[i], this.getAttribute(side))));
    this.fit();
    // One slow sweep the first time it is seen, to show that it moves.
    if (calm) return;
    const eye = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      eye.disconnect();
      if (this.touched) return;
      for (const x of [82, 18, 50]) if (!(await this.slide(x, 1300, true))) return;
    }, { threshold: 0.7 });
    eye.observe(this.window);
  }
  async fill(half, src) {
    if (/\.\w+$/.test(src)) { half.append(Object.assign(node('<img alt="">'), { src })); return; }
    const [file, scene] = src.split('/');
    const m = await import(`./scenes/${file}.js`);
    half.append(node(`<div class="ui">${m[scene].desktop.html}</div>`));
  }
  // Drawn at desktop size, then scaled. Phones get a narrower, taller window, so text stays readable.
  fit() {
    const narrow = small.matches, [w, h] = narrow ? [720, 760] : [1024, 640];
    this.window.classList.toggle('narrow', narrow);
    this.window.style.aspectRatio = `${w} / ${h}`;
    const k = this.window.clientWidth / w;
    for (const ui of this.querySelectorAll('.half > .ui')) Object.assign(ui.style, { width: `${w}px`, height: `${h}px`, transform: `scale(${k})` });
  }
  set(x) {
    this.at = Math.min(100, Math.max(0, x));
    this.window.style.setProperty('--x', `${this.at}%`);
    this.divider.setAttribute('aria-valuenow', Math.round(this.at));
    this.divider.setAttribute('aria-valuetext', `${Math.round(this.at)}% before`);
    this.ends[0].classList.toggle('on', this.at > 12);
    this.ends[1].classList.toggle('on', this.at < 88);
  }
  halt() { this.touched = true; cancelAnimationFrame(this.raf); this.done?.(false); }
  slide(to, ms = 650, auto) {
    if (!auto) this.halt();
    if (calm) { this.set(to); return Promise.resolve(true); }
    const from = this.at, t0 = performance.now();
    return new Promise((done) => {
      this.done = done;
      const step = (now) => {
        const x = Math.min(Math.max(now - t0, 0) / ms, 1);
        this.set(from + (to - from) * EASE(x));
        if (x < 1) this.raf = requestAnimationFrame(step); else done(true);
      };
      this.raf = requestAnimationFrame(step);
    });
  }
  drag() {
    const box = this.window;
    const where = (e) => { const r = box.getBoundingClientRect(); return ((e.clientX - r.left) / r.width) * 100; };
    let start = null, moved = false;
    box.onpointerdown = (e) => {
      if (e.button) return;
      this.halt();
      start = e.clientX; moved = false;
      box.setPointerCapture(e.pointerId);
    };
    // Up and down still scrolls the page (touch-action in case.css).
    box.onpointermove = (e) => {
      if (start === null) return;
      if (!moved && Math.abs(e.clientX - start) < 4) return;
      moved = true;
      this.set(where(e));
    };
    box.onpointerup = (e) => { if (start !== null && !moved) this.slide(where(e), 450); start = null; };
    box.onpointercancel = () => { start = null; };
  }
}
customElements.define('before-after', BeforeAfter);

// The side list comes from the feature headings. The Work page calls this too,
// when it opens a case study in place.
export function contents(page) {
  const list = page.querySelector('nav ul');
  const links = new Map();
  for (const feature of page.querySelectorAll('.feature')) {
    const name = feature.querySelector('h2').textContent;
    feature.id ||= name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const li = node('<li><a></a></li>');
    li.firstChild.href = `#${feature.id}`;
    li.firstChild.textContent = name;
    list?.append(li);
    links.set(feature, li.firstChild);
  }
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) links.forEach((a, f) => a.toggleAttribute('aria-current', f === e.target));
  }, { rootMargin: '-45% 0px -50%' });
  links.forEach((a, f) => spy.observe(f));
}

// A case study opened at its own address.
if (!document.querySelector('.index')) {
  contents(document);
  const target = location.hash && document.getElementById(location.hash.slice(1));
  target && target.scrollIntoView();

  const back = document.querySelector('nav a[href="/cv"]'), here = location.pathname, arrived = location.href;
  const fromWork = !!history.state?.work;
  if (fromWork) Object.assign(back, { href: '/work/', textContent: 'Back to Work' });
  // Go back in history when that is where you came from, so the page keeps its scroll position.
  back?.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || location.href !== arrived) return;
    if (!fromWork && !/^\/cv(\.html)?$/.test(document.referrer && new URL(document.referrer).pathname)) return;
    e.preventDefault();
    history.back();
  });
  // Opened from the Work page, then reloaded: going back needs a real page load.
  addEventListener('popstate', () => { if (location.pathname !== here) location.reload(); });
}
