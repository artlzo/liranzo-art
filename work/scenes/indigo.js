// Indigo Ag: field monitoring, Crop Health Score, and the loan review tool. Sample data.
import { icon, smooth, lerp } from './kit.js';

const wrap = (title, html) => `<div class="ig"><header><strong>indigo</strong><span>Brazil Grower</span><nav><b>Monitoring</b><b>Loan Information</b><b>Insights</b><b class="u">${icon('user')}User</b></nav></header><h1>${title}</h1><div class="card">${html}</div></div>`;

/* Drawn stand-ins for satellite imagery, saved as images so phones don't redraw them. */
const FW = 800, FH = 430;
const pic = (n) => `<image href="/work/media/indigo-${n}.webp" width="${FW}" height="${FH}" preserveAspectRatio="none"/>`;
const FIELDS = [['#448', 'M236 244 372 292 338 384 200 332z', [62, 58, 71], 'Flowering'], ['#450', 'M414 150c22-10 40-4 58 14 18 12 40 6 62 8l-14-24 14-30 68 26-32 104-164-62z', [90, 88, 74], 'Full Vegetation'], ['#451', 'M420 268c18-8 34-12 58-14l74 26-24 74-106-42c-2-20-8-30-2-44z', [78, 81, 66], 'Full Vegetation']];
const map = `<h2>${icon('sat')}Fields</h2><div class="map"><svg viewBox="0 0 ${FW} ${FH}" preserveAspectRatio="xMidYMid slice"><defs><clipPath id="igc">${FIELDS.map((f) => `<path d="${f[1]}"/>`).join('')}</clipPath><clipPath id="igs"><rect class="sweep" width="0" height="${FH}"/></clipPath></defs>
${pic('land')}
<g clip-path="url(#igs)"><g clip-path="url(#igc)" class="heat">${[1, 2, 3].map((l) => pic(`heat${l}`)).join('')}</g></g>${FIELDS.map((f, i) => `<path class="field" data-f="${i}" d="${f[1]}"/>`).join('')}</svg>
<div class="layers">${[['sat', 'Satellite'], ['leaf', 'CHI'], ['wave', 'NDVI'], ['drop', 'NDWI']].map(([i, n], k) => `<span data-l="${k}"${k ? '' : ' class="on"'}>${icon(i)}${n}</span>`).join('')}</div>
<p class="stamp">Image last updated 12/06/2019</p><div class="zoom"><b>+</b><b>−</b></div><div class="key"><span>Low</span><i></i><span>High</span></div>
<div class="tip"><b></b><p>Growth Stage: <span class="s"></span></p><p>Planted Area: <span>300 HAS</span></p><p><span class="l">Crop Health Score</span>: <span class="v"></span></p></div></div>`;
const RAMP = [null, ['#d9372b', '#f3a63b', '#f4e04d', '#58b54a', '#1d8a3c'], ['#a5522a', '#e3c06a', '#b7d968', '#4aa84a', '#0f5f33'], ['#e9d7a8', '#9fd6d2', '#4aa9d8', '#2470c0', '#123f8f']];
const NAMES = [null, 'Crop Health Score', 'NDVI', 'NDWI'];

async function runFields(t) {
  const tip = t.$('.tip');
  let layer = 1;
  await t.animate(t.$('.map svg'), { scale: ['1.2', '1'] }, 1700);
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
    t.$$('.heat image').forEach((x, i) => { x.style.display = i === l - 1 ? '' : 'none'; });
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
export const health = { desktop: { html: wrap('Crop Health Score', chart), run: runHealth } };
