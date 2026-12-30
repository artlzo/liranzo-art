// Filutowski Eye Institute: Art's own page designs, scrolled and pointed at.
import { status } from './kit.js';

const IMG = '/work/media/filutowski-';
const homeHtml = `<div class="fe"><div class="page"><img src="${IMG}home.webp" alt=""><i class="hot nav n1"></i><i class="hot nav n2"></i><i class="hot nav n3"></i><i class="hot read"></i></div></div>`;
async function runHome(t) {
  await t.wait(800);
  const over = async (s, ms = 480, hold = 260) => { const e = await t.move(s, { ms }); e.classList.add('hov'); await t.wait(hold); return e; };
  for (const s of ['.n1', '.n2', '.n3']) (await over(s)).classList.remove('hov');
  await over('.read', 800, 750);
  await t.wait(200);
  t.$('.read').classList.remove('hov');
  await t.scroll('.page', 92, 900);
  await t.wait(1300);
  t.hide();
}

const smileHtml = `<div class="fe"><div class="page long"><img src="${IMG}smile.webp" alt=""><i class="ring"></i></div></div>`;
async function runSmile(t) {
  const max = t.$('.page').offsetHeight - 640;
  await t.wait(1000);
  await t.scroll('.page', 480, 1500);
  await t.wait(900);
  await t.scroll('.page', 860, 1200);
  await t.move('.ring', { ms: 700 });
  t.$('.ring').classList.add('hov');
  await t.wait(900);
  t.hide();
  for (const y of [1400, max]) { await t.scroll('.page', y, 1700); await t.wait(1000); }
}

const mobileHtml = `<div class="fe m">${status}<div class="barimg"><img src="${IMG}bar.webp" alt=""></div><div class="view"><div class="page"><div class="part"><img src="${IMG}m1.webp" alt=""><i class="hot read"></i></div><div class="part"><img src="${IMG}m2.webp" alt=""><i class="hot read two"></i></div></div></div><i class="homebar"></i></div>`;
async function runMobile(t) {
  await t.wait(900);
  await t.move('.read', { ms: 560 });
  await t.wait(400);
  await t.move('.part:nth-child(2)', { dx: 0.7, dy: 0.2, ms: 480 });
  const max = t.$('.page').offsetHeight - t.$('.view').offsetHeight;
  t.pointer.classList.add('down');
  t.glide([t.at[0], t.at[1] - max], 1100);
  await t.scroll('.page', max, 1100);
  t.pointer.classList.remove('down');
  await t.wait(700);
  const r = await t.tap('.two', { ms: 620 });
  r.classList.add('hov');
  await t.wait(700);
  t.hide();
  await t.scroll('.page', 0, 1100);
}

export const home = { desktop: { html: homeHtml, run: runHome }, mobile: { html: mobileHtml, run: runMobile } };
export const smile = { desktop: { html: smileHtml, run: runSmile } };
