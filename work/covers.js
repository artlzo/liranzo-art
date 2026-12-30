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

// Ritmo: tap the grid and the sheet music writes itself. Each note sits right above its cell.
const EIGHT = [0, 1, 2, 3, 4, 5, 6, 7];
const colX = (i) => 80 + i * 38 + (i > 3 ? 10 : 0);
const ROWS = { H: 41, S: 65, K: 89 };
const GROOVE = { H: EIGHT, S: [4], K: [0, 3, 6] };
const plays = (r, i) => GROOVE[r].includes(i);
const FOUR = 'M13 0C11 7 6 13 0 17v2h9v3H6v2h14v-2h-4v-3h4v-2h-4V8l-6 6v3H4C10 12 14 7 15 0z';
const score = svg('390 108', `${[47, 59, 71, 83, 95].map((y) => `<path class="line" d="M12 ${y}H378"/>`).join('')}<path d="M20 59h5v24h-5zM28 59h5v24h-5z"/><path d="${FOUR}" transform="translate(42 47) scale(.9 1)"/><path d="${FOUR}" transform="translate(42 71) scale(.9 1)"/>${EIGHT.map((i) => { const x = colX(i); return `<path class="stem" d="M${x + 7} 1V41"/><path class="hat" d="m${x - 5.5} 35.5 11 11m0-11-11 11"/>${['S', 'K'].map((r) => `<g class="n ${r}${i}"${plays(r, i) ? '' : ' opacity="0"'}><path class="stem" d="M${x + 7} 41V${ROWS[r]}"/><ellipse cx="${x}" cy="${ROWS[r]}" rx="8" ry="5.4" transform="rotate(-18 ${x} ${ROWS[r]})"/></g>`).join('')}`; }).join('')}${[0, 4].map((i) => `<path d="M${colX(i) + 6} 0h116v6h-116zM${colX(i) + 6} 10h116v6h-116z"/>`).join('')}`, 'staves');
const pads = Object.keys(ROWS).map((r) => `<b>${r === 'H' ? 'HH' : r === 'S' ? 'SN' : 'KK'}</b>${EIGHT.map((i) => `<i class="${r}" style="--x:${colX(i) / 10 - 1.7}em"><u class="${r}${i}"${plays(r, i) ? '' : ' style="opacity:0"'}></u></i>`).join('')}`).map((row) => `<p>${row}</p>`).join('');

// Acclivity's mark.
const MARK = `<path transform="translate(0.00 0.00)" d="M22.02 20.6C21.93 20.6 21.86 20.59 21.77 20.55C21.44 20.41 21.3 20.02 21.43 19.7C21.44 19.66 23.07 15.75 22.6 11.6C22.49 10.57 22.13 9.86 21.66 9.64C21.3 9.48 20.79 9.6 20.3 9.97C19.09 10.87 18.02 13.08 18.35 16.04L18.65 17.45C18.73 17.8 18.51 18.14 18.16 18.21C17.82 18.29 17.48 18.07 17.4 17.72C17.26 17.07 17.11 16.44 16.99 15.82C16.59 14.06 16.24 12.49 15.99 10.98C15.74 11.14 15.46 11.29 15.19 11.43C15.39 12.85 15.48 14.21 15.48 15.33L15.5 16.04C15.5 16.29 15.35 16.53 15.12 16.64C14.88 16.74 14.61 16.69 14.41 16.51C14.38 16.47 12.58 14.75 10.44 13.07C8.78 13.41 7.2 13.56 5.99 13.63C5.21 13.68 4.37 13.65 3.59 13.52C3.52 14.43 3.5 15.28 3.5 16.04C3.5 16.4 3.21 16.69 2.85 16.69C2.49 16.69 2.2 16.4 2.2 16.04C2.2 15.24 2.23 14.26 2.33 13.21C1.38 12.88 0.62 12.34 0.22 11.53C-0.16 10.73 -0.05 9.88 0.53 9.22C0.78 8.95 1.51 8.32 2.98 8.26C3.1 7.59 3.27 6.92 3.45 6.27C4.59 2.12 6.31 0 8.54 0C12.07 0 14.1 5.18 14.97 10.09C15.26 9.93 15.54 9.75 15.79 9.57C15.55 7.59 15.52 5.65 15.84 3.5C16.28 0.76 17.55 -0.09 18.53 0.02C19.76 0.14 20.47 1.67 20.32 3.86C20.16 6.43 19.11 8.54 17.19 10.13C17.28 10.73 17.38 11.34 17.49 11.96C17.98 10.53 18.78 9.51 19.56 8.93C20.43 8.28 21.39 8.12 22.2 8.46C22.86 8.75 23.71 9.5 23.93 11.45C24.43 15.93 22.71 20.02 22.64 20.19C22.51 20.46 22.28 20.6 22.02 20.6ZM12 12.69C12.85 13.37 13.6 14.04 14.18 14.55C14.14 13.81 14.09 12.94 13.96 12C13.33 12.29 12.65 12.5 12 12.69ZM3.68 12.27C4.41 12.4 5.19 12.41 5.88 12.36C7 12.29 8.05 12.18 9.03 12.01C7.85 11.18 6.67 10.44 5.7 10.09C5.08 9.86 4.52 9.73 4.05 9.64C3.88 10.51 3.77 11.4 3.68 12.27ZM2.72 9.59C2.11 9.66 1.69 9.86 1.47 10.11C1.24 10.37 1.2 10.66 1.36 10.98C1.56 11.38 1.94 11.69 2.42 11.91C2.51 11.14 2.6 10.37 2.72 9.59ZM4.28 8.37C4.83 8.46 5.44 8.63 6.15 8.88C7.53 9.39 9.19 10.49 10.73 11.69C11.86 11.43 12.87 11.09 13.78 10.71C13.54 9.28 13.2 7.76 12.71 6.32C12.07 4.44 10.7 1.29 8.54 1.29C6.44 1.29 5.06 4.6 4.28 8.37ZM18.36 1.29C18.06 1.29 17.4 1.98 17.13 3.7C16.88 5.4 16.84 6.96 16.99 8.55C18.22 7.27 18.91 5.67 19.03 3.77C19.14 2.08 18.67 1.32 18.38 1.29L18.36 1.29Z"/><path transform="translate(2.62 9.56)" d="M0.11 0.02C0.11 0.02 0.04 0.48 0 0.69C0.05 0.66 0.63 0.35 1.34 0.44C1.36 0.37 1.4 0.06 1.4 0.06C0.62 -0.05 0.11 0.02 0.11 0.02Z"/><path transform="translate(10.43 10.13)" d="M0 2.95L0.54 3.39C1.12 3.28 1.69 3.03 1.96 2.88C1.81 2.75 1.63 2.61 1.58 2.56C1.07 2.7 0.53 2.85 0 2.95ZM6.74 0C6.31 0.38 6.03 0.56 5.56 0.85L5.64 1.21C6.09 0.92 6.49 0.63 6.8 0.36L6.74 0Z"/>`;

// Shared with pieces.js.
export const faces = (i) => face(MOOD[i]);
export const mark = svg('24.1 24.1', MARK, 'mark');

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
  // Sample data only.
  acclivity: {
    html: `<div class="match">${svg('24.1 24.1', MARK)}Patient matched</div><div class="ed"><b>ED Visits</b>${[['Non-emergent visit', 'Seasonal Allergies', '7/18/2024'], ['Avoidable Visit', 'Shortness of Breath', '4/27/2024'], ['Avoidable Visit', 'Medication Refill', '1/9/2024']].map(([a, b, c]) => `<p><span>${a}<small>${b}</small></span><small>${c}</small></p>`).join('')}</div>`,
    loop(q, tl) {
      const [badge] = q('.match'), rows = q('.ed p');
      tl.to(rows, { backgroundColor: '#dcf7fb', duration: 0.3, stagger: 0.75 }, 0.6)
        .to(rows, { backgroundColor: '#ffffff', duration: 0.45, stagger: 0.75 }, 1.25)
        .to(badge, { scale: 1.06, duration: 0.3, yoyo: true, repeat: 1, transformOrigin: '50% 50%' }, 3.5).to({}, { duration: 0.7 });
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
    html: `<div class="writer"><i class="now"></i>${score}<div class="grid8">${pads}</div><i class="tap"></i></div>`,
    loop(q, tl) {
      const [now] = q('.now'), [tap] = q('.tap'), step = 0.2;
      const on = (i) => ((colX(i) - 80) / 34) * 100;
      const row = { S: 0, K: 1 };
      const pass = (at, groove) => {
        tl.set(now, { xPercent: 0 }, at).to(now, { opacity: 1, duration: 0.15, ease: 'none' }, at);
        EIGHT.forEach((i) => {
          const t = at + 0.1 + i * step;
          if (i) tl.to(now, { xPercent: on(i), duration: 0.09, ease: 'power2.out' }, t);
          const hits = Object.keys(groove).filter((r) => groove[r].includes(i)).map((r) => q(`u.${r}${i}`)[0]);
          tl.to(hits, { scale: 1.09, duration: 0.05, ease: 'none' }, t).to(hits, { scale: 1, duration: 0.3 }, t + 0.05);
        });
        tl.to(now, { opacity: 0, duration: 0.25, ease: 'none' }, at + 0.1 + 8 * step);
      };
      // A tap lands on the cell, then the note pops onto the staff above it.
      const press = (at, r, i, add) => {
        tl.set(tap, { xPercent: on(i), yPercent: row[r] * 111.77, scale: 0.4 }, at)
          .to(tap, { opacity: 0.9, scale: 1, duration: 0.16, ease: 'power2.out' }, at + 0.01).to(tap, { opacity: 0, scale: 1.5, duration: 0.35, ease: 'power1.out' }, at + 0.19)
          .fromTo(q(`u.${r}${i}`), { opacity: add ? 0 : 1, scale: add ? 0.5 : 1 }, { opacity: add ? 1 : 0, scale: add ? 1 : 0.5, duration: 0.3, ease: add ? 'back.out(2)' : 'power2.in', immediateRender: false }, at + 0.14)
          .fromTo(q(`g.${r}${i}`), { opacity: add ? 0 : 1, y: add ? -9 : 0 }, { opacity: add ? 1 : 0, y: add ? 0 : -9, duration: 0.34, ease: add ? 'back.out(2)' : 'power2.in', immediateRender: false }, at + 0.22);
      };
      pass(0.5, GROOVE);
      press(2.8, 'K', 3, false); press(3.4, 'K', 2, true); press(4, 'S', 7, true); press(4.6, 'K', 5, true);
      pass(5.5, { H: EIGHT, S: [4, 7], K: [0, 2, 5, 6] });
      press(7.8, 'K', 5, false); press(8.4, 'S', 7, false); press(9, 'K', 2, false); press(9.6, 'K', 3, true);
      tl.to({}, { duration: 0.3 });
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

export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

export const ICON = {
  play: '<svg viewBox="0 0 16 16"><path d="M5 3.2v9.6L12.5 8z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 16 16"><path d="M5 3.5v9M11 3.5v9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
};
// Paused or playing is kept per project, so a tile and its case study always agree.
export const saved = (name) => { try { return sessionStorage.getItem(`cover:${name}`); } catch { return null; } };
export const save = (name, state) => { try { sessionStorage.setItem(`cover:${name}`, state); } catch {} };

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
