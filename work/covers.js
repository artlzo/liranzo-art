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

// DEPT: Indigo Ag's field map.
const FIELDS = ['M236 244 372 292 338 384 200 332z', 'M414 150c22-10 40-4 58 14 18 12 40 6 62 8l-14-24 14-30 68 26-32 104-164-62z', 'M420 268c18-8 34-12 58-14l74 26-24 74-106-42c-2-20-8-30-2-44z'];
const LAYERS = [['Satellite', '<path d="m9.5 9.5 5 5M8 4l4 4-4 4-4-4zM16 12l4 4-4 4-4-4z"/>'], ['CHI', '<path d="M5 19C4 9 10 4 20 4c0 10-5 16-13 14M5 21c1-5 4-8 9-11"/>'], ['NDVI', '<path d="M2 13h4l3-8 4 14 3-9 2 3h4"/>']];
const pic = (n) => `<image href="/work/media/indigo-${n}.webp" width="800" height="430" preserveAspectRatio="none"/>`;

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
    html: `<div class="land">${svg('800 430', `<defs><clipPath id="cover-fields">${FIELDS.map((d) => `<path d="${d}"/>`).join('')}</clipPath></defs>${pic('land')}<g clip-path="url(#cover-fields)"><g class="heat">${pic('heat1')}</g></g>${FIELDS.map((d) => `<path class="field" d="${d}"/>`).join('')}`)}</div><div class="layers">${LAYERS.map(([name, d], i) => `<span${i ? '' : ' class="on"'}>${svg('24 24', d, 'line')}${name}</span>`).join('')}</div>`,
    loop(q, tl) {
      const [sat, chi] = q('.layers span');
      const on = { backgroundColor: '#0d82bd', color: '#fff', duration: 0.25 }, off = { backgroundColor: '#fff', color: '#0e7fb8', duration: 0.25 };
      gsap.set(q('.heat'), { opacity: 0 });
      tl.to(sat, off, 1.2).to(chi, on, 1.2).to(q('.heat'), { opacity: 1, duration: 0.7 }, 1.25)
        .to(chi, off, 4.2).to(sat, on, 4.2).to(q('.heat'), { opacity: 0, duration: 0.7 }, 4.25).to({}, { duration: 0.6 });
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
