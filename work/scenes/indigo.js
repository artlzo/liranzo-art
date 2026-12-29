// Indigo Ag, Brazil Grower: field monitoring and Crop Health Score. Sample data.
import { icon, smooth, lerp } from './kit.js';

const wrap = (title, html) => `<div class="ig"><header><strong>indigo</strong><span>Brazil Grower</span><nav><b>Monitoring</b><b>Loan Information</b><b>Insights</b><b class="u">${icon('user')}User</b></nav></header><h1>${title}</h1><div class="card">${html}</div></div>`;

/* A drawn stand-in for satellite imagery. */
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const INK = ['#6f7a52', '#7d7a5a', '#8c7d63', '#5d6b48', '#96816b', '#6a7050', '#7f6f5c', '#59664a', '#a18c74', '#738059'];
const FW = 800, FH = 430;
let land = '';
for (let y = -200; y < 640; y += 62) for (let x = -160; x < 1000;) {
  const w = 50 + rnd() * 100;
  land += `<rect x="${x.toFixed(0)}" y="${y + (rnd() * 6 - 3).toFixed(0) * 1}" width="${w.toFixed(0)}" height="62" fill="${INK[Math.floor(rnd() * INK.length)]}"/>`;
  if (rnd() > 0.55) for (let i = 1; i < 6; i++) land += `<path d="M${x.toFixed(0)} ${y + i * 10}h${w.toFixed(0)}" stroke="#000" stroke-opacity=".07"/>`;
  x += w;
}
const wood = Array.from({ length: 15 }, () => { const x = rnd() * FW, y = rnd() * FH; return `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(18 + rnd() * 42).toFixed(0)}" ry="${(10 + rnd() * 22).toFixed(0)}" transform="rotate(${(rnd() * 90).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`; }).join('');
const FIELDS = [['#448', 'M236 244 372 292 338 384 200 332z', [62, 58, 71], 'Flowering'], ['#450', 'M414 150c22-10 40-4 58 14 18 12 40 6 62 8l-14-24 14-30 68 26-32 104-164-62z', [90, 88, 74], 'Full Vegetation'], ['#451', 'M420 268c18-8 34-12 58-14l74 26-24 74-106-42c-2-20-8-30-2-44z', [78, 81, 66], 'Full Vegetation']];
const map = `<h2>${icon('sat')}Fields</h2><div class="map"><svg viewBox="0 0 ${FW} ${FH}" preserveAspectRatio="xMidYMid slice"><defs>
<filter id="igw"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="26"/></filter>
<filter id="ign" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 -.12"/></filter>
<filter id="igb"><feGaussianBlur stdDeviation="16"/></filter><clipPath id="igc">${FIELDS.map((f) => `<path d="${f[1]}"/>`).join('')}</clipPath><clipPath id="igs"><rect class="sweep" width="0" height="${FH}"/></clipPath></defs>
<g class="land"><g transform="rotate(20 400 215)">${land}</g><g fill="#38442f" filter="url(#igw)">${wood}</g><path d="M-10 60C120 90 150 170 190 210s20 130 90 230" fill="none" stroke="#2f3d33" stroke-width="13" filter="url(#igw)"/><path d="M640-10 700 450M560 440 810 90" stroke="#b7a48c" stroke-width="3" fill="none"/><rect width="${FW}" height="${FH}" filter="url(#ign)"/></g>
<g clip-path="url(#igs)"><g clip-path="url(#igc)" class="heat"></g></g>${FIELDS.map((f, i) => `<path class="field" data-f="${i}" d="${f[1]}"/>`).join('')}</svg>
<div class="layers">${[['sat', 'Satellite'], ['leaf', 'CHI'], ['wave', 'NDVI'], ['drop', 'NDWI']].map(([i, n], k) => `<span data-l="${k}"${k ? '' : ' class="on"'}>${icon(i)}${n}</span>`).join('')}</div>
<p class="stamp">Image last updated 12/06/2019</p><div class="zoom"><b>+</b><b>−</b></div><div class="key"><span>Low</span><i></i><span>High</span></div>
<div class="tip"><b></b><p>Growth Stage: <span class="s"></span></p><p>Planted Area: <span>300 HAS</span></p><p><span class="l">Crop Health Score</span>: <span class="v"></span></p></div></div>`;
const RAMP = [null, ['#d9372b', '#f3a63b', '#f4e04d', '#58b54a', '#1d8a3c'], ['#a5522a', '#e3c06a', '#b7d968', '#4aa84a', '#0f5f33'], ['#e9d7a8', '#9fd6d2', '#4aa9d8', '#2470c0', '#123f8f']];
const NAMES = [null, 'Crop Health Score', 'NDVI', 'NDWI'];
const heat = (l) => { seed = 31 * l + 5; return `<rect width="${FW}" height="${FH}" fill="${RAMP[l][3]}"/><g filter="url(#igb)">${Array.from({ length: 30 }, () => `<circle cx="${(190 + rnd() * 430).toFixed(0)}" cy="${(110 + rnd() * 270).toFixed(0)}" r="${(16 + rnd() * 34).toFixed(0)}" fill="${RAMP[l][Math.floor(rnd() ** 0.6 * 5)]}"/>`).join('')}</g>`; };

async function runFields(t) {
  const tip = t.$('.tip');
  let layer = 1;
  await t.tween(1700, (e) => { t.$('.map svg').style.scale = 1.25 - 0.25 * e; });
  const point = async (i) => {
    const f = await t.move(`[data-f="${i}"]`, { ms: 620 });
    t.$$('.field').forEach((x) => x.classList.toggle('on', x === f));
    const [name, , v, stage] = FIELDS[i];
    tip.querySelector('b').textContent = `Matricula ${name}`;
    tip.querySelector('.s').textContent = stage;
    tip.querySelector('.l').textContent = NAMES[layer];
    tip.querySelector('.v').textContent = layer === 1 ? v[0] : (v[layer - 1] / 100).toFixed(2);
    const m = t.$('.map');
    tip.style.left = `${t.at[0] - m.offsetLeft - m.offsetParent.offsetLeft + 24}px`;
    tip.style.top = `${t.at[1] - m.offsetTop - m.offsetParent.offsetTop - 60}px`;
    tip.classList.add('up');
    await t.wait(1050);
  };
  await point(1);
  tip.classList.remove('up');
  for (const [l, f] of [[1, 0], [2, 2], [3, 1]]) {
    layer = l;
    const b = await t.tap(`[data-l="${l}"]`, { ms: 620 });
    t.$('.layers .on').classList.remove('on');
    b.classList.add('on');
    t.$('.heat').innerHTML = heat(l);
    t.$('.key').classList.add('up');
    t.$('.key i').style.background = `linear-gradient(90deg, ${RAMP[l].join()})`;
    await t.tween(850, (e) => t.$('.sweep').setAttribute('width', FW * e));
    await point(f);
    tip.classList.remove('up');
  }
  t.hide();
  t.$$('.field').forEach((x) => x.classList.remove('on'));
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
    tip.style.left = `${left + 18}px`;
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

export const fields = { desktop: { html: wrap('Report', map), run: runFields } };
export const health = { desktop: { html: wrap('Crop Health Score', chart), run: runHealth } };
