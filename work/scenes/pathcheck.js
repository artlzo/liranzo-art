// PathCheck: daily check-in, self screener, places, test centers. Sample content.
import { icon, status, keyboard } from './kit.js';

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

const CENTERS = [['Riverside Urgent Care', '60 Hospital Road', '9am to 5pm', 150, 118], ['Northside Family Clinic', '214 Gore Street', '8am to 8pm', 258, 168], ['Drive-up Testing Site', '18 Morgan Avenue', '10am to 4pm', 318, 96]];
const pin = ([, , , x, y], i) => `<g class="pin" data-p="${i}" transform="translate(${x} ${y})"><path d="M0 0C-5-9-15-15-15-26a15 15 0 1 1 30 0C15-15 5-9 0 0z"/><circle cy="-26" r="5.500"/></g>`;
const town = `<svg class="town" viewBox="0 0 393 300" preserveAspectRatio="xMidYMid slice"><rect width="393" height="760" y="-60" fill="#e4e3e0"/><path d="M393 150C330 170 300 200 285 250S200 330 150 360 90 480 60 700H393z" fill="#7cc9ee"/><path d="M20 60h52l-10 44H12zM186 200l44-14 10 30-40 16zM338 20h40v36h-46z" fill="#b9dfa6"/><g stroke="#fff" fill="none" stroke-width="7"><path d="M-10 130 400 40M-10 210 300 150M-10 286 250 236M60-40 20 360M130-40 96 360M206-40 168 360M280-40 236 300M-10 60 200 20M20 360-20 600M96 360 60 600M168 360 110 600M-10 340 170 306M-10 400 140 372"/></g><g stroke="#fff" fill="none" stroke-width="3.500"><path d="M-10 96 330 24M-10 172 330 100M-10 250 280 196M96-40 58 360M168-40 132 360M244-40 204 330M320-40 290 180"/></g><path d="M120-40C180 30 250 60 300 110S380 180 420 190" fill="none" stroke="#f0c869" stroke-width="10"/><path d="M340-40C340 20 370 60 420 80" fill="none" stroke="#eda574" stroke-width="10"/></svg>`;
const testing = `<div class="find"><div class="bar">${icon('back')}<b>Find a test center</b><span>Cancel</span></div><div class="zip">${icon('search')}<p class="q"></p>${icon('x')}</div><div class="mapbox"><div class="pan">${town}<svg class="pins" viewBox="0 0 393 300" preserveAspectRatio="xMidYMid slice">${CENTERS.map(pin).join('')}</svg></div></div>
<div class="tray"><i class="grab"></i>${CENTERS.map(([n, a, h], i) => `<div class="ctr" data-c="${i}"><h2>${n}</h2><small>${a}</small><small>${h}</small><i class="call">${icon('phone')}</i></div>`).join('')}</div>
<div class="tray one away"><i class="grab"></i><h2>${CENTERS[1][0]}</h2><small>${CENTERS[1][1]}, ${CENTERS[1][2]}</small><p class="may">Restrictions may apply. Verify before you go.</p><div class="go"><span class="cta">${icon('phone')}</span><span class="cta soft">${icon('car')}</span></div></div>
<div class="dim"></div><div class="act away"><p>${icon('phone')}Call (555) 010-0764</p><p><b>Cancel</b></p></div>${keyboard}</div>`;

async function runTesting(t) {
  await t.wait(700);
  t.$('.q').classList.add('caret');
  await t.type(t.$('.q'), '55415', 90);
  await t.wait(250);
  t.$('.q').classList.remove('caret');
  t.$('.kb').classList.add('away');
  await t.wait(200);
  for (const p of t.$$('.pin')) { p.classList.add('on'); await t.wait(130); }
  await t.stagger('.ctr', 110);
  await t.wait(700);
  t.$$('.pin').forEach((p) => p.classList.remove('sel'));
  await t.tap('.pin[data-p="1"]', { dy: 0.4, ms: 700 });
  t.$('.pin[data-p="1"]').classList.add('sel');
  t.$('.tray').classList.add('away');
  t.animate(t.$('.pan'), { translate: ['0 0', '-52px 26px'], scale: ['1', '1.22'] }, 800);
  await t.wait(180);
  t.$('.one').classList.remove('away');
  await t.wait(1000);
  await t.tap('.go .cta', { ms: 560 });
  t.$('.dim').classList.add('on');
  t.$('.act').classList.remove('away');
  await t.wait(350);
  t.hide();
  await t.wait(1100);
}

export const tests = { mobile: { html: wrap(testing), run: runTesting } };
export const checkin = { mobile: { html: wrap(health), run: runCheckin } };
export const places = { mobile: { html: wrap(placesHtml), run: runPlaces } };
