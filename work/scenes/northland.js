// Northland Church: home, events, prayer, and the iOS app. Names and requests are samples.
import { icon, status } from './kit.js';

const IMG = '/work/media/northland-';
const logo = `<img class="logo" src="${IMG}logo.webp" alt="">`;
const label = (a, b) => `<p class="label"><b>${a}</b><span>${b}</span></p>`;
const more = (t, c = '') => `<span class="more ${c}">${t}</span>`;
const NEWS = [['Becky’s Blog', 'OCT 26', 'Finding quiet in a busy week', 'Three small habits that make room for rest, even when the calendar is full.'], ['Article', 'OCT 24', 'Serving close to home', 'How neighbors are pitching in this fall, and where you can join them.']];

const homeHtml = `<div class="nl home"><aside>${logo}${[['Respond to God', 'pray', 'read the Bible'], ['Resources &amp; Media', 'articles', 'services'], ['Connect @ Northland', 'calendar', 'ministries']].map(([h, ...l]) => `<div><h4>${h}</h4>${l.map((x) => `<p data-l="${x.split(' ')[0]}">${x}</p>`).join('')}${more('More »')}</div>`).join('')}<ul>${['About', 'Give', 'Need Help', 'New to Northland »', 'New to God »'].map((x) => `<li>${x}</li>`).join('')}</ul></aside>
<div class="main"><div class="page"><div class="hero"><img src="${IMG}hero.webp" alt=""><i class="playbtn"></i></div><section class="news"><h2>News</h2><div>${NEWS.map(([a, b, h, p]) => `<article>${label(a, b)}<h3>${h}</h3><p>${p}</p>${more('Read more')}</article>`).join('')}</div></section>
<div class="lit">${label('Daily Liturgy', 'Oct 27')}<h3>Morning<br>Rising</h3><hr><b class="ref">Psalm 106:1–8 NIV</b><p>Praise the Lord.<br>Give thanks to the Lord, for he is good; his love endures forever.</p>${more('Read more', 'r')}</div></div></div></div>`;

async function runHome(t) {
  await t.wait(700);
  for (const l of ['pray', 'articles', 'calendar']) {
    const e = await t.move(`[data-l="${l}"]`, { dx: 0.15, ms: 460 });
    e.classList.add('hov');
    await t.wait(260);
    e.classList.remove('hov');
  }
  await t.move('.playbtn', { ms: 760 });
  t.$('.playbtn').classList.add('hov');
  await t.wait(650);
  t.$('.playbtn').classList.remove('hov');
  await t.scroll('.main .page', 300, 1500);
  await t.wait(400);
  for (const n of [1, 2]) {
    await t.move(`article:nth-child(${n}) .more`, { ms: 600 });
    t.$(`article:nth-child(${n})`).classList.add('hov');
    await t.wait(600);
    t.$(`article:nth-child(${n})`).classList.remove('hov');
  }
  t.hide();
}

const top = `<header>${logo}<b>Respond to God</b><b>Resources &amp; Media</b><b>Connect @ Northland</b>${icon('menu')}<i class="find">${icon('search')}</i></header>`;
const EVENTS = {
  all: [['Family Ministries', 'NOV 18', 'games', 'Game Night', '6:00 pm to 8:30 pm', 'Come out, play and connect. Board games, video games or sports. You choose.', 'The Rink'], ['Children’s Ministries', 'NOV 4', 'festival', 'Family Fall Festival', '6:00 pm', 'An outdoor event for the entire family, and one of our highlights of the year.', 'Northland at Longwood']],
  4: [['Children’s Ministries', 'NOV 4', 'festival', 'Family Fall Festival', '6:00 pm to 9:00 pm', 'An outdoor event for the entire family, and one of our highlights of the year.', 'Northland at Longwood']],
  18: [['Family Ministries', 'NOV 18', 'games', 'Game Night', '6:00 pm to 8:30 pm', 'Come out, play and connect. Board games, video games or sports. You choose.', 'The Rink']],
};
const event = ([k, d, img, n, h, p, l]) => `<article class="ev">${label(k, d)}<img src="${IMG}${img}.webp" alt=""><h3>${n}</h3><b class="hr">${h}</b><p>${p}</p><p><em>Location</em> ${l}</p>${more('Learn more', 'r')}</article>`;
const days = [[30, 0], [31, 0], ...Array.from({ length: 30 }, (_, i) => [i + 1, 1]), [1, 0], [2, 0], [3, 0]];
const calendar = `<div class="cal"><p class="mon"><span>&lt;</span>November<span>&gt;</span></p><div>${[...'SMTWTFS'].map((d) => `<b>${d}</b>`).join('')}${days.map(([d, on]) => `<span class="${on ? (EVENTS[d] ? 'has' : '') : 'out'}"${on ? ` data-d="${d}"` : ''}>${d}</span>`).join('')}</div></div>`;
const eventsHtml = `<div class="nl">${top}<div class="wrap"><h1>Featured Events</h1><div class="cols"><div class="evs">${EVENTS.all.map(event).join('')}</div>${calendar}</div></div>
<div class="detail"><h1>Game Night</h1><div class="card"><img src="${IMG}games.webp" alt=""><div><em>Date &amp; time</em><p>Friday<br>November 18<br>6:00 pm to 8:30 pm</p><em>Location</em><p>The Rink</p></div><span class="reg">Register »</span></div></div></div>`;

async function runEvents(t) {
  await t.stagger('.ev', 130);
  await t.wait(500);
  const pickDay = async (d) => {
    const c = await t.tap(`[data-d="${d}"]`, { ms: 640 });
    t.$('.cal .on')?.classList.remove('on');
    c.classList.add('on');
    const box = t.$('.evs');
    await t.animate(box, { opacity: [1, 0], translate: ['0 0', '0 8px'] }, 180, 'ease');
    box.innerHTML = EVENTS[d].map(event).join('');
    await t.animate(box, { opacity: [0, 1], translate: ['0 14px', '0 0'] }, 420, 'cubic-bezier(0.2, 0.9, 0.3, 1)');
    await t.wait(420);
  };
  await pickDay(4);
  await pickDay(18);
  await t.move('.ev .more', { ms: 620 });
  t.$('.ev').classList.add('hov');
  await t.wait(350);
  await t.tap('.ev .more', { ms: 60 });
  t.$('.detail').classList.add('up');
  await t.wait(900);
  const r = await t.tap('.reg', { ms: 620 });
  r.classList.add('done');
  r.textContent = 'You’re registered';
  await t.wait(500);
  t.hide();
}

const ASKS = [['Maria', 'OCTOBER 19', 'Please pray for my mom. She starts a new treatment this week and could use the strength.'], ['John', 'OCTOBER 18', 'I start a new job on Monday after a long search. Grateful, and a little nervous.'], ['Ana', 'OCTOBER 17', 'For our family as we settle into a new city and look for a community.']];
const ask = ([n, d, p]) => `<article class="ask"><i>${d}</i><h3>${n}</h3><p>${p}</p></article>`;
const prayerHtml = `<div class="nl">${top}<div class="wrap pray"><div class="page"><h2>Prayer</h2><hr><div class="lead"><p>Prayer isn’t just about asking God for help. Prayer also offers a unique opportunity to invite others to ask God for help on our behalf.</p><div>${more('What<br>is prayer?')}${more('How<br>do I pray?')}</div><div><p>If you have a prayer request to share, click the button below so that others may pray for you.</p><span class="submit">Submit prayer request</span></div></div><p class="band">Prayer requests</p><div class="asks">${ASKS.map(ask).join('')}</div></div></div>
<div class="shade"><div class="form"><h2>Share a request</h2><p class="fld nm"></p><p class="fld msg"></p><span class="submit">Send</span></div></div></div>`;

async function runPrayer(t) {
  await t.wait(900);
  await t.tap('.lead .submit');
  t.$('.shade').classList.add('up');
  await t.wait(600);
  for (const [s, text] of [['.nm', 'Sam'], ['.msg', 'My brother moves away for school this weekend. Pray that he finds good friends.']]) {
    const f = await t.tap(s, { dx: 0.3, ms: 380 });
    f.classList.add('caret');
    await t.type(f, text, s === '.nm' ? 80 : 26);
    f.classList.remove('caret');
  }
  await t.tap('.form .submit', { ms: 420 });
  t.$('.shade').classList.remove('up');
  await t.wait(250);
  await t.scroll('.pray .page', 140, 900);
  const list = t.$('.asks'), w = list.firstElementChild.offsetWidth + 24, old = [...list.children];
  list.insertAdjacentHTML('afterbegin', ask(['Sam', 'OCTOBER 20', 'My brother moves away for school this weekend. Pray that he finds good friends.']));
  old.forEach((e) => t.animate(e, { translate: [`${-w}px 0`, '0 0'] }, 600, 'cubic-bezier(0.2, 0.9, 0.3, 1)'));
  t.animate(list.firstElementChild, { opacity: [0, 1], scale: ['0.94', '1'] }, 600, 'ease');
  t.hide();
  await t.wait(1500);
}

const TABS = [['home', 'Home'], ['screen', 'Services'], ['book', 'Study'], ['leaf', 'Liturgy'], ['dots', 'More']];
const LIT = [['Oct 27', 'Morning Rising', 'Psalm 106:1–8'], ['Oct 26', 'Evening Rest', 'Psalm 4:1–8'], ['Oct 25', 'Daily Bread', 'Matthew 6:9–13'], ['Oct 24', 'Still Waters', 'Psalm 23']];
const appHtml = `<div class="nl app">${status}<div class="scr feed"><div class="head">${logo}</div><div class="view"><div class="page"><div class="top"><img src="${IMG}hero.webp" alt=""></div>${label('Current Series', 'Oct 23')}<div class="ser"><img src="${IMG}series.webp" alt=""><p><b>Closer to Christ</b>Watch the latest service and catch up on the series.</p></div>${NEWS.map(([a, b, h, p]) => `${label(a, b)}<h3>${h}</h3><p class="tx">${p}</p>`).join('')}</div></div></div>
<div class="scr litur away"><div class="head"><h2>Daily Liturgy</h2></div>${LIT.map(([d, n, r], i) => `<div class="lc" data-i="${i}"><i class="rd">${icon('check')}</i><small>${d}</small><h3>${n}</h3><b class="ref">${r}</b><div class="fold"><div><p>Praise the Lord. Give thanks to the Lord, for he is good; his love endures forever.</p><span class="mark">Mark as read</span><span class="sh">${icon('share')}</span></div></div></div>`).join('')}</div>
<nav class="tabs">${TABS.map(([i, n], k) => `<span data-t="${k}"${k ? '' : ' class="on"'}>${icon(i)}${n}</span>`).join('')}</nav><i class="homebar"></i></div>`;

async function runApp(t) {
  await t.wait(900);
  await t.move('.ser p', { ms: 500 });
  t.pointer.classList.add('down');
  t.glide([t.at[0], t.at[1] - 200], 900);
  await t.scroll('.feed .page', 200, 900);
  t.pointer.classList.remove('down');
  await t.wait(500);
  const tab = await t.tap('[data-t="3"]', { ms: 620 });
  t.$('.tabs .on').classList.remove('on');
  tab.classList.add('on');
  t.$('.litur').classList.remove('away');
  await t.stagger('.lc', 90);
  await t.wait(400);
  const c = await t.tap('.lc[data-i="0"]', { dx: 0.4, ms: 560 });
  const fold = c.querySelector('.fold'), h = fold.firstElementChild.offsetHeight;
  c.classList.add('open');
  fold.style.height = `${h}px`;
  t.shift(t.$$('.lc').slice(1), -h, 520);
  t.animate(fold, { opacity: [0, 1] }, 450, 'ease');
  await t.wait(1300);
  const m = await t.tap('.mark', { ms: 520 });
  m.textContent = 'Read';
  m.classList.add('done');
  c.classList.add('read');
  t.hide();
  await t.wait(1000);
}

export const home = { desktop: { html: homeHtml, run: runHome } };
export const events = { desktop: { html: eventsHtml, run: runEvents } };
export const prayer = { desktop: { html: prayerHtml, run: runPrayer } };
export const app = { mobile: { html: appHtml, run: runApp } };
