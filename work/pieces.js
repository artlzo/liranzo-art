// <ui-pieces name="signal"></ui-pieces>
// Single components from a project, each in its own tile, each on a short loop.
// The first tile is a strip of parts that drifts by. How to add one: README.md.
import { icon, money, lerp, line, smooth } from './scenes/kit.js';
import { ICON, saved, save, calm, faces, mark } from './covers.js';

const { gsap } = window;
const map = (list, fn) => list.map(fn).join('');
const own = (d, w = 1.8) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

// Movement is transform and opacity only, so the browser can hand it to the graphics chip.
// A strip: rows of parts that drift by. Each row is drawn twice so it never ends. The motion is in pieces.css.
const strip = (look, ...rows) => ({
  look: `strip ${look}`,
  html: map(rows, (r) => `<div class="drift"><div>${r.join('')}</div><div>${r.join('')}</div></div>`),
  loop() {},
});
// Step through n places, down and back up, so nothing ever has to jump from last to first.
const walk = ({ at, tl }, n, gap, go) => {
  const order = [...Array(n).keys(), ...Array.from({ length: Math.max(0, n - 2) }, (_, i) => n - 2 - i)];
  order.forEach((_, i) => at((i + 1) * gap, () => go(order[(i + 1) % order.length])));
  tl.to({}, { duration: 0.01 });
};
const only = (els, n) => els.forEach((e, i) => e.classList.toggle('on', i === n));
const move = (el, x, y = 0) => { el.style.transform = `translate3d(${x}, ${y}, 0)`; };
const count = (el, from, to, tl, t, show, duration = 0.7) => {
  const v = { n: from };
  tl.fromTo(v, { n: from }, { n: to, duration, ease: 'power2.inOut', immediateRender: false, onUpdate: () => { const s = String(show(v.n)); if (el.textContent !== s) el.textContent = s; } }, t);
};

/* ---------- Signal Advisors ---------- */
const GLYPH = {
  a: '<svg viewBox="0 0 40 40"><path d="M11.500 13 20 21.500 28.500 13A12 12 0 1 1 11.500 13z" fill="#ee7138"/><path d="M14 10.500a9 9 0 0 1 12 0l-6 6.500z" fill="#f7a987"/></svg>',
  b: '<svg viewBox="0 0 40 40"><circle cx="20" cy="13" r="4.500" fill="#7fa9a1"/><path d="M20 18.500 30.500 30h-21z" fill="#2c6459"/></svg>',
  c: '<svg viewBox="0 0 40 40"><path d="M9 19.500a11 11 0 0 1 22 0z" fill="#43215c"/><circle cx="20" cy="26" r="4.500" fill="#977dab"/></svg>',
};
const glyph = (g) => `<i class="glyph ${g}">${GLYPH[g]}</i>`;
const SLEEVES = [['Core Equity', 40, '#4054ad'], ['Fixed Income', 20, '#4a63d8'], ['Global Growth', 18, '#5b75ff'], ['Structured Notes', 12, '#97a6ff'], ['Cash', 10, '#b9c4ff']];
let turned = 0;
const RING = map(SLEEVES, ([, w, c], i) => { const at = turned; turned += w; return `<circle${i ? '' : ' class="on"'} cx="100" cy="100" r="84" stroke="${c}" stroke-dasharray="${w * 5.278 - 4} 528" transform="rotate(${at * 3.6 - 90} 100 100)"/>`; });
const HOLD = [['VTSAX', 'Total Stock Market', 24], ['VBTLX', 'Total Bond Market', 20], ['VEMAX', 'Emerging Markets', 18], ['VENAX', 'Energy Index', 12]];
const SPAN = [[0.72, 0.7, 0.76, 0.74, 0.8, 0.77, 0.83, 0.86, 0.84, 0.9], [0.5, 0.58, 0.52, 0.64, 0.6, 0.7, 0.66, 0.78, 0.82, 0.9], [0.14, 0.2, 0.32, 0.28, 0.44, 0.52, 0.48, 0.66, 0.74, 0.9]];
const wave = (a) => smooth(a.map((v, i) => [(i / 9) * 260, 92 - v * 88]));
const ASSETS = [['a', 'Account# ****1234', 'Fidelity', 'Current Value', '$180,000.00'], ['b', 'Policy# 98765432', 'Life Plus 10', 'Premium', '$80,000.00'], ['c', 'Policy# 98765433', 'National Life', 'Premium', '$120,000.00']];

/* ---------- PatientsLikeMe ---------- */
const letter = (l, c) => `<i class="letter" style="background:${c}">${l}</i>`;
const toggle = (on) => `<i class="toggle${on ? ' on' : ''}"></i>`;
const tab3 = (on) => `<span class="part plmtabs">${map([['home', 'Community'], ['user', 'Me'], ['mail', 'Messages']], ([i, n], k) => `<span${k === on ? ' class="on"' : ''}>${icon(i, k === on && k !== 2)}${n}</span>`)}</span>`;
const todo = (name, more, on) => `<div class="todo${on ? ' on' : ''}"><b>${name}</b>${more}<i class="tick">${icon('check')}</i></div>`;

/* ---------- Indigo Ag ---------- */
const RAMPS = [
  ['CHI', '#74484f, #ffa35f, #ffffc0, #6b9190, #10681a', ['#c8352e', 'Unhealthy'], ['#10681a', 'Healthy harvest']],
  ['NDVI', '#c8352e, #f1ae72, #fdfcc6, #b1d67d, #40743f', ['#c8352e', 'Unhealthy'], ['#40743f', 'Canopy greenness']],
  ['NDWI', '#bb272d, #eec1ab, #f6f6f6, #9fc6df, #2f73b1', ['#bb272d', 'Absence of water'], ['#2f73b1', 'Presence of water']],
];
const LAYER = [['leaf', 'CHI'], ['wave', 'NDVI'], ['drop', 'NDWI']];
const scale = ([, ramp, a, b]) => `<i style="background:linear-gradient(90deg, ${ramp})"></i><span class="nums">${map(['<0.00', '0.225', '0.45', '0.675', '>0.90'], (n) => `<span>${n}</span>`)}</span><span class="sw">${map([a, b], ([c, n]) => `<span><u style="background:${c}"></u>${n}</span>`)}</span>`;
const flag = (c, n) => `<span class="flag"><u style="background:${c}"></u>${n}</span>`;
const STAGES = ['Planted', 'Emergence', 'Full Vegetation', 'Flowering', 'Maturity', 'Harvest'];
const AVG = [74, 75, 71, 65, 61, 54, 47, 42, 41, 43, 47], NOW = [81, 87, 84, 74, 68, 59, 53, 49, 48, 50, 55];
const crop = (a, d = 0) => a.map((v, i) => [i * 26, 104 - (v + d - 30) * 1.7]);

/* ---------- PathCheck ---------- */
const org = (c, l, n, k) => `<div class="org"><i style="background:${c}">${l}</i><b>${n}</b><small>${k}</small><span class="sub"><span>Subscribe</span><span>Subscribed</span></span></div>`;

/* ---------- ezCater ---------- */
const used = (n) => `<i class="used${n === 3 ? ' all' : ''}"><span>${n}/3</span>${icon('check')}</i>`;
const box = (on) => `<i class="cbox${on ? ' on' : ''}">${icon('check')}</i>`;

/* ---------- Ritmo ---------- */
const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5.5v13a1 1 0 0 0 1.500.9l11-6.500a1 1 0 0 0 0-1.800l-11-6.500a1 1 0 0 0-1.500.900z"/></svg>';
const PADS = [['Crash', 'I'], ['Hi-hat', 'J'], ['Ride', 'L'], ['Rim', 'W'], ['Snare', 'D'], ['Kick', 'F']];
const BEAT = [[1, 5], [1], [1, 4], [1], [1, 5], [1, 5], [1, 4], [1]];
// Half a bar on the staff, drawn the way the app draws it. X is the hi-hat, the ovals are snare and kick.
const HITS = { H: [0, 1, 2, 3, 4, 5, 6, 7], S: [4], K: [0, 3, 6] };
const sx = (i) => 96 + Math.floor(i / 4) * 217 + (i % 4) * 53;
const FOUR = 'M13 0C11 7 6 13 0 17v2h9v3H6v2h14v-2h-4v-3h4v-2h-4V8l-6 6v3H4C10 12 14 7 15 0z';
const EIGHT = [0, 1, 2, 3, 4, 5, 6, 7];
const staff = `<svg viewBox="0 -4 506 104">${map([47, 59, 71, 83, 95], (y) => `<path class="staff" d="M0 ${y}H506"/>`)}<path d="M15 59h7v24h-7zM26 59h7v24h-7z"/><path d="${FOUR}" transform="translate(50 47)"/><path d="${FOUR}" transform="translate(50 71)"/>${map(EIGHT, (i) => { const x = sx(i), low = HITS.K.includes(i) ? 89 : HITS.S.includes(i) ? 65 : 41; return `<path class="stem" d="M${x + 7} 1V${low}"/><path class="hat" d="m${x - 5.5} 35.500 11 11m0-11-11 11"/>${low > 41 ? `<ellipse cx="${x}" cy="${low}" rx="8" ry="5.400" transform="rotate(-18 ${x} ${low})"/>` : ''}`; })}${map([0, 4], (i) => `<path d="M${sx(i) + 6} 0h161v6h-161zM${sx(i) + 6} 10h161v6h-161z"/>`)}</svg>`;
// One marker that glides to each beat, then fades out and in again to start over.
const playhead = (at) => ({ one, anim }) => anim(one('.beatbar'), EIGHT.flatMap((i) => {
  const transform = `translate3d(${at(i)}, 0, 0)`;
  return [{ offset: i / 8 + (i ? 0.045 : 0.02), transform, opacity: 1 }, { offset: (i + 1) / 8 - (i < 7 ? 0 : 0.03), transform, opacity: 1, easing: 'cubic-bezier(0.3, 0, 0.2, 1)' }];
}).concat({ offset: 1, transform: `translate3d(${at(7)}, 0, 0)`, opacity: 0 }).toSpliced(0, 0, { offset: 0, transform: `translate3d(${at(0)}, 0, 0)`, opacity: 0 }), 2.56);
const cells = (r) => map(EIGHT, (i) => (r === 'SK' ? `<i class="SK">${i % 2 ? 'L' : 'R'}</i>` : `<i class="${r}${HITS[r].includes(i) ? ' hit' : ''}"></i>`));
const CHANS = [['Hi-hat', 80], ['Snare', 80], ['Kick', 80], ['Toms', 56]];

/* ---------- Northland ---------- */
const label = (a, b) => `<span class="part nlabel"><b>${a}</b><span>${b}</span></span>`;
const caps = (t, c = '') => `<span class="part caps ${c}">${t}</span>`;
const star = '<svg class="nstar" viewBox="0 0 40 40"><path d="M20 0Q22 18 40 20 22 22 20 40 18 22 0 20 18 18 20 0z" fill="currentColor"/></svg>';
const PRAY = [['Maria', 'OCTOBER 19', 'Please pray for my mom. She starts a new treatment this week.'], ['John', 'OCTOBER 18', 'I start a new job on Monday after a long search.'], ['Ana', 'OCTOBER 17', 'For our family as we settle into a new city.']];

/* ---------- Acclivity. Sample data only. ---------- */
const arrow = (up) => `<svg class="arr" viewBox="0 0 12 12"><path d="${up ? 'M2 10 10 2M4 2h6v6' : 'M10 2 2 10M2 4v6h6'}"/></svg>`;
const VISITS = [['Non-emergent visit', 'Lakeside Hospital', '7/18/2024'], ['Avoidable visit', 'Northgate Hospital', '4/27/2024'], ['Avoidable visit', 'Northgate Hospital', '1/9/2024']];
const RISK = [6200, 6700, 5900, 6400, 5200, 5600, 6100, 4900, 5300, 4400, 4800, 3900], RX = (i) => 12 + i * 23, RY = (v) => 108 - ((v - 3000) / 4000) * 96;
const drop = (a, b) => `<span class="part adrop"><small>${a}</small><span>${b}${icon('down')}</span></span>`;

const SETS = {
  signal: [
    strip('p-sg pale', [
      `<span class="part push">${icon('plus')}New Service Request</span>`, `<span class="part">${glyph('a')}${glyph('b')}${glyph('c')}</span>`,
      '<span class="part stat"><b>$8,208.00</b>Year to Date Returns</span>', ...SLEEVES.slice(0, 3).map(([n, w, c]) => `<span class="part chip"><i style="background:${c}"></i>${n}<b>${w}%</b></span>`),
      `<span class="part link">${icon('arrowL')}Back to contacts</span>`, '<span class="part who">SA</span>',
    ], [
      '<span class="part tabs"><span>Marketing</span><span>Case Design</span><span>New Business</span><span class="on">Inforce</span></span>',
      '<span class="part stat"><b>$11,552.15</b>Unrealized G/L</span>', '<span class="part head"><span>Security</span><span class="on">Weight</span><span>Shares</span><span>Value</span></span>',
      `<span class="part round">${icon('bell')}</span><span class="part round">${icon('book')}</span>`, '<span class="part tip">$164,820</span>', ...SLEEVES.slice(3).map(([n, w, c]) => `<span class="part chip"><i style="background:${c}"></i>${n}<b>${w}%</b></span>`),
    ]),
    {
      look: 'p-sg blue',
      html: `<div class="card value"><small>ACCOUNT VALUE</small><b>$180,000.00</b><svg viewBox="0 0 260 96"><path class="fill" d="${wave(SPAN[0])}L260 96L0 96Z"/><path class="stroke" d="${wave(SPAN[0])}"/></svg><div class="ranges"><u></u>${map(['1M', 'YTD', '1Y'], (r, i) => `<span${i ? '' : ' class="on"'}>${r}</span>`)}</div></div>`,
      loop(k) {
        const { all, one, tl } = k, u = one('u'), stroke = one('.stroke'), fill = one('.fill');
        const tabs = all('.ranges span');
        walk(k, 3, 2.6, (n) => { only(tabs, n); move(u, `${n * 100}%`); });
        [[0, 1], [1, 2], [2, 1], [1, 0]].forEach(([a, b], i) => {
          const to = SPAN[b], v = { e: 0 };
          tl.fromTo(v, { e: 0 }, { e: 1, duration: 0.9, ease: 'power3.inOut', immediateRender: false, onUpdate() { const d = wave(SPAN[a].map((y, i) => lerp(y, to[i], v.e))); stroke.setAttribute('d', d); fill.setAttribute('d', `${d}L260 96L0 96Z`); } }, (i + 1) * 2.6);
        });
        tl.to({}, { duration: 0.4 });
      },
    },
    {
      look: 'p-sg',
      html: `<div class="card split"><svg viewBox="0 0 200 200">${RING}</svg><div class="list"><u class="hl"></u>${map(SLEEVES, ([n, w, c]) => `<div class="row"><i style="background:${c}"></i>${n}<b>${w}%</b></div>`)}</div></div>`,
      loop(k) { const arcs = k.all('circle'), hl = k.one('.hl'); walk(k, 5, 1.3, (n) => { only(arcs, n); move(hl, 0, `${n * 100}%`); }); },
    },
    {
      look: 'p-sg',
      html: `<div class="lift">${map(ASSETS, ([g, id, by, label, v], i) => `<div class="card asset${i ? '' : ' on'}">${glyph(g)}<div><small>${id}</small>${by}</div><div class="r"><small>${label}</small>${v}</div></div>`)}</div>`,
      loop(k) { const cards = k.all('.asset'); walk(k, 3, 1.6, (n) => only(cards, n)); },
    },
    {
      look: 'p-sg navy',
      html: `<div class="card sort"><div class="th"><span>Security</span><span class="on">Weight${own('<path d="m7 10 5 5 5-5z" fill="currentColor"/>')}</span></div><div class="rows">${map(HOLD, ([t, n, w], i) => `<div style="--p:${i}"><span><b>${t}</b><small>${n}</small></span><span>${w}%</span></div>`)}</div></div>`,
      loop({ all, one, at, tl }) {
        const rows = all('.rows > div'), [, th] = all('.th span');
        at(1.6, () => { th.classList.add('flip'); rows.forEach((r, i) => r.style.setProperty('--p', 3 - i)); });
        at(4.2, () => { th.classList.remove('flip'); rows.forEach((r, i) => r.style.setProperty('--p', i)); });
        tl.to({}, { duration: 1 });
      },
    },
  ],

  patientslikeme: [
    strip('p-plm cream', [
      '<span class="part save">Save</span>', letter('L', '#f0923a') + letter('L', '#0b7fb5') + letter('L', '#d6107f') + letter('L', '#1cc7b1'), tab3(0),
      '<span class="part line">Take or choose a photo</span>', `<span class="part white">Push notification${toggle(0)}</span>`, `<span class="part white blue">${icon('plus')}Add a condition</span>`,
    ], [
      `<span class="part seg"><span class="on">Community</span><span>People I follow</span></span>`, `<span class="part moods">${map([0, 1, 2, 3, 4], faces)}</span>`,
      `<span class="part white">E-mail${toggle(1)}</span>`, `<span class="part white">${letter('K', '#f0923a')}Kimmy<span class="line s">Follow</span></span>`, tab3(2), `<span class="part white ok"><i>${icon('check')}</i>Great work completing your DailyMe</span>`,
    ]),
    {
      look: 'p-plm teal',
      html: `<div class="card reacts">${map([['heart', 23, 'Support'], ['thumb', 11, 'Helpful'], ['chat', 6, 'Comments']], ([i, n, t]) => `<div><i>${icon(i)}${map([0, 1, 2, 3, 4, 5, 6, 7], (a) => `<u style="--a:${a * 45}deg"></u>`)}</i><b>${n}</b><small>${t}</small></div>`)}</div>`,
      loop({ all, at, tl }) {
        const [a, b] = all('.reacts > div');
        const hit = (el, t, n) => { at(t, () => { el.classList.add('on'); el.querySelector('b').textContent = n + 1; }); at(5.2, () => { el.classList.remove('on'); el.querySelector('b').textContent = n; }); };
        hit(a, 1, 23); hit(b, 2.6, 11);
        tl.to({}, { duration: 0.8 });
      },
    },
    {
      look: 'p-plm yellow',
      html: `<div class="rows2">${map([['Push notification', 0], ['E-mail', 1]], ([n, on]) => `<div>${n}${toggle(on)}</div>`)}<div class="blue"><span>${icon('plus')}</span>Add a condition${icon('chev')}</div></div>`,
      loop({ all, at, tl }) {
        const t = all('.toggle');
        [[1.2, 0], [2.6, 1], [4.4, 1], [5.8, 0]].forEach(([s, i]) => at(s, () => t[i].classList.toggle('on')));
        tl.to({}, { duration: 0.6 });
      },
    },
    {
      look: 'p-plm',
      html: `<div class="rows2 tasks">${todo('Today I’m feeling…', `<span class="stack">${map([0, 1, 2, 3, 4], faces)}</span>`)}${todo('MonthlyMe check-in', '')}</div>`,
      loop({ all, at, tl }) {
        const t = all('.todo');
        t.forEach((el, i) => at(1.2 + i * 1.4, () => el.classList.add('on')));
        at(5.2, () => t.forEach((el) => el.classList.remove('on')));
        tl.to({}, { duration: 0.7 });
      },
    },
    {
      look: 'p-plm',
      html: `<div class="chat"><div class="b them">Which one do you like better?</div><div class="b you">The second one!</div><div class="b them dots"><i></i><i></i><i></i></div><div class="b them last">Great, thank you!</div></div>`,
      loop({ all, one, at, tl }) {
        const [, you, dots, last] = all('.b'), show = (el, on) => el.classList.toggle('off', !on);
        [you, dots, last].forEach((e) => show(e, 0)); show(you, 1);
        at(0.02, () => { show(you, 0); show(dots, 0); show(last, 0); });
        at(1, () => show(you, 1)); at(2.1, () => show(dots, 1)); at(3.9, () => { show(dots, 0); show(last, 1); });
        tl.to({}, { duration: 2.6 });
      },
    },
  ],

  indigo: [
    strip('p-ig sky', [
      ...RAMPS.map((r) => `<span class="part key">${scale(r)}</span>`),
    ], [
      ...LAYER.map(([i, n], k) => `<span class="part layer${k ? '' : ' on'}">${icon(i)}${n}</span>`), `<span class="part pill">${flag('#06c052', 'Green')}</span>`, `<span class="part pill">${flag('#f0a92e', 'Yellow')}</span>`, `<span class="part pill">${flag('#d9372b', 'Red')}</span>`,
      `<span class="part file">${icon('copy')}<span>Serasa<small>08/20/20</small></span></span>`, `<span class="part pick">${icon('cal')}10/03/2019</span>`, `<span class="part pick">2018/2019${icon('down')}</span>`, '<span class="part zoom"><b>+</b><b>−</b></span>',
    ]),
    {
      look: 'p-ig photo',
      html: `<div class="scan"><img src="/work/media/indigo-map.webp" alt="" draggable="false">${map(['chi', 'ndvi', 'ndwi'], (n, i) => `<img class="heat${i ? '' : ' on'}" src="/work/media/indigo-${n}.webp" alt="" draggable="false">`)}</div><div class="layers3">${map(LAYER, ([i, n], k) => `<span class="layer${k ? '' : ' on'}">${icon(i)}${n}</span>`)}</div><div class="keys">${map(RAMPS, (r, i) => `<div class="key${i ? '' : ' on'}">${scale(r)}</div>`)}</div>`,
      loop(k) { const h = k.all('.heat'), s = k.all('.keys .key'), t = k.all('.layer'); walk(k, 3, 2.4, (n) => { only(t, n); only(h, n); only(s, n); }); },
    },
    {
      look: 'p-ig',
      html: `<div class="card stage"><b>Growth stage</b><div class="track"><u></u>${map(STAGES, (_, i) => `<i${i ? '' : ' class="on"'}></i>`)}</div><div class="names">${map(STAGES, (s, i) => `<span${i ? '' : ' class="on"'}>${s}</span>`)}</div><div class="plant"><span>Harvesting</span><b>0%</b><div><u></u></div></div></div>`,
      loop({ all, one, at, tl }) {
        const dots = all('.track i'), names = all('.names span'), bar = one('.track u'), pc = one('.plant b'), fill = one('.plant u');
        const go = (n) => { bar.style.scale = `${n / 5} 1`; dots.forEach((d, i) => d.classList.toggle('on', i <= n)); names.forEach((d, i) => d.classList.toggle('on', i === n)); };
        [1, 2, 3, 4, 5].forEach((n) => at(n * 0.95, () => go(n)));
        at(4.75, () => { fill.style.scale = '1 1'; }); count(pc, 0, 100, tl, 4.75, (v) => `${Math.round(v)}%`, 1.1);
        at(7.4, () => { go(0); fill.style.scale = '0 1'; pc.textContent = '0%'; });
        tl.to({}, { duration: 0.6 });
      },
    },
    {
      look: 'p-ig',
      html: `<div class="card claims">${map([['#d9372b', 'Red', 'TJMT', '10/01/2020'], ['#06c052', 'Green', 'TJBA', '22/02/2020'], ['#f0a92e', 'Yellow', 'TJMT', '04/03/2020']], ([c, f, t, d], i) => `<div class="claim${i ? '' : ' on'}" style="top:${i * 47}px"><div class="top">R$ 1.000,00${flag(c, f)}${icon('down')}</div><div><p>Tribunal<span>${t}</span></p><p>Data<span>${d}</span></p></div></div>`)}</div>`,
      // Each row slides over the one above it, so the card never has to change its layout.
      loop(k) { const c = k.all('.claim'); const open = (n) => { only(c, n); c.forEach((e, i) => move(e, 0, i > n ? '66px' : 0)); }; open(0); walk(k, 3, 2.2, open); },
    },
    {
      look: 'p-ig green',
      html: `<div class="card health"><b>Crop Health Score</b><svg viewBox="0 -4 260 112"><path class="band" d="${smooth(crop(AVG, 6))}L${crop(AVG, -8).reverse().map((p) => p.join(' ')).join('L')}Z"/><path class="avg" d="${smooth(crop(AVG))}"/><path class="now" pathLength="1" d="${smooth(crop(NOW))}"/></svg><i class="cross"></i><i class="dot"></i><div class="legend"><span><u></u>2019/2020</span><b class="score">81</b></div></div>`,
      loop({ one, at, tl, anim }) {
        const s = one('.score'), pts = crop(NOW).slice(0, 11), path = [...Array(41).keys()].map((i) => { const x = i / 4, n = Math.min(Math.floor(x), 9), f = x - n, e = f * f * (3 - 2 * f); return [x * 26, lerp(pts[n][1], pts[n + 1][1], e)]; });
        const there = path.concat([...path].reverse().slice(1)), t = 8;
        const run = anim(one('.dot'), there.map(([x, y]) => ({ transform: `translate3d(${x}px, ${y}px, 0)` })), t);
        anim(one('.cross'), [0, 260, 0].map((x) => ({ transform: `translate3d(${x}px, 0, 0)` })), t);
        const show = () => { const p = run.effect.getComputedTiming().progress || 0, x = (p < 0.5 ? p * 2 : 2 - p * 2) * 10, n = Math.min(Math.floor(x), 9); s.textContent = Math.round(lerp(NOW[n], NOW[n + 1], x - n)); };
        for (let i = 1; i < 40; i++) at(i * 0.2, show);
        tl.to({}, { duration: 0.2 });
      },
    },
  ],

  pathcheck: [
    strip('p-pc lilac', [
      `<span class="part cta">Report positive test results${icon('chev')}</span>`, ...['home', 'sun', 'pulse', 'hand'].map((i) => `<span class="part bare">${icon(i)}</span>`), `<span class="part zip">${icon('search')}55415${icon('x')}</span>`, '<span class="part rt">0.94 ▾</span>', `<span class="part white">${icon('bell')}Set a Reminder</span>`,
    ], [
      '<span class="part seg2"><span class="on">Today</span><span>Over Time</span></span>', `<span class="part white">🙂 Good</span>`, `<span class="part white on">🤒 Not well</span>`, `<span class="part call">${icon('phone')}</span><span class="part call">${icon('car')}</span>`, `<span class="part white">${icon('plus')}Log symptoms</span>`, '<span class="part cta soft">Subscribe</span>',
    ]),
    {
      look: 'p-pc violet',
      html: `<div class="card power">${map([['Bluetooth', 0], ['Proximity Tracing', 1]], ([n]) => `<div class="on"><i>${icon('check')}</i><span><b>${n}</b><small><span>Disabled</span><span>Enabled</span></small></span></div>`)}</div>`,
      loop({ all, at, tl }) {
        const r = all('.power > div');
        at(0.6, () => r.forEach((e) => e.classList.remove('on')));
        r.forEach((e, i) => at(1.7 + i * 0.9, () => e.classList.add('on')));
        tl.to({}, { duration: 2.4 });
      },
    },
    {
      look: 'p-pc',
      html: `<div class="card how"><small>Check-in</small><b>How are you feeling today?</b><div>${map([['🙂', 'Good'], ['🤒', 'Not well']], ([e, n], i) => `<span${i ? '' : ' class="on"'}><em>${e}</em>${n}</span>`)}</div></div>`,
      loop(k) { const s = k.all('.how span'); walk(k, 2, 1.9, (n) => only(s, n)); },
    },
    {
      look: 'p-pc',
      html: `<div class="opts">${map(['Fever or chills', 'Cough', 'Loss of taste or smell'], (s) => `<div><i>${icon('check')}</i>${s}</div>`)}</div>`,
      loop({ all, at, tl }) {
        const o = all('.opts > div'), flip = (i) => () => o[i].classList.toggle('on');
        at(1, flip(1)); at(2.1, flip(2)); at(4.4, flip(1)); at(5.3, flip(2));
        tl.to({}, { duration: 0.6 });
      },
    },
    {
      look: 'p-pc indigo',
      html: `<div class="orgs">${org('#0c3b5e', 'H', 'Health Department', 'Government')}${org('#8a1f2b', 'U', 'State University', 'Education')}</div>`,
      loop({ all, at, tl }) {
        const o = all('.org');
        at(0.9, () => o[0].classList.add('on')); at(2, () => o[1].classList.add('on')); at(4, () => o[0].classList.remove('on')); at(4.7, () => o[1].classList.remove('on'));
        tl.to({}, { duration: 0.6 });
      },
    },
  ],

  ezcater: [
    strip('p-ez stone', [
      '<span class="part push">Compare Menus</span>', `<span class="part sel"><b>Locations: 3</b>${icon('down')}</span>`, used(3) + used(1) + used(2), '<span class="part tabs"><span class="on">All Channels</span><span>Marketplace</span><span>Relish</span></span>', '<span class="part note">You’re editing selected locations</span>', `<span class="part sel">${icon('search')}Find Locations</span>`,
    ], [
      '<span class="part input">8.75</span><span class="part input focus">9.50</span><span class="part input">--</span>', `<span class="part">${box(0)}${box(1)}</span>`, '<span class="part blue">+ Add New Items</span>', '<span class="part blue">$ Edit prices</span>', `<span class="part toast">${icon('check')}Now matches the catalog</span>`, `<span class="part sel"><b>Caterer Group: Riverside</b>${icon('down')}</span>`, '<span class="part note plain">You’re editing the full catalog</span>',
    ]),
    {
      look: 'p-ez blue',
      html: `<div class="card items">${map([['All-American Buffet', 3], ['Classic French Toast', 1], ['Breakfast Burrito', 2]], ([n, u]) => `<div data-u="${u}">${n}${used(3)}</div>`)}</div>`,
      loop({ all, at, tl }) {
        const r = all('.items > div');
        const set = (el, n) => { const u = el.querySelector('.used'); u.firstElementChild.textContent = `${n}/3`; u.classList.toggle('all', n === 3); };
        [1, 2].forEach((i) => at(0.8 + i * 0.25, () => set(r[i], +r[i].dataset.u)));
        at(3, () => set(r[1], 2)); at(3.7, () => set(r[1], 3)); at(4.6, () => set(r[2], 3));
        tl.to({}, { duration: 1 });
      },
    },
    {
      look: 'p-ez',
      html: `<div class="card prices"><div class="th"><span>Name</span><span>Price</span></div>${map([['Buffet w/ Fruit', '9.50'], ['French Toast', '8.95'], ['Breakfast Burrito', '9.25']], ([n, v]) => `<div class="r" data-v="${v}">${n}<i class="input">8.75</i></div>`)}<span class="push">Save</span></div>`,
      loop({ all, one, at, tl }) {
        const f = all('.r'), b = one('.push');
        f.forEach((r, i) => {
          const t = 0.8 + i * 0.95, el = r.lastElementChild, v = r.dataset.v;
          at(t, () => { el.classList.add('focus'); el.textContent = ''; });
          [...v].forEach((_, n) => at(t + 0.18 + n * 0.1, () => { el.textContent = v.slice(0, n + 1); }));
          at(t + 0.8, () => el.classList.remove('focus'));
        });
        at(3.9, () => b.classList.add('on')); at(4.1, () => b.classList.remove('on'));
        at(5.6, () => { f.forEach((r) => { r.lastElementChild.textContent = '8.75'; }); });
        tl.to({}, { duration: 0.5 });
      },
    },
    {
      look: 'p-ez',
      html: `<div class="card locs"><div class="sel"><b>Locations: All</b>${icon('down')}</div>${map(['Boston, Seaport', 'Cambridge, Kendall Sq', 'Quincy Center'], (l) => `<div class="r">${box(0)}${l}</div>`)}</div>`,
      loop({ all, one, at, tl }) {
        const c = all('.cbox'), l = one('.sel b');
        c.forEach((e, i) => at(0.8 + i * 0.8, () => { e.classList.add('on'); l.textContent = `Locations: ${i + 1}`; }));
        at(4.4, () => { c.forEach((e) => e.classList.remove('on')); l.textContent = 'Locations: All'; });
        tl.to({}, { duration: 0.5 });
      },
    },
    {
      look: 'p-ez ink',
      html: `<div class="card tally">${map([['Chicken Parmesan', '$9.00', 1], ['Turkey Sandwich', '$9.00'], ['Middle Eastern Chicken', '$9.00']], ([n, p, on]) => `<div class="r${on ? ' on' : ''}"><i class="mk">${icon('x')}${icon('check')}</i><span>${n}<small>${p}</small></span></div>`)}</div>`,
      loop({ all, at, tl }) {
        const [, a, b] = all('.r');
        at(1.1, () => a.classList.add('on')); at(2.1, () => b.classList.add('on')); at(4.4, () => { a.classList.remove('on'); b.classList.remove('on'); });
        tl.to({}, { duration: 0.5 });
      },
    },
  ],

  ritmo: [
    {
      look: 'strip p-rt paper',
      html: `<div class="page"><div><u class="beatbar"></u>${staff}</div></div>`,
      loop: playhead((i) => `${((sx(i) - sx(0)) / 30) * 100}%`),
    },
    {
      look: 'p-rt',
      html: `<div class="pads">${map(PADS, ([p, k]) => `<span>${p}<small>${k}</small><i>${p}<small>${k}</small></i></span>`)}</div>`,
      loop({ all, at, tl }) {
        const p = all('.pads span');
        BEAT.forEach((hits, i) => { at(0.02 + i * 0.3, () => hits.forEach((h) => p[h].classList.add('on'))); at(0.12 + i * 0.3, () => hits.forEach((h) => p[h].classList.remove('on'))); });
        tl.to({}, { duration: 0.18 });
      },
    },
    {
      look: 'p-rt cobalt',
      html: `<div class="card grid"><u class="beatbar"></u>${map([['SK', 'SK'], ['HH', 'H'], ['SN', 'S'], ['KK', 'K']], ([n, r]) => `<div><b>${n}</b>${cells(r)}</div>`)}</div>`,
      loop: playhead((i) => `${i * 30 + (i > 3 ? 6 : 0)}px`),
    },
    {
      look: 'p-rt',
      html: `<div class="card mixer">${map(CHANS, ([n, v]) => `<div><b>${v}</b><div class="fader"><i style="transform:scaleY(${v / 100})"></i><u style="transform:translate3d(0, ${-v * 1.28}px, 0)"></u></div><small>${n}</small></div>`)}</div>`,
      loop({ all, at, tl }) {
        const c = all('.mixer > div');
        const slide = (i, from, to, t) => {
          at(t, () => { const [bar, knob] = c[i].querySelector('.fader').children; bar.style.transform = `scaleY(${to / 100})`; knob.style.transform = `translate3d(0, ${-to * 1.28}px, 0)`; });
          count(c[i].firstElementChild, from, to, tl, t, (v) => Math.round(v), 0.9);
        };
        slide(0, 80, 46, 0.8); slide(2, 80, 96, 2); slide(3, 56, 72, 3.2);
        slide(0, 46, 80, 5); slide(2, 96, 80, 5.6); slide(3, 72, 56, 6.2);
        tl.to({}, { duration: 0.3 });
      },
    },
    {
      look: 'p-rt brick',
      html: `<div class="card transport"><span class="play">${PLAY}</span><span class="rec"><i></i></span><span class="down">${icon('minus')}</span><b>110</b><small>BPM</small><span class="up">${icon('plus')}</span></div>`,
      loop({ one, at, tl }) {
        const n = one('b'), up = one('.up'), down = one('.down');
        const press = (el, t, v) => { at(t, () => { el.classList.add('on'); n.textContent = v; }); at(t + 0.14, () => el.classList.remove('on')); };
        [111, 112, 113, 114, 115].forEach((v, i) => press(up, 0.9 + i * 0.34, v));
        [114, 113, 112, 111, 110].forEach((v, i) => press(down, 4 + i * 0.34, v));
        tl.to({}, { duration: 1 });
      },
    },
  ],

  northland: [
    strip('p-nl coral', [
      caps('Submit prayer request', 'sky'), label('Becky’s Blog', 'OCT 26'), star, caps('Read more', 'paper'), caps('Register »', 'sky'), label('Current Series', 'OCT 23'), star, caps('What is prayer?', 'paper'),
    ], [
      label('Daily Liturgy', 'OCT 27'), caps('Morning rising', 'big'), caps('Mark as read', 'paper'), star, label('Family Ministries', 'NOV 18'), caps('Game night', 'big'), star, caps('More »', 'paper'),
    ]),
    {
      look: 'p-nl',
      html: `<div class="cal"><div class="mon"><span>&lt;</span>November<span>&gt;</span></div><div class="days">${map([...'SMTWTFS'], (d) => `<b>${d}</b>`)}${map([30, 31, ...Array.from({ length: 19 }, (_, i) => i + 1)], (d, i) => `<span class="${i < 2 ? 'out' : ''}${[4, 9, 18].includes(d) ? ' has' : ''}${i > 1 && d === 4 ? ' on' : ''}">${d}</span>`)}</div></div>`,
      loop(k) { const d = k.all('.has'); walk(k, 3, 1.6, (n) => only(d, n)); },
    },
    {
      look: 'p-nl forest',
      html: `<div class="card lit"><i>${icon('check')}</i><small>OCT 27</small><b>Morning Rising</b><em>Psalm 106:1–8</em><p>Give thanks to the Lord, for he is good; his love endures forever.</p><span class="caps sky"><span>Mark as read</span><span>Read</span></span></div>`,
      loop({ one, at, tl }) {
        const c = one('.lit');
        at(1.6, () => c.classList.add('read')); at(4.6, () => c.classList.remove('read'));
        tl.to({}, { duration: 0.8 });
      },
    },
    {
      look: 'p-nl sky',
      html: `<div class="asks">${map(PRAY, ([n, d, p]) => `<div class="card ask"><i>${d}</i><b>${n}</b><p>${p}</p></div>`)}</div>`,
      loop(k) { const row = k.one('.asks'); walk(k, 3, 2.6, (n) => move(row, `${n * -316}px`)); },
    },
    {
      look: 'p-nl',
      html: `<div class="card bar5"><u></u>${map([['home', 'Home'], ['screen', 'Services'], ['book', 'Study'], ['leaf', 'Liturgy'], ['dots', 'More']], ([i, n], k) => `<span${k ? '' : ' class="on"'}>${icon(i)}${n}</span>`)}</div>`,
      loop(k) { const u = k.one('u'), s = k.all('.bar5 span'); walk(k, 5, 1.3, (n) => { only(s, n); move(u, `${n * 100}%`); }); },
    },
  ],

  filutowski: [
    strip('p-fe night', [
      '<span class="part menu">Lasik</span><span class="part menu">Cataract</span><span class="part menu on">Smile</span><span class="part menu">Eye care</span><span class="part menu">Physicians</span>', '<span class="part outline">Contact</span>', '<span class="part outline">Read</span>',
    ], [
      '<span class="part thin">Vision for Life</span>', '<span class="part dots5"><i></i><i></i><i class="on"></i><i></i><i></i></span>', '<span class="part thin">See the Beauty in Life Again</span>', `<span class="part disc">${PLAY}</span>`,
    ]),
    {
      look: 'p-fe iris',
      html: `<div class="feat"><small>Featured article</small><div class="heads">${map(['Imagine Life Without Corrective Lenses', 'See the Beauty in Life Again', 'The Newest Generation of Laser Vision'], (h, i) => `<b${i ? '' : ' class="on"'}>${h}</b>`)}</div><span class="outline">Read</span><div class="dots5"><i class="on"></i><i></i><i></i></div></div>`,
      loop(k) { const h = k.all('.heads b'), d = k.all('.dots5 i'); walk(k, 3, 2.8, (n) => { only(h, n); only(d, n); }); },
    },
    {
      look: 'p-fe',
      html: `<div class="goods"><b>Benefits of SMILE</b>${map(['Blade free', 'Quiet and odorless', 'Less invasive', 'All done with one laser'], (s) => `<span><i></i>${s}</span>`)}</div>`,
      loop({ all, at, tl }) {
        const s = all('.goods span');
        s.forEach((e, i) => at(0.7 + i * 0.7, () => e.classList.add('on')));
        at(5, () => s.forEach((e) => e.classList.remove('on')));
        tl.to({}, { duration: 0.5 });
      },
    },
  ],

  acclivity: [
    strip('p-ah navy', [
      `<span class="part badge">${mark}Patient matched</span>`, drop('Contract', 'All Contracts'), `<span class="part delta up">${arrow(1)}6%</span>`, `<span class="part delta">${arrow(0)}6%</span>`, `<span class="part white">${own('<path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>')}Export</span>`, drop('Time Period', '2023 - 06'),
    ], [
      '<span class="part keyl"><i></i>Rising Risk Population</span>', `<span class="part logo">${mark}</span>`, '<span class="part white">SAMPLE-1001<span class="cell">$1,284.50</span></span>', '<span class="part keyl teal"><i></i>Unplanned IP Hospitalizations</span>', drop('Payors', 'All Payors'), `<span class="part white">${icon('arrowL')}Back to Overview</span>`,
    ]),
    {
      look: 'p-ah navy',
      html: `<div class="dock"><div class="badge">${mark}<span>Patient matched</span></div></div>`,
      loop({ one, at, tl }) {
        const b = one('.badge');
        at(2.4, () => b.classList.add('away')); at(2.95, () => b.classList.remove('away'));
        tl.to({}, { duration: 1.2 });
      },
    },
    {
      look: 'p-ah',
      html: `<div class="stats">${map([['Avoidable ED Visits', 640, 1], ['Unplanned IP Hosp.', 410, 0]], ([n, v, up]) => `<div class="card"><small>${n}</small><span class="n">${v}</span><span class="delta${up ? ' up' : ''}">${arrow(up)}<span>6%</span></span></div>`)}</div>`,
      loop({ all, at, tl }) {
        const [a, b] = all('.n'), d = all('.delta > span'), f = (v) => Math.round(v);
        count(a, 640, 672, tl, 1, f); count(b, 410, 378, tl, 1.7, f); at(1.3, () => { d[0].textContent = '11%'; }); at(2, () => { d[1].textContent = '13%'; });
        count(a, 672, 640, tl, 4, f); count(b, 378, 410, tl, 4.3, f); at(4.4, () => { d[0].textContent = '6%'; }); at(4.7, () => { d[1].textContent = '6%'; });
        tl.to({}, { duration: 0.8 });
      },
    },
    {
      look: 'p-ah',
      html: `<div class="card visits"><b>ED Visits</b><u class="hl"></u>${map(VISITS, ([n, w, d]) => `<div class="r"><span>${n}<small>${w}</small></span><small>${d}</small></div>`)}</div>`,
      loop(k) { const hl = k.one('.hl'); walk(k, 3, 1.4, (n) => move(hl, 0, `${n * 100}%`)); },
    },
    {
      look: 'p-ah teal',
      html: `<div class="card risk"><b>Rising Risk Population</b><svg viewBox="0 0 278 120">${map([12, 44, 76, 108], (y) => `<path class="grid" d="M0 ${y}H278"/>`)}<path class="ln" d="${line(RISK.map((v, i) => [RX(i), RY(v)]))}"/>${map(RISK, (v, i) => `<circle cx="${RX(i)}" cy="${RY(v)}" r="4"/>`)}</svg><i class="cross"></i><i class="dot"></i><div class="tip"><i></i><span></span><b></b></div></div>`,
      loop(k) {
        const x = k.one('.cross'), d = k.one('.dot'), [m, v] = [k.one('.tip span'), k.one('.tip b')];
        const show = (i) => { move(x, `${RX(i)}px`); move(d, `${RX(i)}px`, `${RY(RISK[i])}px`); m.textContent = i < 3 ? `2022-${10 + i}` : `2023-0${i - 2}`; v.textContent = RISK[i].toLocaleString('en-US'); };
        show(0); walk(k, 12, 0.6, show);
      },
    },
  ],
};

class UiPieces extends HTMLElement {
  connectedCallback() {
    const name = this.getAttribute('name');
    if (!this.tiles) {
      this.innerHTML = map(SETS[name], (p) => `<div class="piece ${p.look}" aria-hidden="true"><div class="board">${p.html}</div></div>`);
      this.tiles = [...this.children].map((el, i) => {
        const tl = gsap.timeline({ repeat: -1, paused: true });
        const all = (s) => [...el.querySelectorAll(s)];
        const anims = [];
        const anim = (node, frames, s) => { const a = node.animate(frames, { duration: s * 1000, iterations: Infinity }); a.pause(); anims.push(a); return a; };
        SETS[name][i].loop({ all, one: (s) => el.querySelector(s), at: (t, fn) => tl.call(fn, null, t), tl, anim });
        return { el, tl, anims };
      });
      this.button = Object.assign(document.createElement('button'), { type: 'button', className: 'cover-play' });
      this.button.addEventListener('click', () => { this.wanted = !this.on; save(`pieces:${name}`, this.on ? 'play' : 'pause'); });
      this.append(this.button);
    }
    const kept = saved(`pieces:${name}`);
    this.wanted = kept ? kept === 'play' : !calm;
    // Only what is on screen moves.
    this.eye = new IntersectionObserver((list) => list.forEach((e) => { const t = this.tiles.find((x) => x.el === e.target); t.seen = e.isIntersecting; this.sync(t); }), { threshold: 0.35 });
    this.tiles.forEach((t) => this.eye.observe(t.el));
  }
  disconnectedCallback() { this.eye.disconnect(); this.tiles.forEach((t) => { t.seen = false; this.sync(t); }); }
  set wanted(on) {
    this.on = on;
    this.button.innerHTML = on ? ICON.pause : ICON.play;
    this.button.title = on ? 'Pause' : 'Play';
    this.button.setAttribute('aria-label', `${on ? 'Pause' : 'Play'} component animations`);
    this.tiles.forEach((t) => this.sync(t));
  }
  sync(t) {
    const go = !!(this.on && t.seen);
    t.tl.paused(!go);
    t.anims.forEach((a) => (go ? a.play() : a.pause()));
    t.el.classList.toggle('playing', go);
  }
  get wanted() { return this.on; }
}
customElements.define('ui-pieces', UiPieces);
