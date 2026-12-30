// Indigo Ag: field monitoring, Crop Health Score, and the loan review tool. Sample data.
import { icon, smooth, lerp } from './kit.js';

const wrap = (title, html) => `<div class="ig"><header><strong>indigo</strong><span>Brazil Grower</span><nav><b>Monitoring</b><b>Loan Information</b><b>Insights</b><b class="u">${icon('user')}User</b></nav></header><h1>${title}</h1><div class="card">${html}</div></div>`;

/* A real Sentinel-2 satellite image of farmland south of Rondonópolis, Brazil, from 19 May 2019.
   The three layers are calculated from its infrared bands. How they were made: work/README.md. */
const FIELDS = [
  ['#448', 'M245 182 256 183 276 192 291 199 294.5 206 293 218 278 255 273 281 270 288 254 276 241 269 233 263 226 260.5 219 260 197 259 196 247 209 231 222 212 235 194z', 240, [52, 59, 58], 'Flowering'],
  ['#449', 'M301 210 312 211 317 218 322 225 330 226 336 228 339 234 338.5 248 336.5 259 330 274 319 266 305 259 286 257 288 250 296 229 298 214z', 83, [41, 47, 54], 'Flowering'],
  ['#450', 'M418 52 463 46.5 471 63 482 145 464 147 454 157 445 165 427 169 406 170z', 283, [20, 23, 29], 'Harvested'],
  ['#451', 'M286 88 291 92 293 98 291.5 128 295 136 303 143 268 173 255 159 242 154 245 143 255 124 269 108 283 97z', 103, [70, 72, 60], 'Full Vegetation'],
  ['#452', 'M374 55.5 416 52 404.5 164 343.5 113z', 196, [32, 35, 23], 'Harvested'],
];
const img = (n, cls = '') => `<img class="${cls}" src="/work/media/indigo-${n}.webp" alt="" draggable="false">`;
const LAYERS = [
  ['sat', 'Satellite'],
  ['leaf', 'CHI', 'Crop Health Score', ['#74484f', '#ffa35f', '#ffffc0', '#6b9190', '#10681a'], ['#c8352e', 'Not planted or unhealthy'], ['#10681a', 'Healthy harvest']],
  ['wave', 'NDVI', 'NDVI', ['#c8352e', '#f1ae72', '#fdfcc6', '#b1d67d', '#40743f'], ['#c8352e', 'Not planted or unhealthy'], ['#40743f', 'Crop canopy greenness']],
  ['drop', 'NDWI', 'NDWI', ['#bb272d', '#eec1ab', '#f6f6f6', '#9fc6df', '#2f73b1'], ['#bb272d', 'Absence of water'], ['#2f73b1', 'Presence of water']],
];
const own = (d) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const map = `<h2>${own('<path d="M5 5h14l-4 7 4 7H5z"/><circle cx="5" cy="5" r="1.6" fill="#fff"/><circle cx="19" cy="5" r="1.6" fill="#fff"/><circle cx="19" cy="19" r="1.6" fill="#fff"/><circle cx="5" cy="19" r="1.6" fill="#fff"/>')}Fields</h2><div class="map"><div class="world">${img('map')}${['chi', 'ndvi', 'ndwi'].map((n) => img(n, 'heat')).join('')}<svg viewBox="0 0 620 334">${FIELDS.map((f, i) => `<path class="field" data-f="${i}" d="${f[1]}"/>`).join('')}</svg></div>
<div class="layers">${LAYERS.map(([i, n], k) => `<span data-l="${k}"${k ? '' : ' class="on"'}>${icon(i)}${n}</span>`).join('')}</div>
<p class="stamp">Image last updated 05/19/2019</p><div class="zoom"><b>+</b><b>−</b></div>
<div class="key"><i></i><p>${['<0.00', '0.225', '0.45', '0.675', '>0.90'].map((n) => `<span>${n}</span>`).join('')}</p><p class="sw"><span></span><span></span></p></div>
<div class="tip"><b></b><p>Growth Stage: <span class="s"></span></p><p>Planted Area: <span class="ha"></span></p><p><span class="l"></span>: <span class="v"></span></p></div></div>`;

const FAR = 'translate(0px, 0px) scale(1)', NEAR = 'translate(-216px, -330px) scale(1.9)';

async function runFields(t) {
  const tip = t.$('.tip'), m = t.$('.map'), world = t.$('.world'), key = t.$('.key'), heat = t.$$('.heat');
  let layer = 1;
  const point = async (i, opts) => {
    const f = await t.move(`[data-f="${i}"]`, { ms: 640, ...opts });
    t.$$('.field').forEach((x) => x.classList.toggle('on', x === f));
    const [name, , ha, v, stage] = FIELDS[i];
    tip.querySelector('b').textContent = `Matricula ${name}`;
    tip.querySelector('.s').textContent = stage;
    tip.querySelector('.ha').textContent = `${ha} HAS`;
    tip.querySelector('.l').textContent = LAYERS[layer][2];
    tip.querySelector('.v').textContent = layer === 1 ? v[0] : (v[layer - 1] / 100).toFixed(2);
    const x = t.at[0] - m.offsetLeft - m.offsetParent.offsetLeft, y = t.at[1] - m.offsetTop - m.offsetParent.offsetTop;
    tip.style.left = `${Math.min(x + 26, m.clientWidth - 226)}px`;
    tip.style.top = `${Math.max(12, Math.min(y - 62, m.clientHeight - 222))}px`;
    tip.classList.add('up');
    await t.wait(1150);
    tip.classList.remove('up');
  };
  const show = async (l) => {
    layer = l;
    const b = await t.tap(`[data-l="${l}"]`, { ms: 640 });
    t.$('.layers .on').classList.remove('on');
    b.classList.add('on');
    t.$$('.field').forEach((x) => x.classList.remove('on'));
    if (!l) {
      key.classList.remove('up');
      await Promise.all(heat.map((x) => t.animate(x, { opacity: [x.style.opacity || '0', '0'] }, 450, 'ease')));
      return;
    }
    const [, , , ramp, low, high] = LAYERS[l];
    key.querySelector('i').style.background = `linear-gradient(90deg, ${ramp.join()})`;
    [low, high].forEach(([c, n], i) => {
      const s = key.querySelectorAll('.sw span')[i];
      s.textContent = n;
      s.style.setProperty('--c', c);
    });
    key.classList.add('up');
    // The new layer wipes in over the last one, like a satellite pass.
    const on = heat[l - 1];
    heat.forEach((x) => { x.style.zIndex = x === on ? 2 : 1; });
    on.style.opacity = 1;
    await t.animate(on, { clipPath: ['inset(0 78% 0 22%)', 'inset(0 22% 0 22%)'] }, 1000, 'cubic-bezier(0.45, 0, 0.3, 1)');
    on.style.clipPath = 'none';
    heat.forEach((x) => { if (x !== on) x.style.opacity = 0; });
  };
  const zoom = async (n, from, to) => {
    t.$$('.field').forEach((x) => x.classList.remove('on'));
    await t.tap(`.zoom b:nth-child(${n})`, { ms: 640 });
    m.classList.toggle('near', n === 1);
    await t.animate(world, { transform: [from, to] }, 1300, 'cubic-bezier(0.5, 0, 0.1, 1)');
  };
  await t.wait(700);
  await show(1);
  await point(3);
  await point(2);
  await zoom(1, FAR, NEAR);
  await point(0, { dx: 0.62, dy: 0.42 });
  await show(2);
  await point(1);
  await show(3);
  await point(0, { dx: 0.4, dy: 0.7 });
  await zoom(2, NEAR, FAR);
  await show(0);
  t.hide();
}

// Growth stage: planting and harvest for the farm, next to the state and other growers.
const STEPS = ['Planted', 'Emergence', 'Full Vegetation', 'Flowering', 'Maturity', 'Harvest'];
const AREAS = [['Your area', 55, 'big'], ['State', 48, ''], ['Indigo Growers', 61, '']];
const growth = `<h2>${own('<path d="M12 21v-9M12 12c0-4-3-6-8-6 0 5 3 7 8 6zM12 10c0-4 3-6 8-6 0 5-3 7-8 6z"/>')}Growth stage</h2><div class="areas">${AREAS.map(([n, , c]) => `<section class="${c}"><h3>${n}</h3><div class="line"><u></u>${STEPS.map(() => '<i></i>').join('')}<em>${own('<path d="m7 12.5 3.5 3.5L17 9"/>')}</em><small></small></div><div class="bars"><p><b>Planting</b><strong>0%</strong><span><u></u></span></p><p><b>Harvesting</b><strong>0%</strong><span></span></p></div></section>`).join('')}</div>`;

async function runGrowth(t) {
  const areas = t.$$('.areas section').map((el, i) => ({ el, to: AREAS[i][1], line: el.querySelector('.line'), dots: [...el.querySelectorAll('.line i')] }));
  const stage = ({ line, dots }, x) => {
    const at = Math.round(x);
    line.style.setProperty('--x', x / 5);
    dots.forEach((d, i) => d.classList.toggle('on', i <= x + 0.02));
    line.querySelector('small').textContent = STEPS[at];
  };
  await t.tween(2600, (e) => areas.forEach((a) => {
    stage(a, 2 * e);
    a.el.querySelector('strong').textContent = `${Math.round(a.to * e)}%`;
    a.el.querySelector('.bars u').style.scale = `${(a.to / 100) * e} 1`;
  }));
  await t.wait(700);
  // Look ahead through the season, then come back to today.
  const big = areas[0];
  await t.move(big.dots[2], { ms: 700 });
  for (const i of [3, 4, 5]) {
    await t.move(big.dots[i], { ms: 520 });
    big.dots.forEach((d, k) => d.classList.toggle('look', k === i));
    big.line.querySelector('small').textContent = STEPS[i];
    big.line.style.setProperty('--l', i / 5);
    await t.wait(650);
  }
  big.dots.forEach((d) => d.classList.remove('look'));
  big.line.style.removeProperty('--l');
  stage(big, 2);
  t.hide();
}

const X = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], CW = 760, CH = 288;
const AVG = [74, 75, 71, 65, 61, 54, 47, 42, 41, 43, 47, 60, 75], NOW = [81, 87, 84, 74, 68, 59, 53, 49, 48, 50, 55], FIELD = [77, 82, 79, 69, 63, 55, 48, 44, 43, 46, 51];
const px = (i) => (i / 12) * CW, py = (v) => CH - ((v - 20) / 80) * CH;
const pt = (a, d = 0) => a.map((v, i) => [px(i), py(v + d)]);
const band = `${smooth(pt(AVG, 5))}L${pt(AVG, -7).reverse().map((p) => p.join(' ')).join('L')}Z`;
const chart = `<div class="filters">${[['Select State', 'Bahia'], ['Compare to', '2018/2019'], ['Select Field', 'Field 1'], ['Planting start', '10/03/2019'], ['Harvest started', '02/14/2020']].map(([a, b], i) => `<label>${a}<span>${i > 2 ? icon('cal') : ''}${b}${i < 3 ? icon('down') : ''}</span></label>`).join('')}</div>
<div class="graph"><svg viewBox="-40 -8 ${CW + 50} ${CH + 44}"><clipPath id="igw2"><rect class="wipe" x="0" y="-10" width="${CW}" height="310"/></clipPath>${[100, 80, 60, 40, 20].map((v) => `<path class="gl" d="M0 ${py(v)}H${CW}"/><text x="-12" y="${py(v) + 4}" text-anchor="end">${v}</text>`).join('')}${['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map((m, i) => `<text x="${px(i * 2)}" y="${CH + 26}" text-anchor="${i === 6 ? 'end' : 'middle'}">${m} ’19</text>`).join('')}
<g clip-path="url(#igw2)"><path d="${band}" fill="#dbe8f8"/><path class="ln avg" d="${smooth(pt(AVG))}"/><path class="ln fld" d="${smooth(pt(FIELD))}"/><path class="ln now" d="${smooth(pt(NOW))}"/></g><g class="cross"><path d="M0 0V${CH}"/><circle r="5" fill="#2f6bf2"/><circle r="5" fill="#f1c84c"/><circle r="5" fill="#f26a1b"/></g></svg>
<div class="tip"><b></b>${[['#f26a1b', '2019/2020'], ['#f1c84c', 'Field 1'], ['#2f6bf2', '10 year average']].map(([c, n]) => `<p><i style="background:${c}"></i>${n}<span></span></p>`).join('')}</div></div>
<div class="legend"><span><i style="background:#f26a1b"></i>2019/2020</span><span><i style="background:#f1c84c"></i>Field 1</span><span><i style="background:#2f6bf2"></i>10 year average</span><span><i style="background:#dbe8f8"></i>Normal range</span></div>`;
const at = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); const f = x - i; return lerp(a[i], a[i + 1], f * f * (3 - 2 * f)); };
const MONTH = ['April', 'May', 'June', 'July', 'August', 'September', 'October'];

async function runHealth(t) {
  t.$('.wipe').setAttribute('width', 0);
  await t.wait(300);
  await t.tween(1900, (e) => t.$('.wipe').setAttribute('width', CW * e));
  await t.wait(200);
  const svg = t.$('.graph svg'), tip = t.$('.tip'), cross = t.$('.cross'), [c1, c2, c3] = t.$$('.cross circle');
  const vals = t.$$('.tip span'), k = svg.clientWidth / (CW + 50);
  const show = (x) => {
    const a = at(AVG, x), f = at(FIELD, x), n = at(NOW, x);
    cross.setAttribute('transform', `translate(${px(x)} 0)`);
    c1.setAttribute('cy', py(a)); c2.setAttribute('cy', py(f)); c3.setAttribute('cy', py(n));
    [n, f, a].forEach((v, i) => { vals[i].textContent = Math.round(v); });
    tip.querySelector('b').textContent = `Soy, ${MONTH[Math.round(x / 2)]} 2019`;
    const left = (px(x) + 40) * k;
    tip.style.transform = `translateX(${left + 18}px)`;
  };
  await t.move(svg, { dx: (px(1) + 40) / (CW + 50), dy: 0.6, ms: 700 });
  const x0 = t.at[0];
  show(1);
  cross.classList.add('up'); tip.classList.add('up');
  await t.wait(500);
  let from = 1;
  for (const [to, ms] of [[7.5, 2600], [4, 1500]]) {
    const f = from;
    await t.tween(ms, (e) => { const x = lerp(f, to, e); show(x); t.at = [x0 + (px(x) - px(1)) * k, t.at[1]]; t.place(); });
    from = to;
    await t.wait(700);
  }
  cross.classList.remove('up'); tip.classList.remove('up');
  t.hide();
}

const STAGES = ['Background Check', 'Credit Analysis', 'Guarantee'];
const CHECKS = [['Environmental', 'Clear', 'No open cases on the property'], ['Credit bureau', 'Clear', 'One bank, no late payments'], ['Labor', 'Clear', 'Nothing found']];
const loansHtml = `<div class="ig loan"><header><strong>indigo</strong><span>Ag Finance Admin, Brazil</span><nav><b>Growers</b><b>Tools</b><b class="u">${icon('user')}User</b></nav></header><h1>Fazenda Boa Vista</h1><div class="tabs2"><b class="on">AgFinance</b><b>Profile</b><b>Requests</b><b>Documents</b></div>
<div class="cols"><ol>${STAGES.map((s, i) => `<li class="${i ? '' : 'here'}"><i><span>${i + 1}</span>${icon('check')}</i>${s}</li>`).join('')}</ol>
<div class="review"><div class="rh"><div><h2>Background Check</h2><p>Status: <span class="st"><i></i><span>In review</span></span></p></div><span class="dec">${icon('stamp')}Decision</span></div><div class="fold"><div class="verdict"><b>Decision</b><span class="st clear"><i></i><span>Clear</span></span><p class="say"></p><small>Just now</small></div></div>
<div class="rows">${CHECKS.map(([a, b, c]) => `<div class="rw"><h4>${a}</h4><p><span>Evaluation</span><em class="ev">Checking</em></p><p><span>Notes</span><em class="nt">${c}</em></p><span class="file">${icon('clip')}${a} report</span></div>`).join('')}</div></div>
<aside><h2>Quote Highlights</h2>${[['Contract value', 'R$ 1.250.000,00'], ['Contract area', '2.400 ha'], ['Crop', 'Soy'], ['Season', '2020/2021'], ['Products', 'Seeds, Fertilizer']].map(([a, b]) => `<p><b>${a}</b>${b}</p>`).join('')}</aside></div>
<div class="pop"><b>Decision</b><span class="opt" data-o="clear"><i></i>Clear</span><span class="opt"><i class="r"></i>Not clear</span><p class="field2"></p><span class="cta2">Submit</span></div></div>`;

async function runLoans(t) {
  await t.wait(800);
  for (const row of t.$$('.rw')) {
    await t.move(row.querySelector('.ev'), { ms: 480 });
    row.classList.add('ok');
    row.querySelector('.ev').textContent = 'Clear';
    await t.wait(420);
  }
  await t.tap('.dec', { ms: 620 });
  t.$('.pop').classList.add('up');
  await t.wait(350);
  (await t.tap('.pop .opt', { ms: 420 })).classList.add('on');
  t.$('.field2').classList.add('caret');
  await t.type(t.$('.field2'), 'All checks look good.', 42);
  t.$('.field2').classList.remove('caret');
  await t.tap('.cta2', { ms: 420 });
  t.$('.pop').classList.remove('up');
  t.hide();
  await t.wait(250);
  const st = t.$('.rh .st');
  st.classList.add('clear');
  st.querySelector('span').textContent = 'Clear';
  t.$('.say').textContent = 'All checks look good.';
  const fold = t.$('.fold');
  fold.style.height = `${fold.firstElementChild.offsetHeight + 28}px`;
  t.shift([t.$('.rows')], -fold.offsetHeight, 520);
  t.animate(fold, { opacity: [0, 1] }, 500, 'ease');
  await t.wait(500);
  const [a, b] = t.$$('ol li');
  a.classList.replace('here', 'done');
  await t.wait(450);
  b.classList.add('here');
  await t.wait(1300);
}

export const loans = { desktop: { html: loansHtml, run: runLoans } };
export const fields = { desktop: { html: wrap('Report', map), run: runFields } };
export const growthStage = { desktop: { html: wrap('Report', growth), run: runGrowth } };
export const health = { desktop: { html: wrap('Crop Health Score', chart), run: runHealth } };
