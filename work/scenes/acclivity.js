// Acclivity Health: the Chrome extension next to a patient chart, and the Rising Risk dashboard. Sample data.
import { icon } from './kit.js';

export const mark = `<svg class="mark" viewBox="0 0 24.1 24.1" fill="currentColor"><path transform="translate(0.00 0.00)" d="M22.02 20.6C21.93 20.6 21.86 20.59 21.77 20.55C21.44 20.41 21.3 20.02 21.43 19.7C21.44 19.66 23.07 15.75 22.6 11.6C22.49 10.57 22.13 9.86 21.66 9.64C21.3 9.48 20.79 9.6 20.3 9.97C19.09 10.87 18.02 13.08 18.35 16.04L18.65 17.45C18.73 17.8 18.51 18.14 18.16 18.21C17.82 18.29 17.48 18.07 17.4 17.72C17.26 17.07 17.11 16.44 16.99 15.82C16.59 14.06 16.24 12.49 15.99 10.98C15.74 11.14 15.46 11.29 15.19 11.43C15.39 12.85 15.48 14.21 15.48 15.33L15.5 16.04C15.5 16.29 15.35 16.53 15.12 16.64C14.88 16.74 14.61 16.69 14.41 16.51C14.38 16.47 12.58 14.75 10.44 13.07C8.78 13.41 7.2 13.56 5.99 13.63C5.21 13.68 4.37 13.65 3.59 13.52C3.52 14.43 3.5 15.28 3.5 16.04C3.5 16.4 3.21 16.69 2.85 16.69C2.49 16.69 2.2 16.4 2.2 16.04C2.2 15.24 2.23 14.26 2.33 13.21C1.38 12.88 0.62 12.34 0.22 11.53C-0.16 10.73 -0.05 9.88 0.53 9.22C0.78 8.95 1.51 8.32 2.98 8.26C3.1 7.59 3.27 6.92 3.45 6.27C4.59 2.12 6.31 0 8.54 0C12.07 0 14.1 5.18 14.97 10.09C15.26 9.93 15.54 9.75 15.79 9.57C15.55 7.59 15.52 5.65 15.84 3.5C16.28 0.76 17.55 -0.09 18.53 0.02C19.76 0.14 20.47 1.67 20.32 3.86C20.16 6.43 19.11 8.54 17.19 10.13C17.28 10.73 17.38 11.34 17.49 11.96C17.98 10.53 18.78 9.51 19.56 8.93C20.43 8.28 21.39 8.12 22.2 8.46C22.86 8.75 23.71 9.5 23.93 11.45C24.43 15.93 22.71 20.02 22.64 20.19C22.51 20.46 22.28 20.6 22.02 20.6ZM12 12.69C12.85 13.37 13.6 14.04 14.18 14.55C14.14 13.81 14.09 12.94 13.96 12C13.33 12.29 12.65 12.5 12 12.69ZM3.68 12.27C4.41 12.4 5.19 12.41 5.88 12.36C7 12.29 8.05 12.18 9.03 12.01C7.85 11.18 6.67 10.44 5.7 10.09C5.08 9.86 4.52 9.73 4.05 9.64C3.88 10.51 3.77 11.4 3.68 12.27ZM2.72 9.59C2.11 9.66 1.69 9.86 1.47 10.11C1.24 10.37 1.2 10.66 1.36 10.98C1.56 11.38 1.94 11.69 2.42 11.91C2.51 11.14 2.6 10.37 2.72 9.59ZM4.28 8.37C4.83 8.46 5.44 8.63 6.15 8.88C7.53 9.39 9.19 10.49 10.73 11.69C11.86 11.43 12.87 11.09 13.78 10.71C13.54 9.28 13.2 7.76 12.71 6.32C12.07 4.44 10.7 1.29 8.54 1.29C6.44 1.29 5.06 4.6 4.28 8.37ZM18.36 1.29C18.06 1.29 17.4 1.98 17.13 3.7C16.88 5.4 16.84 6.96 16.99 8.55C18.22 7.27 18.91 5.67 19.03 3.77C19.14 2.08 18.67 1.32 18.38 1.29L18.36 1.29Z"/><path transform="translate(2.62 9.56)" d="M0.11 0.02C0.11 0.02 0.04 0.48 0 0.69C0.05 0.66 0.63 0.35 1.34 0.44C1.36 0.37 1.4 0.06 1.4 0.06C0.62 -0.05 0.11 0.02 0.11 0.02Z"/><path transform="translate(10.43 10.13)" d="M0 2.95L0.54 3.39C1.12 3.28 1.69 3.03 1.96 2.88C1.81 2.75 1.63 2.61 1.58 2.56C1.07 2.7 0.53 2.85 0 2.95ZM6.74 0C6.31 0.38 6.03 0.56 5.56 0.85L5.64 1.21C6.09 0.92 6.49 0.63 6.8 0.36L6.74 0Z"/></svg>`;
const info = '<svg class="info" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><circle cx="8" cy="8" r="6.8"/><path d="M8 7.600v3M8 5.200v.01"/></svg>';

/* The extension, over a made-up chart */
const visit = ([name, where, date]) => `<li class="rise"><p>${name}<small>${where}</small></p><time>${date}</time></li>`;
const card = (name, rows, foot) => `<section class="card rise"><h2>${name}${info}</h2><ul>${rows.map(visit).join('')}</ul><p class="foot">${foot}</p></section>`;
const panel = `<aside class="panel"><div class="logo">${mark}${icon('x')}</div><div class="who"><h1>Nora Winslow - 71, F</h1><p>3/9/1953<i></i>Paul Ashby, MD<i></i>Medicare</p></div>
<div class="list"><div class="slide">${card('ED Visits', [['Non-emergent visit', 'Lakeside Hospital - Seasonal Allergies', '7/18/2024'], ['Avoidable Visit', 'Northgate Hospital - Shortness of Breath', '4/27/2024'], ['Avoidable Visit', 'Northgate Hospital - Medication Refill', '1/9/2024']], '5 visits in the last 12 months')}
${card('Inpatient Visits', [['Unplanned Readmit 30 day', 'Lakeside Hospital - Heart Failure', '6/24/2024'], ['Planned Readmit 30 day', 'Northgate Hospital - Cardiac Rehab', '6/11/2024'], ['Planned IP Hosp', 'Northgate Hospital - Valve Repair', '5/30/2024']], '3 visits in the last 12 months')}</div></div></aside>`;
const box = (name, rows) => `<section><h3>${name}</h3>${rows.map(([a, b]) => `<p>${a}<span>${b}</span></p>`).join('')}</section>`;
const chart = `<div class="chart"><div class="side"><b>Chart</b>${['Summary', 'Visits', 'Results', 'Medications', 'Orders', 'Notes'].map((n, i) => `<span${i ? '' : ' class="on"'}>${n}</span>`).join('')}</div>
<div class="sheet"><header><em>NW</em><div><h1>Winslow, Nora</h1><p>71 y, F, DOB 3/9/1953</p></div></header>
<div class="cols"><div>${box('Problems', [['Heart failure', '2020'], ['Asthma', '2009'], ['High cholesterol', '2016'], ['Seasonal allergies', '2012']])}${box('Medications', [['Furosemide', '40 mg'], ['Carvedilol', '12.5 mg'], ['Rosuvastatin', '10 mg']])}</div>
<div>${box('Vitals', [['Blood pressure', '128/76'], ['Pulse', '72'], ['Temperature', '98.1 °F'], ['Weight', '148 lb']])}${box('Results', [['BNP', '310 pg/mL'], ['Potassium', '4.2 mmol/L'], ['Sodium', '139 mmol/L']])}</div></div></div></div>`;
const browser = `<div class="ah"><div class="cam"><div class="chrome"><div class="tabs"><i></i><i></i><i></i><span>Winslow, Nora - Chart${icon('x')}</span></div><div class="url">${icon('back')}${icon('chev')}<span>chart.example.com/patient</span><b>${mark}</b></div></div>
<div class="web">${chart}<div class="badge">${mark}Patient matched</div>${panel}</div></div></div>`;

const cam = (t, k, y = 0, ms = 1000) => t.animate(t.$('.cam'), { transform: [t.$('.cam').style.transform || 'none', `translateY(${-y}px) scale(${k})`] }, ms);
const PUSH = 'cubic-bezier(0.2, 0.9, 0.3, 1)';

async function runMatch(t) {
  const badge = t.$('.badge'), side = t.$('.panel');
  await t.wait(500);
  await t.animate(badge, { transform: ['translateX(130px)', 'none'] }, 620, PUSH);
  await t.wait(350);
  await cam(t, 1.6, 90, 1000);
  await t.wait(500);
  await t.tap(badge, { ms: 800 });
  t.$$('.panel .card, .panel li').forEach((el) => el.classList.add('pre'));
  t.hide();
  await Promise.all([t.animate(badge, { transform: ['none', 'translateX(130px)'] }, 320), t.animate(side, { transform: ['translateX(372px)', 'none'] }, 620, PUSH), cam(t, 1.2, 60, 900)]);
  await t.stagger('.panel .card, .panel li', 70);
  await t.wait(1900);
}

async function runPanel(t) {
  t.$('.badge').remove();
  t.$('.panel').style.transform = 'none';
  t.$('.cam').style.transform = 'translateY(-128px) scale(1.7)';
  await t.wait(1500);
  const rows = t.$$('.panel li');
  const read = async (i, ms) => { await t.move(rows[i], { dx: 0.62, ms }); rows[i].classList.add('hov'); await t.wait(560); rows[i].classList.remove('hov'); };
  await cam(t, 1.7, 290, 900);
  for (const i of [0, 1, 2]) await read(i, i ? 380 : 700);
  await t.scroll('.slide', 335, 1100);
  await t.wait(500);
  for (const i of [3, 4, 5]) await read(i, i > 3 ? 380 : 600);
  t.hide();
  await t.wait(500);
  await Promise.all([cam(t, 1, 0, 1200), t.scroll('.slide', 0, 1200)]);
  await t.wait(900);
}

/* Rising Risk dashboard */
const MONTHS = ['2022-10', '2022-11', '2022-12', ...Array.from({ length: 12 }, (_, i) => `2023-${String(i + 1).padStart(2, '0')}`)];
const X = (i) => 62 + i * 49.5, H = 180;
const plot = (id, name, top, series, trend) => {
  const Y = (v) => 14 + H - (v / top) * H;
  const lines = series.map(([label, color, data]) => `<path d="${data.map((v, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(v).toFixed(1)}`).join('')}" stroke="${color}"/>${data.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v).toFixed(1)}" r="4.500" stroke="${color}" data-i="${i}"/>`).join('')}`).join('');
  return `<section class="plot ${id}"><h2>${name}${info}</h2><svg viewBox="0 0 780 222" fill="none">${[0, 1, 2, 3, 4].map((i) => `<path class="${i ? 'grid' : 'axis'}" d="M34 ${14 + H - (i * H) / 4}H772"/><text x="26" y="${18 + H - (i * H) / 4}" text-anchor="end">${(top * i) / 4}</text>`).join('')}${MONTHS.map((m, i) => `<text x="${X(i)}" y="215" text-anchor="middle">${m}</text>`).join('')}<path class="cross" d="M0 14V194"/><g class="draw"><path class="trend" d="M${X(0)} ${Y(trend[0])}L${X(14)} ${Y(trend[1])}"/>${lines}</g></svg>
  <div class="tip">${series.map(([label, color, data]) => `<p><i style="background:${color}"></i>${label}<b data-v="${data.join()}">${data[0]}</b></p>`).join('')}</div>
  <p class="key">${series.map(([label, color]) => `<span><i style="background:${color}"></i>${label}</span>`).join('')}<span><i class="dash"></i>Trend</span></p></section>`;
};
const NAVY = '#003b71', TEAL = '#00bed6';
const up = '<svg class="arr" viewBox="0 0 12 12"><path d="M2 10 10 2M4 2h6v6"/></svg>', down = '<svg class="arr" viewBox="0 0 12 12"><path d="M10 2 2 10M2 4v6h6"/></svg>';
const stat = (name, value, dir, more = '', drill = true, pct = 6) => `<section class="stat"><h2>${name}</h2>${drill ? '<a>View drilldown</a>' : ''}<p>${value}${dir ? ` <em class="${dir}">${dir === 'up' ? up : down}${pct}%</em>` : ''}<small>${more}</small></p></section>`;
const n = (v) => `<span data-n="${v}">${v.toLocaleString('en-US')}</span>`;
const exp = `<span class="export"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7.500 10.500 12 15l4.500-4.500M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>Export</span>`;
const shell = (page) => `<div class="ah rr"><div class="cam"><div class="menu"><p class="brand">${mark}<b>Acclivity<small>HEALTH</small></b></p><span>${icon('home')}Overview</span></div><div class="view">${page}</div></div></div>`;
const overview = `<div class="page home"><header><h1>Rising Risk Dashboard</h1>${exp}</header><div class="scroll"><div class="filters">${[['Contract', 'All Contracts'], ['Practices', 'Select Practice'], ['Payors', 'All Payors'], ['Time Period', 'Select Time Period']].map(([a, b]) => `<p>${a}<span>${b}${icon('down')}</span></p>`).join('')}</div>
<div class="two">${stat('Total Assigned Beneficiaries', n(24800), '', '', false)}${stat('Rising Risk Population', n(9300), 'up', 'vs previous 5 quarters')}</div>
<div class="three">${stat('Avoidable ED Visits', `${n(640)} • $1.9M`, 'up')}${stat('Unplanned IP Hosp.', `${n(410)} • $2.6M`, 'down')}${stat('Professional Services', `${n(870)} • $1.2M`, 'up')}</div>
${plot('pop', 'Rising Risk Population', 8000, [['Rising Risk Population', NAVY, [6200, 6700, 5900, 6400, 5200, 5600, 6100, 4900, 5300, 4400, 4800, 3900, 4500, 3800, 3500]]], [6600, 3700])}
${plot('use', 'Utilization', 800, [['Avoidable ED Visits', NAVY, [240, 310, 280, 350, 300, 260, 370, 430, 580, 460, 390, 420, 350, 410, 380]], ['Unplanned IP Hospitalizations', TEAL, [390, 450, 480, 440, 520, 470, 540, 600, 720, 640, 560, 610, 530, 590, 570]]], [440, 620])}
${plot('pro', 'Professional Services', 8000, [['Professional Services', NAVY, [2600, 3100, 2900, 3400, 3000, 3700, 3500, 4200, 3900, 4600, 4100, 4800, 4400, 5100, 4900]]], [2700, 5000])}</div></div>`;
const PEOPLE = [['SAMPLE-1001', 'Dana', 'Whitlock', '06/02/23', '$1,284.50'], ['SAMPLE-1038', 'Milo', 'Prentice', '06/04/23', '$962.75'], ['SAMPLE-1075', 'Greta', 'Osborne', '06/06/23', '$3,410.20'], ['SAMPLE-1112', 'Felix', 'Marlowe', '06/09/23', '$2,075.00'], ['SAMPLE-1149', 'Ines', 'Calloway', '06/10/23', '$1,548.90'], ['SAMPLE-1186', 'Otis', 'Fairbanks', '06/13/23', '$4,102.35'], ['SAMPLE-1223', 'Vera', 'Langford', '06/16/23', '$895.60'], ['SAMPLE-1260', 'Hugo', 'Pemberton', '06/20/23', '$2,730.15'], ['SAMPLE-1297', 'Leona', 'Ashcroft', '06/22/23', '$1,966.40'], ['SAMPLE-1334', 'Silas', 'Hawthorne', '06/27/23', '$3,218.85']];
const details = `<div class="page detail"><header><p class="back">${icon('arrowL')}Back to Overview</p><h1>Avoidable ED Visits Details</h1>${exp}<dl>${[['Contract', 'ACO Reach'], ['Organization', 'All Organizations'], ['Payor', 'All Payors'], ['Time Period', '2023 - 06']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></header><div class="body"><div class="three">${[['Utilization Rate', '580'], ['Count', '640'], ['Cost', '$1.9M']].map(([a, b]) => `<section class="stat"><h2>${a}</h2><p>${b}</p></section>`).join('')}</div>
<div class="table"><p class="th">${['Member ID', 'First Name', 'Last Name', 'ED Visit Date', 'ED Total Cost'].map((c) => `<span>${c}</span>`).join('')}</p>${PEOPLE.map((r) => `<p class="rise">${r.map((c, i) => `<span>${i ? '' : icon('down')}${c}</span>`).join('')}</p>`).join('')}</div></div></div>`;

const wipe = (t, sel, ms = 1500) => t.animate(t.$(`${sel} .draw`), { clipPath: ['inset(-10px 100% -10px 0)', 'inset(-10px 0% -10px 0)'] }, ms, 'cubic-bezier(0.4, 0, 0.3, 1)');
const point = (t, sel, i) => {
  const p = t.$(sel), x = X(i);
  p.querySelector('.cross').setAttribute('transform', `translate(${x} 0)`);
  p.querySelector('.tip').style.translate = `${Math.min(x - 88, 560)}px 0`;
  p.querySelectorAll('.tip b').forEach((b) => { b.textContent = b.dataset.v.split(',')[i]; });
  p.querySelectorAll('circle').forEach((c) => c.classList.toggle('on', +c.dataset.i === i));
};

async function runRisk(t) {
  t.tween(1100, (e) => t.$$('[data-n]').forEach((el) => { el.textContent = Math.round(el.dataset.n * e).toLocaleString('en-US'); }));
  await wipe(t, '.pop');
  await t.wait(500);
  t.$('.use .draw').style.clipPath = 'inset(-10px 100% -10px 0)';
  await Promise.all([t.scroll('.scroll', 560, 1200), cam(t, 1.2, 0, 1200)]);
  await wipe(t, '.use');
  await t.wait(250);
  const use = t.$('.use');
  point(t, '.use', 3);
  await t.move('.use circle[data-i="3"]', { ms: 600 });
  use.classList.add('live');
  await t.wait(300);
  for (const i of [4, 5, 6, 7, 8]) {
    await t.move(`.use circle[data-i="${i}"]`, { ms: 260 });
    point(t, '.use', i);
    await t.wait(i === 8 ? 1700 : 160);
  }
  use.classList.remove('live');
  t.hide();
  await Promise.all([t.scroll('.scroll', 0, 1200), cam(t, 1, 0, 1200)]);
}

async function runDetails(t) {
  t.$('.home').style.zIndex = 1;
  await t.wait(1000);
  await t.tap('.three a', { ms: 800 });
  const home = t.$('.home'), page = t.$('.detail');
  t.hide();
  t.$$('.table .rise').forEach((el) => el.classList.add('pre'));
  home.style.zIndex = '';
  await Promise.all([t.animate(home, { opacity: [1, 0] }, 260, 'ease'), t.animate(page, { opacity: [0, 1], transform: ['translateX(48px)', 'none'] }, 560, PUSH), cam(t, 1.2, 0, 1000)]);
  await t.stagger('.table .rise', 55);
  await t.wait(500);
  const rows = t.$$('.table .rise');
  for (const i of [0, 1, 2, 3]) { await t.move(rows[i], { dx: 0.72, ms: i ? 260 : 700 }); rows[i].classList.add('hov'); await t.wait(330); rows[i].classList.remove('hov'); }
  await t.wait(300);
  await t.tap('.back', { ms: 800 });
  t.hide();
  await Promise.all([t.animate(page, { opacity: [1, 0], transform: ['none', 'translateX(48px)'] }, 320), t.animate(home, { opacity: [0, 1] }, 320, 'ease'), cam(t, 1, 0, 900)]);
}

export const match = { desktop: { html: browser, run: runMatch } };
export const visits = { desktop: { html: browser, run: runPanel } };
export const risk = { desktop: { html: shell(overview), run: runRisk } };
export const drilldown = { desktop: { html: shell(details + overview), run: runDetails } };

/* The older platform, for the before and after views. Redrawn from its public product screenshots. */
const oldBar = `<div class="obar">${mark}<strong>Acclivity<small>HEALTH</small></strong>${['Home', 'Referral', 'Profile', 'My Calendar', 'Care Coordinators', 'Report', 'QA Report', 'Analytics', 'Admin'].map((x) => `<span${x === 'Profile' ? ' class="on"' : ''}>${x}</span>`).join('')}<span class="end">Change Role</span><span>Logout</span></div>`;
const TCM = [68, 74, 52, 83, 57, 79, 71, 66, 97, 85, 80, 91], IP = [842, 811, 795, 868, 804, 853, 817, 790, 829, 806, 798, 774];
const MON = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const cells = (name, data) => `<tr><td>${name}</td>${data.map((v) => `<td>${v}</td>`).join('')}</tr>`;
const months = `<tr><th rowspan="2">Totals</th>${[3, 4, 1, 2].map((q, i) => `<th colspan="3">Qtr ${q} ${i < 2 ? 2020 : 2021}</th>`).join('')}</tr><tr>${MON.map((m, i) => `<th>${m}-${i < 6 ? 20 : 21}</th>`).join('')}</tr>`;
const pct = TCM.map((v, i) => `${Math.round((v / IP[i]) * 100)}%`);
const report = `<div class="old">${oldBar}<div class="otabs">${['Raw Data Summary', 'Organization List', 'Provider List', 'Advanced Analytics', 'HCC Report', 'Insight Report', 'PMPM Report', 'ACO Report', 'TCM Historical Report'].map((x, i) => `<span${i === 8 ? ' class="on"' : ''}>${x}</span>`).join('')}</div>
<p class="opick">GROUP : <i>All</i> Organization ID : <i>All Organization IDs Sum…</i> PCP : <i>None selected</i></p><h4>Contract :All<br>Group :All<br>Organization ID : All Organization IDs Summary</h4>
<h5>TCM Encounters</h5><div class="obars">${TCM.map((v, i) => `<p style="--v:${v}" class="${v > 95 ? 'hi' : v < 60 ? 'lo' : ''}"><b>${v}</b><i></i><span>${i < 6 ? 2020 : 2021}-${String(((i + 6) % 12) + 1).padStart(2, '0')}</span></p>`).join('')}</div>
<h5 class="plain">Summary</h5><table>${months}${cells('TCM Encounters', TCM)}${cells('IP Discharges', IP)}${cells('% Current', pct)}</table>
<h5 class="plain">Performance Summary</h5><p><em>Excel</em> <em>Print</em></p><table>${months.replace('Totals', 'Group')}${cells('** All Groups **', pct)}</table></div>`;

const kv = (a, b) => `<td>${a}</td><td class="n">${b}</td>`;
const HCC = [['I50.9', 'Heart failure, unspecified', 'HCC85', 'Congestive Heart Failure', '05/11/2021', '0.331'], ['J45.40', 'Moderate persistent asthma', 'HCC112', 'Chronic Lung Disorders', '03/29/2021', '0.219'], ['E78.5', 'High cholesterol, unspecified', '--', 'Not risk adjusted', '02/16/2021', '0.000'], ['I35.0', 'Aortic valve stenosis', 'HCC86', 'Valve and Rheumatic Heart Disease', '01/08/2021', '0.274']];
const appointment = `<div class="old">${oldBar}<div class="ghost"><i></i><p></p><p></p><p></p><p></p></div><div class="oshade"><div class="omodal"><h3>Schedule Appointment<span>×</span></h3><h4>Patient Name: <b>Winslow, Nora</b></h4>
<dl><dt>DOB:</dt><dd>03/09/1953</dd><dt>Appt Date:</dt><dd>06/22/2021 10:30 AM</dd><dt>Payor Name:</dt><dd>******</dd><dt>Scheduled PCP:</dt><dd>ASH******</dd><dt>Last PCP Visit:</dt><dd>******</dd><dt>AWV Status:</dt><dd>AWV Due 2021-10-04</dd></dl>
<table><tr class="bar"><th colspan="6">Patient Profile</th></tr><tr class="sub"><th colspan="2">Medical Costs<br>(Last 12 months)</th><th colspan="2">ER, IP &amp; OP Hospitalizations<br>(Last 12 months)</th><th colspan="2">Risk Score</th></tr>
<tr>${kv('Professional:', '$1,412.08')}${kv('ER Discharges:', 2)}${kv('Current HCC Comm Score:', '1.840')}</tr><tr>${kv('Institutional:', '$903.55')}${kv('Office Visits:', 6)}${kv('Probability of High Util:', '27%')}</tr><tr>${kv('Pharmacy:', '$518.20')}${kv('IP Hospitalizations:', 1)}${kv('Probability of Hosp Admit:', '35%')}</tr><tr class="sum">${kv('Total Expenses:', '$2,833.83')}${kv('Total Visits:', 9)}${kv('Probability of Hosp Readmit:', '4%')}</tr></table>
<table><tr class="bar"><th>Alerts &amp; Notifications</th></tr><tr><td>High Admit Risk | Fall Risk</td></tr><tr><td>Rx Compliance Issue - [Heart Failure]</td></tr></table>
<table><tr class="bar"><th colspan="6">HCC Summary - PLEASE ADDRESS AND RECODE ACCORDINGLY</th></tr><tr class="sub">${['DX Code:', 'Description', 'HCC', 'Description', 'Date', 'RAF Score'].map((x) => `<th>${x}</th>`).join('')}</tr>${HCC.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>
<table><tr class="bar"><th colspan="2">Suspected Condition: (Rx w/o ICD Code)</th></tr><tr><td>thyroid condition</td><td>deficiency anemia condition</td></tr></table><table><tr class="bar"><th colspan="2">Patient Utilization</th></tr><tr class="sub"><th>ER</th><th>InPatient</th></tr><tr><td>04/18/2021 - Northgate Hospital</td><td>02/09/2021 - Lakeside Hospital</td></tr><tr><td>01/27/2021 - Lakeside Hospital</td><td></td></tr></table></div></div></div>`;
export const reportBefore = { desktop: { html: report } };
export const historyBefore = { desktop: { html: appointment } };
export const historyAfter = { desktop: { html: browser.replace('class="ah"', 'class="ah open"') } };
