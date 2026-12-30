// Project covers: single pieces of each interface, drawn in HTML and SVG.
// The same cover sits on the Work page and at the top of the case study, so one
// can turn into the other. Everything is sized in em, so a cover scales evenly.
const { gsap } = window;

const svg = (box, body, cls = '') => `<svg class="${cls}" viewBox="0 0 ${box}" aria-hidden="true">${body}</svg>`;

// Signal Advisors: how an account splits into sleeves.
const SLEEVES = [['Core Equity', '$72,000', 40, '#5b75ff'], ['Fixed Income', '$36,000', 20, '#7d92ff'], ['Global Growth', '$32,400', 18, '#9dadff'], ['Structured Notes', '$21,600', 12, '#bcc7ff'], ['Cash', '$18,000', 10, '#dce2ff']];
const ROUND = 2 * Math.PI * 86;
let turn = 0;
const ring = SLEEVES.map(([, , pc, color]) => {
  const arc = `<circle cx="100" cy="100" r="86" stroke="${color}" stroke-dasharray="${(pc / 100) * ROUND - 3.5} ${ROUND}" transform="rotate(${turn * 3.6 - 90} 100 100)"/>`;
  turn += pc;
  return arc;
}).join('');

// PatientsLikeMe: today I'm feeling.
const MOOD = [['#2fb996', 'M7 13.5a5 4.5 0 0 0 10 0z', 1], ['#86dccb', 'M7.5 14a5 4 0 0 0 9 0'], ['#fbd22f', 'M8 15.5h8'], ['#f39a9a', 'M8 16.5a5 4 0 0 1 8 0'], ['#e4474c', 'M7 17.5a5 4.5 0 0 1 10 0z', 1]];
const face = ([color, mouth, full]) => svg('24 24', `<circle cx="12" cy="12" r="11" fill="${color}" stroke="#222" stroke-width="1.1"/><path d="${mouth}" fill="${full ? '#222' : 'none'}" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.5 8.5V10M15.5 8.5V10" stroke="#222" stroke-width="1.7" stroke-linecap="round"/>`);

// DEPT: Indigo Ag's field map, on the same satellite image as the case study.
const FIELDS = ['M245 182 256 183 276 192 291 199 294.5 206 293 218 278 255 273 281 270 288 254 276 241 269 233 263 226 260.5 219 260 197 259 196 247 209 231 222 212 235 194z', 'M301 210 312 211 317 218 322 225 330 226 336 228 339 234 338.5 248 336.5 259 330 274 319 266 305 259 286 257 288 250 296 229 298 214z', 'M418 52 463 46.5 471 63 482 145 464 147 454 157 445 165 427 169 406 170z', 'M286 88 291 92 293 98 291.5 128 295 136 303 143 268 173 255 159 242 154 245 143 255 124 269 108 283 97z', 'M374 55.5 416 52 404.5 164 343.5 113z'];
const LAYERS = [['Satellite', '<path d="m9.5 9.5 5 5M8 4l4 4-4 4-4-4zM16 12l4 4-4 4-4-4z"/>'], ['CHI', '<path d="M5 19C4 9 10 4 20 4c0 10-5 16-13 14M5 21c1-5 4-8 9-11"/>'], ['NDVI', '<path d="M2 13h4l3-8 4 14 3-9 2 3h4"/>']];
const pic = (n, cls = '') => `<img class="${cls}" src="/work/media/indigo-${n}.webp" alt="" draggable="false">`;

// Ritmo: one bar on the grid.
const HITS = { HH: [0, 1, 2, 3, 4, 5, 6, 7], SN: [4], KK: [0, 3, 6] };

const COVERS = {
  'signal-advisors': {
    html: `<div class="ring">${svg('200 200', ring)}${SLEEVES.map(([name, value, pc]) => `<p><small>${name}</small><b>${value}</b><small>${pc}%</small></p>`).join('')}</div>`,
    loop(q, tl) {
      const arcs = q('circle'), text = q('.ring p');
      gsap.set(arcs, { strokeWidth: (i) => (i ? 17 : 23) });
      gsap.set(text, { autoAlpha: (i) => (i ? 0 : 1) });
      arcs.forEach((_, i) => {
        const n = (i + 1) % arcs.length, at = i * 1.7 + 1.1;
        tl.to(arcs[i], { strokeWidth: 17, duration: 0.5 }, at).to(arcs[n], { strokeWidth: 23, duration: 0.5 }, at)
          .to(text[i], { autoAlpha: 0, duration: 0.18 }, at).to(text[n], { autoAlpha: 1, duration: 0.3 }, at + 0.18);
      });
    },
  },
  dept: {
    html: `<div class="land">${pic('map')}${pic('chi', 'heat')}${pic('ndvi', 'heat')}${svg('620 334', FIELDS.map((d) => `<path class="field" d="${d}"/>`).join(''))}</div><div class="layers">${LAYERS.map(([name, d], i) => `<span${i ? '' : ' class="on"'}>${svg('24 24', d, 'line')}${name}</span>`).join('')}</div>`,
    loop(q, tl) {
      const tabs = q('.layers span'), [chi, ndvi] = q('.heat');
      const on = { backgroundColor: '#0d82bd', color: '#fff', duration: 0.25 }, off = { backgroundColor: '#fff', color: '#0e7fb8', duration: 0.25 };
      const pick = (a, b, at) => tl.to(tabs[a], off, at).to(tabs[b], on, at);
      const wipe = (el, at) => tl.fromTo(el, { clipPath: 'inset(0% 72% 0% 28%)' }, { clipPath: 'inset(0% 20% 0% 28%)', duration: 1.1, immediateRender: false }, at).set(el, { opacity: 1 }, at);
      gsap.set([chi, ndvi], { opacity: 0 });
      pick(0, 1, 1.2);
      wipe(chi, 1.25);
      pick(1, 2, 4.2);
      wipe(ndvi, 4.25);
      pick(2, 0, 7.2);
      tl.set(chi, { opacity: 0 }, 7.2).to(ndvi, { opacity: 0, duration: 0.6 }, 7.25).to({}, { duration: 0.8 });
    },
  },
  patientslikeme: {
    html: `<div class="feel"><p>Today I’m feeling…</p><div>${MOOD.map((m) => `<span>${face(m)}</span>`).join('')}</div></div>`,
    loop(q, tl) {
      const all = q('.feel span'), up = { scale: 1.22, '--ring': 1 }, down = { scale: 1, '--ring': 0 };
      gsap.set(all, down);
      gsap.set(all[0], up);
      [0, 1, 2, 1].forEach((from, i, order) => {
        const to = order[(i + 1) % order.length], at = i * 1.5 + 1.2;
        tl.to(all[from], { ...down, duration: 0.35 }, at).to(all[to], { ...up, duration: 0.55, ease: 'back.out(2.4)' }, at + 0.05);
      });
    },
  },
  ritmo: {
    html: `<div class="beat">${['1', 'e', '&amp;', 'a', '2', 'e', '&amp;', 'a'].map((c, i) => `<b${i % 4 ? '' : ' class="on"'}>${c}</b>`).join('')}${Object.entries(HITS).map(([row, on]) => Array.from({ length: 8 }, (_, i) => `<i class="${row}${on.includes(i) ? ' on' : ''}" data-s="${i}"></i>`).join('')).join('')}</div>`,
    loop(q, tl) {
      for (let i = 0; i < 8; i++) {
        const col = q(`[data-s="${i}"]`);
        tl.fromTo(col, { '--lit': 0 }, { '--lit': 1, duration: 0.03, immediateRender: false }, i * 0.2 + 0.4)
          .fromTo(col.filter((c) => c.classList.contains('on')), { scale: 1 }, { scale: 1.07, duration: 0.06, immediateRender: false }, i * 0.2 + 0.4)
          .to(col, { '--lit': 0, scale: 1, duration: 0.34 }, i * 0.2 + 0.52);
      }
      tl.to({}, { duration: 0.01 });
    },
  },
  northland: {
    html: `<div class="series">${svg('300 210', '<path d="M-80 74H214M-80 139H52M112 139H380"/><path class="star" d="M265 25Q267 42 284 44 267 46 265 63 263 46 246 44 263 42 265 25z"/><path class="star" d="M212 84Q213 97 226 98 213 99 212 112 211 99 198 98 211 97 212 84z"/><path class="star" d="M268 92Q269 107 284 108 269 109 268 124 267 109 252 108 267 107 268 92z"/>')}<p><span>Closer</span><span>to</span><span>Christ</span></p></div>`,
    loop(q, tl) {
      q('.star').forEach((s, i) => tl.to(s, { scale: 0.45, opacity: 0.5, transformOrigin: '50% 50%', duration: 0.7, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0.5 + i * 0.45));
      tl.to({}, { duration: 0.7 });
    },
  },
  filutowski: {
    html: '<div class="exam"><img src="/work/media/cover-filutowski.webp" alt=""></div><div class="watch"><i></i></div>',
    loop(q, tl) {
      tl.fromTo(q('.watch i'), { scale: 1, opacity: 0.7 }, { scale: 1.75, opacity: 0, duration: 1.7, ease: 'power2.out' }, 0.4).to({}, { duration: 0.5 });
    },
  },
};

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const ICON = {
  play: '<svg viewBox="0 0 16 16"><path d="M5 3.2v9.6L12.5 8z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 16 16"><path d="M5 3.5v9M11 3.5v9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
};
// Paused or playing is kept per project, so a tile and its case study always agree.
const saved = (name) => { try { return sessionStorage.getItem(`cover:${name}`); } catch { return null; } };
const save = (name, state) => { try { sessionStorage.setItem(`cover:${name}`, state); } catch {} };

class WorkCover extends HTMLElement {
  connectedCallback() {
    const name = this.getAttribute('name');
    if (!this.art) {
      const cover = COVERS[name];
      this.innerHTML = `<div class="art" aria-hidden="true">${cover.html}</div>`;
      this.art = this.firstElementChild;
      // Dots and rings loop quietly while the cover is on screen.
      this.tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: 'power2.inOut' } });
      cover.loop((s) => [...this.art.querySelectorAll(s)], this.tl);
      this.button = Object.assign(document.createElement('button'), { type: 'button', className: 'cover-play' });
      this.button.addEventListener('click', () => {
        const on = !this.wanted;
        save(name, on ? 'play' : 'pause');
        document.querySelectorAll(`work-cover[name="${name}"]`).forEach((c) => { c.wanted = on; });
      });
      // A button can't live inside a link, so on the Work page it sits next to it.
      const link = this.closest('a');
      link ? link.after(this.button) : this.append(this.button);
    }
    this.wanted = saved(name) ? saved(name) === 'play' : !calm;
    this.eye = new IntersectionObserver(([e]) => { this.seen = e.isIntersecting; this.sync(); }, { threshold: 0.3 });
    this.eye.observe(this);
  }
  disconnectedCallback() { this.eye.disconnect(); this.tl.pause(); }
  get wanted() { return this.on; }
  set wanted(on) {
    this.on = on;
    this.button.innerHTML = on ? ICON.pause : ICON.play;
    this.button.title = on ? 'Pause' : 'Play';
    this.button.setAttribute('aria-label', `${on ? 'Pause' : 'Play'} cover animation`);
    this.sync();
  }
  // Held still while it moves between pages.
  set held(v) { this.still = v; this.toggleAttribute('data-held', v); this.sync(); }
  sync() { this.tl.paused(!this.on || this.still || !this.seen); }
}
customElements.define('work-cover', WorkCover);
