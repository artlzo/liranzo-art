// Signal Advisors: client assets, investment account, sleeves, holdings. Sample data.
import { icon, status, money, lerp, line } from './kit.js';

const nav = `<header><strong>signal</strong><nav>${['Marketing', 'Case Design', 'New Business', 'Inforce', 'Finance'].map((n) => `<span${n === 'Inforce' ? ' class="on"' : ''}>${n}</span>`).join('')}</nav><div class="end">${icon('book')}${icon('bell')}<em>SA</em></div></header>`;
const top = `<div class="top">${status}<div class="bar">${icon('menu')}<strong>signal</strong>${icon('bell')}</div></div>`;
const desk = (page) => `<div class="sg">${nav}<div class="view"><div class="page">${page}</div></div></div>`;
const phone = (page) => `<div class="sg m">${top}<div class="view"><div class="page">${page}</div></div><i class="homebar"></i></div>`;

/* Assets */
const GLYPH = {
  a: '<svg viewBox="0 0 40 40"><path d="M11.500 13 20 21.500 28.500 13A12 12 0 1 1 11.500 13z" fill="#ee7138"/><path d="M14 10.500a9 9 0 0 1 12 0l-6 6.500z" fill="#f7a987"/></svg>',
  b: '<svg viewBox="0 0 40 40"><circle cx="20" cy="13" r="4.500" fill="#7fa9a1"/><path d="M20 18.500 30.500 30h-21z" fill="#2c6459"/></svg>',
  c: '<svg viewBox="0 0 40 40"><path d="M9 19.500a11 11 0 0 1 22 0z" fill="#43215c"/><circle cx="20" cy="26" r="4.500" fill="#977dab"/></svg>',
};
const asset = (g, id, role, kind, by, label, n) => `<li class="asset rise"><i class="g ${g}">${GLYPH[g]}</i>
  <p class="who"><small>${id}</small>Jesse Aminoff</p><p class="role"><small>Role(s)</small>${role}</p><p class="by"><small>${kind}</small>${by}</p><p class="val"><small>${label}</small><span data-n="${n}">${money(n)}</span></p></li>`;
const assets = `<div class="head"><p class="link">${icon('arrowL')}Back to contacts</p><h1>Jesse Aminoff</h1><p class="total">Total assets <b data-n="380000">$380,000.00</b></p></div>
<div class="body"><h2>Assets</h2><ul class="assets">
${asset('a', 'Account# ****1234', 'Primary Owner', 'Institution', 'Fidelity', 'Current Value', 180000)}
${asset('b', 'Policy# 98765432', 'Annuitant, Owner', 'Carrier/Product', 'Equitable • Life Plus 10', 'Premium', 80000)}
${asset('c', 'Policy# 98765433', 'Owner', 'Carrier/Product', 'National Life Group', 'Premium', 120000)}</ul></div>`;

const count = (t, sel, ms = 1100) => t.tween(ms, (e) => t.$$(sel).forEach((el) => { el.textContent = money(el.dataset.n * e); }));

async function runAssets(t) {
  t.$$('.assets .rise').forEach((el) => el.classList.add('pre'));
  count(t, '[data-n]');
  await t.stagger('.assets .rise', 130);
  await t.wait(900);
  const [a, b, c] = t.$$('.asset');
  for (const el of [c, b, a]) {
    await t.move(el, { dx: 0.62, ms: 520 });
    el.classList.add('hover');
    await t.wait(520);
    if (el !== a) el.classList.remove('hover');
  }
  await t.tap(a, { dx: 0.62, ms: 60 });
  const next = t.$('.page').cloneNode();
  next.innerHTML = account(t.device === 'phone');
  next.classList.add('enter');
  t.$('.view').append(next);
  t.hide();
  await t.wait(40);
  t.$('.page').classList.add('leave');
  next.classList.remove('enter');
  await t.tween(1300, (e) => t.$('.wipe').setAttribute('width', 1000 * e));
  await t.wait(900);
}

/* Investment account */
const series = (seed, from, to, bump) => {
  let r = seed, drift = 0;
  return Array.from({ length: 64 }, (_, i) => {
    r = (r * 16807) % 2147483647;
    drift = drift * 0.8 + (r / 2147483647 - 0.5) * bump;
    const x = i / 63;
    return i === 63 ? to : lerp(from, to, x) + Math.sin(x * 9 + seed) * bump * 0.9 + drift;
  });
};
const RANGES = {
  '1M': { data: series(11, 171200, 180000, 1900), axis: [168, 182], x: ['Feb 4', 'Feb 11', 'Feb 18', 'Feb 25', 'Mar 4'] },
  YTD: { data: series(29, 162000, 180000, 5200), axis: [150, 190], x: ['Jan 1', 'Jan 16', 'Feb 1', 'Feb 16', 'Mar 4'] },
  '1Y': { data: series(5, 124000, 180000, 11000), axis: [100, 200], x: ['Mar 4', 'Jun 4', 'Sep 4', 'Dec 4', 'Mar 4'] },
};
const W = 700, H = 170;
const pts = (data, [lo, hi]) => data.map((v, i) => [(i / 63) * W, H - ((v / 1000 - lo) / (hi - lo)) * H]);
const paths = (data, axis) => { const l = line(pts(data, axis)); return [l, `${l}L${W} ${H}L0 ${H}Z`]; };
const ticks = ([lo, hi]) => [0, 1, 2, 3, 4].map((i) => `<span>$${Math.round(hi - ((hi - lo) * i) / 4)}K</span>`).join('');
let uid = 0;
const account = (m) => {
  const id = `sg${++uid}`, r = RANGES['1M'], [l, a] = paths(r.data, r.axis);
  return `<div class="head"><p class="link">${icon('arrowL')}Back to contacts</p>
  <h1>Jesse Aminoff</h1><p class="acct">Account ****1234</p><button class="new" tabindex="-1">${icon('plus')}New Service Request</button>
  <dl><div><dt>Type</dt><dd>Traditional IRA</dd></div><div><dt>Institution</dt><dd>Fidelity</dd></div>${m ? '' : '<div><dt>Created On</dt><dd>Nov 17, 2021</dd></div><div><dt>Advisor</dt><dd>Johnny Cash</dd></div>'}</dl>
  <div class="stats"><p><b data-n="180000">$180,000.00</b>Account Value</p><p><b data-n="8208">$8,208.00</b>Year to Date Returns</p><p><b data-n="11552.15">$11,552.15</b>Unrealized G/L</p></div></div>
  <div class="body"><h2>Overview</h2><div class="card chart"><small>ACCOUNT VALUE</small><b class="big">$180,000.00</b>
  <div class="ranges">${['1M', '6M', 'YTD', '1Y', '5Y', 'MAX'].map((k, i) => `<span data-r="${k}"${i ? '' : ' class="on"'}>${k}</span>`).join('')}</div>
  <div class="plot"><div class="ys">${ticks(r.axis)}</div><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5b75ff" stop-opacity=".24"/><stop offset="1" stop-color="#5b75ff" stop-opacity=".02"/></linearGradient><clipPath id="${id}c"><rect class="wipe" x="0" y="-20" width="1000" height="220"/></clipPath></defs>
  ${[0, 1, 2, 3, 4].map((i) => `<path class="grid" d="M0 ${(H * i) / 4}H${W}"/>`).join('')}<g clip-path="url(#${id}c)"><path class="area" fill="url(#${id})" d="${a}"/><path class="stroke" d="${l}"/></g></svg>
  <i class="probe"><b></b></i></div><div class="xs">${r.x.map((x) => `<span>${x}</span>`).join('')}</div></div></div>`;
};

async function range(t, from, to) {
  const el = await t.tap(`[data-r="${to}"]`);
  t.$('.ranges .on').classList.remove('on');
  el.classList.add('on');
  const a = RANGES[from], b = RANGES[to];
  t.$('.xs').innerHTML = b.x.map((x) => `<span>${x}</span>`).join('');
  const ys = t.$$('.ys span');
  await t.tween(900, (e) => {
    const axis = [0, 1].map((i) => lerp(a.axis[i], b.axis[i], e));
    const [l, f] = paths(a.data.map((v, i) => lerp(v, b.data[i], e)), axis);
    t.$('.stroke').setAttribute('d', l);
    t.$('.area').setAttribute('d', f);
    ys.forEach((el, i) => { el.textContent = `$${Math.round(lerp(axis[1], axis[0], i / 4))}K`; });
  });
}

async function runAccount(t) {
  t.$('.wipe').setAttribute('width', 0);
  count(t, '[data-n]', 1200);
  await t.wait(350);
  const phone = t.device === 'phone';
  const drawn = t.tween(1500, (e) => t.$('.wipe').setAttribute('width', W * e + 4));
  await t.wait(700);
  await t.scroll('.page', phone ? 306 : 196, 1100);
  await drawn;
  await t.wait(300);
  await range(t, '1M', 'YTD');
  await t.wait(500);
  await range(t, 'YTD', '1Y');
  await t.wait(350);
  // Read values along the line.
  await t.move('.plot svg', { dx: 0.22, dy: 0.5 });
  const { data, axis } = RANGES['1Y'], probe = t.$('.probe'), box = t.$('.plot svg');
  const start = t.at[0], w = box.getBoundingClientRect().width / (t.screen.getBoundingClientRect().width / t.screen.offsetWidth);
  const line = pts(data, axis);
  probe.style.left = 'var(--y)';
  probe.classList.add('seen');
  await t.tween(2600, (e) => {
    const x = 0.22 + 0.62 * e, i = Math.floor(x * 63), f = x * 63 - i;
    const py = lerp(line[i][1], line[i + 1][1], f), value = lerp(data[i], data[i + 1], f);
    t.at = [start + 0.62 * e * w, t.at[1]];
    t.place();
    probe.style.transform = `translateX(${x * w}px)`;
    probe.style.setProperty('--top', `${(py / H) * 100}%`);
    probe.firstChild.textContent = money(value, 0);
    t.$('.big').textContent = money(value);
  });
  await t.wait(500);
  probe.classList.remove('seen');
  t.$('.big').textContent = money(180000);
  t.hide();
}

/* Sleeves */
const SLEEVES = [['Core Equity', 40, '#4054ad'], ['Fixed Income', 20, '#4a63d8'], ['Global Growth', 18, '#5b75ff'], ['Structured Notes', 12, '#97a6ff'], ['Cash', 10, '#b9c4ff']];
const R = 86, C = 2 * Math.PI * R;
let acc = 0;
const arcs = SLEEVES.map(([, w, c], i) => {
  const at = acc; acc += w;
  return `<circle data-i="${i}" r="${R}" cx="100" cy="100" stroke="${c}" stroke-dasharray="${(w / 100) * C - 3} ${C}" stroke-dashoffset="${(-at / 100) * C}"/>`;
}).join('');
const HOLD = [['VTSAX', 'Vanguard Total Stock Market Index', '24%', '$43,200.00'], ['VEMAX', 'Vanguard Emerging Markets Index', '18%', '$32,400.00'], ['VTMGX', 'Vanguard Developed Markets Index', '16%', '$28,800.00'], ['VENAX', 'Vanguard Energy Index', '12%', '$21,600.00']];
const sleeves = `<div class="body flat"><h2>Sleeves</h2><div class="card sleeves"><table><tr><th>SLEEVE</th><th>CURRENT WEIGHT</th><th>VALUE</th></tr>
${SLEEVES.map(([n, w, c], i) => `<tr class="row rise" data-i="${i}"><td><i style="background:${c}"></i>${n}</td><td>${w}%</td><td>${money(1800 * w, 0)}</td></tr>`).join('')}</table>
<div class="donut"><svg viewBox="0 0 200 200">${arcs}</svg><p><small>All Sleeves</small><b>$180,000</b><small class="pc"></small></p></div></div>
<h2 class="h">Holdings</h2><div class="card hold"><table><tr><th>SECURITY</th><th>WEIGHT</th><th>VALUE</th></tr>${HOLD.map(([a, b, c, d]) => `<tr><td><b>${a}</b><small>${b}</small></td><td>${c}</td><td>${d}</td></tr>`).join('')}</table></div></div>`;

async function runSleeves(t) {
  const svg = t.$('.donut svg'), text = t.$('.donut b'), [name, pc] = t.$$('.donut small');
  t.$$('.row').forEach((el) => el.classList.add('pre'));
  t.tween(1300, (e) => {
    svg.style.rotate = `${-90 - 120 * (1 - e)}deg`;
    svg.style.opacity = Math.min(1, e * 2);
    t.$$('.donut circle').forEach((c, i) => c.setAttribute('stroke-dasharray', `${Math.max(0, (SLEEVES[i][1] / 100) * C * e - 3)} ${C}`));
    text.textContent = money(180000 * e, 0);
  });
  await t.stagger('.row', 90);
  await t.wait(1000);
  let shown = 180000;
  const pick = (i) => {
    svg.classList.toggle('dim', i >= 0);
    t.$$('[data-i]').forEach((el) => el.classList.toggle('on', +el.dataset.i === i));
    name.textContent = i < 0 ? 'All Sleeves' : SLEEVES[i][0];
    pc.textContent = i < 0 ? '' : `${SLEEVES[i][1]}%`;
    const from = shown; shown = i < 0 ? 180000 : 1800 * SLEEVES[i][1];
    const to = shown;
    return t.tween(420, (e) => { text.textContent = money(lerp(from, to, e), 0); });
  };
  for (const i of [3, 2, 1, 0]) {
    await t.move(`.row[data-i="${i}"]`, { dx: 0.5, ms: 480 });
    await pick(i);
    await t.wait(550);
  }
  t.hide();
  await pick(-1);
  await t.wait(300);
  await t.scroll('.page', t.device === 'phone' ? 330 : 300, 1200);
}

/* Holdings */
const HOLDINGS = [['VTSAX', 'Vanguard Total Stock Market Index', 24, 361], ['VBTLX', 'Vanguard Total Bond Market Index', 20, 3724], ['VEMAX', 'Vanguard Emerging Markets Index', 18, 902], ['VTMGX', 'Vanguard Developed Markets Index', 16, 1843], ['VENAX', 'Vanguard Energy Index', 12, 356], ['Cash', 'FDIC', 10, 0]];
const HIGH = [['Cash & Equivalents', 18000], ['YTD Income', 2140.5], ['YTD Contributions', 6500], ['YTD Withdrawals', 1200]];
const sort = `<svg class="sort" viewBox="0 0 10 6"><path d="M0 0h10L5 6z" fill="currentColor"/></svg>`;
const holdings = `<div class="body flat"><h2>Highlights</h2><div class="highs">${HIGH.map(([n, v]) => `<p class="card"><b data-n="${v}">${money(v)}</b>${n}</p>`).join('')}</div>
<h2 class="h">Holdings</h2><div class="card grid4"><div class="hh"><span data-s="0">Security${sort}</span><span data-s="2" class="on">Weight${sort}</span><span data-s="3">Shares${sort}</span><span data-s="4">Value${sort}</span></div>
<div class="hb">${HOLDINGS.map(([a, b, w, n]) => `<div class="hr rise"><span><b>${a}</b><small>${b}</small></span><span>${w}%</span><span>${n ? n.toLocaleString('en-US') : '--'}</span><span>${money(1800 * w)}</span></div>`).join('')}</div></div></div>`;

async function runHoldings(t) {
  const phone = t.device === 'phone';
  count(t, '[data-n]', 1100);
  await t.stagger('.hr', 80);
  await t.wait(500);
  await t.scroll('.page', phone ? 150 : 112, 1000);
  const by = async (col, up) => {
    const head = await t.tap(`[data-s="${col}"]`, { ms: 620 });
    t.$('.hh .on').classList.remove('on');
    head.classList.add('on');
    head.classList.toggle('up', up);
    // Reorder, then slide every row from its old place to the new one.
    const body = t.$('.hb'), rows = t.$$('.hr'), was = new Map(rows.map((r) => [r, r.offsetTop]));
    const val = (r) => { const [a, , w, n] = HOLDINGS.find((x) => x[0] === r.querySelector('b').textContent); return col === 0 ? a : col === 3 ? n : w; };
    rows.sort((a, b) => (val(a) > val(b) ? 1 : -1) * (up ? 1 : -1)).forEach((r) => body.append(r));
    await Promise.all(rows.map((r) => t.shift([r], was.get(r) - r.offsetTop, 700)));
    await t.wait(700);
  };
  await by(0, true);
  await by(phone ? 4 : 3, false);
  if (!phone) await by(4, false);
  for (const r of t.$$('.hr').slice(0, 3).reverse()) {
    await t.move(r, { dx: 0.4, ms: 380 });
    r.classList.add('on');
    await t.wait(380);
    r.classList.remove('on');
  }
  t.hide();
}

const both = (page, run) => ({ desktop: { html: desk(page(false)), run }, mobile: { html: phone(page(true)), run } });
const assetsScene = both(() => assets, runAssets);
const accountScene = both(account, runAccount);
const sleevesScene = both(() => sleeves, runSleeves);
const holdingsScene = both(() => holdings, runHoldings);
export { assetsScene as assets, accountScene as account, sleevesScene as sleeves, holdingsScene as holdings };
