// Ritmo: the drum grid, pads and practice view of https://artlzo.github.io/ritmo/
import { icon, status } from './kit.js';

const STEPS = [...Array(16).keys()];
const PLAY = '<svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path class="tri" d="M7 5.500v13a1 1 0 0 0 1.500.900l11-6.500a1 1 0 0 0 0-1.800l-11-6.500a1 1 0 0 0-1.500.900z"/><path class="bars" d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>';

// The staff. Every possible note is drawn, and state decides which ones show.
const sx = (i) => 96 + Math.floor(i / 4) * 217 + (i % 4) * 53;
const HEAD = { H: 41, S: 65, K: 89 };
const FOUR = 'M13 0C11 7 6 13 0 17v2h9v3H6v2h14v-2h-4v-3h4v-2h-4V8l-6 6v3H4C10 12 14 7 15 0z';
const score = (cls = '') => `<svg class="score ${cls}" viewBox="0 -6 954 116"><rect class="now" width="26" height="82" y="30" rx="1"/>
${[47, 59, 71, 83, 95].map((y) => `<path class="staff" d="M0 ${y}H952"/>`).join('')}<path d="M15 59h7v24h-7zM26 59h7v24h-7z"/><path d="${FOUR}" transform="translate(50 47)"/><path d="${FOUR}" transform="translate(50 71)"/><path class="staff" d="M941 47v48"/><path d="M946 47h6v48h-6z"/>
${STEPS.map((i) => { const x = sx(i); return `<g class="step" data-s="${i}"><path class="stem" d="M${x + 7} 1V41"/><path class="n" data-n="H${i}" d="m${x - 5.5} ${HEAD.H - 5.5} 11 11m0-11-11 11"/>${['S', 'K'].map((r) => `<ellipse class="n" data-n="${r}${i}" cx="${x}" cy="${HEAD[r]}" rx="8" ry="5.400"/>`).join('')}</g>`; }).join('')}
${[0, 1, 2, 3].map((b) => `<g class="beam" data-b="${b}"><path d="M${sx(b * 4) + 6} 0h161v6h-161z"/><path class="b2" d="M${sx(b * 4) + 6} 10h161v6h-161z"/></g>`).join('')}</svg>`;

const COUNT = ['', 'e', '&amp;', 'a'];
const cells = (r) => STEPS.map((i) => `<i class="c ${r}" data-c="${r}${i}"${i % 4 === 0 && i ? ' style="margin-left:12px"' : ''}></i>`).join('');
const grid = `<div class="grid"><div class="names"><b>HH</b><b>SN</b><b>KK</b></div><div class="win"><div class="cols page"><div class="row count">${STEPS.map((i) => `<span${i % 4 === 0 && i ? ' style="margin-left:12px"' : ''}>${i % 4 ? COUNT[i % 4] : `<b>${i / 4 + 1}</b>`}</span>`).join('')}</div>${['H', 'S', 'K'].map((r) => `<div class="row">${cells(r)}</div>`).join('')}</div></div><span class="more">${icon('plus')}</span></div>`;
const PADS = { d: ['Rim W', 'Accent E', 'Hi tom R', 'Lo tom U', 'Crash I', 'Bell O', 'Ghost S', 'Snare D', 'Kick F', 'Hi-hat J', 'Open K', 'Ride L'], m: ['Lo tom U', 'Crash I', 'Bell O', 'Hi-hat J', 'Open K', 'Ride L', 'Rim W', 'Accent E', 'Hi tom R', 'Ghost S', 'Snare D', 'Kick F'] };
const pads = (k) => `<div class="pads"><p class="measure">Measure 1${icon('plus')}</p><div class="strip">${['H', 'S', 'K'].map((r) => STEPS.map((i) => `<i class="${r}" data-c="${r}${i}" style="left:${i * 6.25}%"></i>`).join('')).join('')}<u></u></div><div class="keys">${PADS[k].map((p) => `<span data-pad="${p.slice(-1)}">${p.slice(0, -2)}<small>${p.slice(-1)}</small></span>`).join('')}</div></div>`;

const bar = (on) => `<div class="bar">${icon('down')}<hr><b class="${on ? '' : 'on'}">Grid</b><b class="${on ? 'on' : ''}">Pads</b><hr>${icon('undo')}${icon('redo')}<hr class="wide"><b class="on">4/4</b><b class="on">1/16</b><s></s>${icon('trash')}</div>`;
const transport = `<span class="round play">${PLAY}</span><span class="round rec"><i></i></span><span class="bpm">${icon('minus')}<b>110</b><small>BPM</small><span class="up">${icon('plus')}</span></span>`;
const desktop = (panel, on) => `<div class="rt d"><header><strong>Ritmo</strong>${transport}<b class="tap">Tap</b><hr>${icon('metro')}${icon('sliders')}${icon('screen')}<s></s>${icon('shelf')}${icon('share')}${icon('gear')}</header><div class="sheet">${score()}</div><div class="panel">${bar(on)}${panel}</div></div>`;
const mobile = (panel, on) => `<div class="rt m">${status}<header><strong>Ritmo</strong><s></s>${icon('share')}${icon('gear')}</header><div class="sheet">${score()}</div><div class="panel">${bar(on)}${panel}<footer>${transport}<s></s>${icon('metro')}${icon('sliders')}${icon('dots')}</footer></div><i class="homebar"></i></div>`;

// Put a hit in the groove, on the grid and on the staff.
const REACH = { H: 41, S: 65, K: 89 };
function hit(t, id) {
  t.$(`.n[data-n="${id}"]`).classList.add('on');
  t.$(`[data-c="${id}"]`)?.classList.add('on');
  const i = +id.slice(1), step = t.$(`.step[data-s="${i}"]`);
  const low = Math.max(...[...step.querySelectorAll('.n.on')].map((n) => REACH[n.dataset.n[0]]));
  const stem = step.querySelector('.stem');
  stem.classList.add('on');
  stem.setAttribute('d', `M${sx(i) + 7} 1V${low}`);
  const beat = Math.floor(i / 4), used = STEPS.slice(beat * 4, beat * 4 + 4).filter((s) => t.$(`.step[data-s="${s}"] .stem`).classList.contains('on'));
  if (used.length > 1) {
    const beam = t.$(`.beam[data-b="${beat}"]`);
    beam.classList.add('on');
    const a = sx(used[0]) + 6, w = sx(used.at(-1)) - sx(used[0]) + 2;
    const [one, two] = beam.children;
    one.setAttribute('d', `M${a} 0h${w}v6h${-w}z`);
    two.setAttribute('d', `M${a} 10h${w}v6h${-w}z`);
    two.classList.toggle('on', used.some((s) => used.includes(s + 1)));
  }
}
const hats = (t, every = 1) => STEPS.filter((i) => i % every === 0).forEach((i) => hit(t, `H${i}`));

// Step through the measure in time, lighting the current column.
async function playback(t, bars, each) {
  const now = t.$('.now');
  now.classList.add('on');
  t.$('.play').classList.add('going');
  for (let n = 0; n < bars * 16; n++) {
    const i = n % 16;
    now.setAttribute('x', sx(i) - 13);
    t.$$('.c.at').forEach((c) => c.classList.remove('at'));
    t.$$(`.c[data-c$="${i}"]`).forEach((c) => +c.dataset.c.slice(1) === i && c.classList.add('at'));
    await t.wait(typeof each === 'function' ? each() : each);
  }
  t.$$('.c.at').forEach((c) => c.classList.remove('at'));
  now.classList.remove('on');
  t.$('.play').classList.remove('going');
}

async function write(t) {
  const phone = !!t.$('.m');
  hats(t);
  await t.wait(900);
  const add = async (id) => { await t.tap(`.c[data-c="${id}"]`, { ms: phone ? 380 : 340 }); hit(t, id); await t.wait(130); };
  for (const id of ['K0', 'K3', 'S4']) await add(id);
  if (phone) {
    const win = t.$('.win'), shift = 332;
    await t.move(win, { dx: 0.9, dy: 0.5, ms: 380 });
    t.pointer.classList.add('down');
    t.glide([t.at[0] - 230, t.at[1]], 620);
    await t.animate(t.$('.cols'), { translate: ['0 0', `-${shift}px 0`] }, 760);
    t.pointer.classList.remove('down');
  }
  for (const id of ['K8', 'K10', 'S12']) await add(id);
  await t.wait(250);
  await t.tap('.play', { ms: 520 });
  t.hide();
  await playback(t, 2, 136);
}

// 1e&a counts for each pad that gets hit while recording.
const TAKE = [['J', 'H', [0, 2, 4, 6, 8, 10, 12, 14]], ['F', 'K', [0, 7, 8, 10]], ['D', 'S', [4, 12]]];
async function record(t) {
  await t.wait(700);
  await t.tap('.rec', { ms: 560 });
  t.hide();
  t.$('.rec').classList.add('going');
  await t.wait(350);
  const strip = t.$('.strip'), head = t.$('.strip u'), step = 210;
  t.animate(head, { translate: ['0 0', `${strip.offsetWidth}px 0`] }, step * 16, 'linear');
  for (const i of STEPS) {
    for (const [key, row, at] of TAKE) {
      if (!at.includes(i)) continue;
      const pad = t.$(`[data-pad="${key}"]`);
      pad.classList.add('hit');
      t.wait(130).then(() => pad.classList.remove('hit'));
      hit(t, `${row}${i}`);
    }
    await t.wait(step);
  }
  t.$('.rec').classList.remove('going');
  await t.wait(250);
  head.style.translate = '0 0';
  await t.tap('.play', { ms: 520 });
  t.hide();
  t.animate(head, { translate: ['0 0', `${strip.offsetWidth}px 0`] }, 136 * 16, 'linear');
  await playback(t, 1, 136);
}

const kbd = (k, c = '') => `<kbd class="${c}">${k}</kbd>`;
const practiceHtml = `<div class="rt d big"><div class="top"><b>Untitled groove</b><s></s>${kbd('Space', 'space')}Play / pause${kbd('↑', 'faster')}${kbd('↓')}Tempo${kbd('←')}${kbd('→')}Start point${icon('sliders')}${icon('x')}</div>${score('wide')}<div class="float">${transport.replace(/<span class="round rec">.*?<\/i><\/span>/, '<hr>')}<b class="tap">Tap</b></div></div>`;
async function rehearse(t) {
  hats(t);
  for (const id of ['K0', 'K1', 'K3', 'S4', 'S8', 'K8', 'S12']) hit(t, id);
  await t.wait(900);
  const key = async (s) => { const k = t.$(s); k.classList.add('hit'); await t.wait(120); k.classList.remove('hit'); };
  key('.space');
  let bpm = 110;
  const run = playback(t, 3, () => 15000 / bpm);
  await t.wait(1900);
  for (let i = 0; i < 6; i++) {
    key('.faster');
    bpm += 5;
    t.$('.bpm b').textContent = bpm;
    await t.wait(300);
  }
  await run;
}

export const groove = { desktop: { html: desktop(grid, 0), run: write }, mobile: { html: mobile(grid, 0), run: write } };
export const take = { desktop: { html: desktop(pads('d'), 1), run: record }, mobile: { html: mobile(pads('m'), 1), run: record } };
export const practice = { desktop: { html: practiceHtml, run: rehearse } };
