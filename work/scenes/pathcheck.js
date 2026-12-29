// PathCheck: daily check-in, self screener, places. Sample content.
import { icon, status } from './kit.js';

const tabs = (on) => `<nav class="tabs">${[['home', 'Home'], ['sun', 'Exposures'], ['pulse', 'My Health'], ['hand', 'Places']].map(([i, n], k) => `<span${k === on ? ' class="on"' : ''}>${icon(i)}${n}</span>`).join('')}</nav>`;
const wrap = (html) => `<div class="pc">${status}${html}<i class="homebar"></i></div>`;

const health = `<div class="home"><h1>My Health</h1><div class="seg2"><i></i><span>Today</span><span>Over Time</span></div>
<section class="box check"><i class="tick">${icon('check')}</i><small>Check-in</small><h2>How are you feeling today?</h2><div class="two"><span data-f="good"><em>🙂</em>Good</span><span data-f="bad"><em>🤒</em>Not well</span></div><p class="lnk">${icon('bell')}Set a Reminder</p></section>
<section class="box"><button class="cta" tabindex="-1">${icon('plus')}Log symptoms</button></section>
<section class="box"><small>Manage life in the pandemic</small><h2>How to care for yourself and others after an exposure</h2></section></div>${tabs(2)}
<div class="screener away"><div class="bar">${icon('arrowL')}<b>Self Screener</b>${icon('x')}</div><i class="prog"><b></b></i>
<div class="steps"><div class="step"><h1>Are you experiencing any of these symptoms?</h1><p>Select all that apply (or none).</p>${['Fever or chills', 'Cough', 'Loss of taste or smell', 'Muscle aches'].map((s) => `<div class="opt"><i>${icon('check')}</i>${s}</div>`).join('')}</div>
<div class="step"><h1>When did your symptoms start?</h1><p>Your best guess is fine.</p>${['Today', '2 to 4 days ago', '5 or more days ago'].map((s) => `<div class="opt one"><i>${icon('check')}</i>${s}</div>`).join('')}</div>
<div class="step end"><em>🤒</em><h1>Sorry you’re not feeling well.</h1><h1>Based on your answers, your symptoms may be related to COVID-19.</h1></div></div>
<button class="cta wide" tabindex="-1"><span>Next</span>${icon('chev')}</button><p class="lnk mid">Why are we asking this?</p></div>`;

async function runCheckin(t) {
  await t.stagger('.home .box', 120);
  await t.wait(700);
  await t.move('[data-f="good"]', { ms: 500 });
  const bad = await t.tap('[data-f="bad"]', { ms: 380 });
  bad.classList.add('on');
  t.$('.check').classList.add('done');
  await t.wait(650);
  t.$('.screener').classList.remove('away');
  t.$('.home').classList.add('behind');
  await t.wait(700);
  const bar = t.$('.prog b'), steps = t.$('.steps');
  bar.style.scale = '0.34 1';
  const [fever, cough, taste] = t.$$('.step:nth-child(1) .opt');
  for (const o of [cough, taste]) { (await t.tap(o, { dx: 0.4, ms: 480 })).classList.add('on'); await t.wait(180); }
  const next = async (i) => { await t.tap('.cta.wide', { ms: 480 }); steps.style.translate = `${-393 * i}px 0`; bar.style.scale = `${0.34 + 0.33 * i} 1`; await t.wait(700); };
  await next(1);
  (await t.tap('.step:nth-child(2) .opt:nth-of-type(2)', { dx: 0.4, ms: 480 })).classList.add('on');
  await t.wait(200);
  await next(2);
  t.$('.cta.wide span').textContent = 'Get my guidance';
  t.hide();
  await t.wait(900);
}

const place = (c, l, n, kind, on) => `<section class="box rise${on ? ' sub' : ''}"><i class="tick">${icon('check')}</i><i class="logo" style="background:${c}">${l}</i><h2>${n}</h2><small>${kind}</small><button class="cta" tabindex="-1">${on ? 'Subscribed' : 'Subscribe'}</button></section>`;
const placesHtml = `<div class="home"><h1>Places</h1><p class="sub-t">Get updates from the organizations around you.</p><div class="grid">
${place('#0c3b5e', 'mn', 'Minnesota Department of Health', 'Government', 1)}${place('#8a1f2b', 'M', 'University of Minnesota', 'Education')}${place('#22497d', 'C', 'Carleton College', 'Education')}${place('#2f6fd0', 'G', 'General Mills, Inc.', 'Workplace')}</div></div>${tabs(3)}
<div class="toast">${icon('check')}<span></span></div>`;

async function runPlaces(t) {
  await t.stagger('.grid .box', 110);
  await t.wait(600);
  for (const [i, name] of [[2, 'University of Minnesota'], [4, 'General Mills, Inc.']]) {
    const b = await t.tap(`.grid .box:nth-child(${i}) .cta`, { ms: 620 });
    b.textContent = 'Subscribed';
    b.closest('.box').classList.add('sub');
    t.$('.toast span').textContent = `You’ll get updates from ${name}`;
    t.$('.toast').classList.add('up');
    await t.wait(1500);
    t.$('.toast').classList.remove('up');
    await t.wait(300);
  }
  t.hide();
}

export const checkin = { mobile: { html: wrap(health), run: runCheckin } };
export const places = { mobile: { html: wrap(placesHtml), run: runPlaces } };
