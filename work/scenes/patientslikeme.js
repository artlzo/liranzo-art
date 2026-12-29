// PatientsLikeMe: community feed, DailyMe check-in, messages, onboarding card. Sample content.
import { icon, status, keyboard } from './kit.js';

const MOOD = [['#2fb996', 'M7 13.5a5 4.5 0 0 0 10 0z', 1], ['#86dccb', 'M7.5 14a5 4 0 0 0 9 0'], ['#fbd22f', 'M8 15.500h8'], ['#f39a9a', 'M8 16.500a5 4 0 0 1 8 0'], ['#e4474c', 'M7 17.500a5 4.5 0 0 1 10 0z', 1]];
const face = (i) => `<svg class="face" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${MOOD[i][0]}" stroke="#222" stroke-width="1.2"/><path d="${MOOD[i][1]}" fill="${MOOD[i][2] ? '#222' : 'none'}" stroke="#222" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.5 8.500v1.500M15.5 8.500v1.5" stroke="#222" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const av = (bg, x, s = '') => `<i class="av ${s}" style="background:${bg}">${x}</i>`;
const ZEBRA = ['#7fa05a', '🦓'], CAT = ['#5a6470', '🐈'], KARA = ['#c98b6b', 'KS'], KIM = ['#f0923a', 'K'], SURF = ['#6f9fb8', '🏄'];
const tabs = (on, badge) => `<nav class="tabs">${[['home', 'Community'], ['user', 'Me'], ['mail', 'Messages']].map(([i, n], k) => `<span data-tab="${k}"${k === on ? ' class="on"' : ''}>${icon(i, k === on && k !== 2)}${n}${badge && k === 1 ? '<em>1</em>' : ''}</span>`).join('')}</nav>`;
const wrap = (html, on, badge) => `<div class="plm">${status}${html}${tabs(on, badge)}<i class="homebar"></i></div>`;

const react = (a, b, c, d) => `<div class="react"><span data-r="hug">${icon('heart')}<b>${a}</b></span><span data-r="like">${icon('thumb')}<b>${b}</b></span><span>${icon('chat')}<b>${c}</b></span><span class="end">${d}</span></div>`;
const post = (who, name, mood, m, time, text, r) => `<article class="post">${av(...who)}<div class="by"><p><b>${name}</b> is feeling ${mood} ${face(m)}</p><small>${time}</small></div><i class="more">${icon('dots')}</i><p class="text">${text}</p>${r}</article>`;
const feed = `<div class="bar"><h1>Community</h1></div><div class="seg3"><span class="on">All my conditions</span><span>People I follow</span><span>Same primary</span></div>
<div class="view"><div class="page"><div class="share"><i>${icon('pencil')}</i><em>Share an update…</em>${icon('camera')}</div>
${post(ZEBRA, 'ZebraStripes', 'neutral', 2, '11:10 AM', 'I’ve been feeling some stiffness in my upper back, but it might just be my bad posture. I’m working on that core strength! We got new chairs today, and that should make a difference.', react(24, 11, 6, ''))}
${post(CAT, 'Krazy-Katlady', 'good', 1, '10:42 AM', 'Slept through the night for the first time this week. Small wins count.', react(38, 19, 4, ''))}
${post(SURF, 'Surfer', 'very good', 0, '9:15 AM', 'Back in the water after three months. Took it slow and it felt great.', react(52, 40, 12, ''))}
${post(KIM, 'Kimmy', 'neutral', 2, 'Yesterday', 'Has anyone found stretches that help in the morning? I would love to hear what works for you.', react(17, 9, 21, ''))}</div></div>`;

async function runFeed(t) {
  t.$$('.post').forEach((p) => p.classList.add('rise'));
  await t.stagger('.post', 140);
  await t.wait(800);
  const bump = async (sel) => {
    const el = await t.tap(sel);
    const n = el.querySelector('b');
    el.classList.add('done');
    el.querySelector('svg').setAttribute('fill', 'currentColor');
    n.textContent = +n.textContent + 1;
    for (let i = 0; i < 7; i++) {
      const s = document.createElement('i');
      s.className = 'spark';
      el.append(s);
      const a = (i / 7) * 6.28, d = 24 + (i % 2) * 8;
      t.tween(560, (e, x) => { s.style.translate = `${Math.cos(a) * d * e}px ${Math.sin(a) * d * e}px`; s.style.opacity = 1 - x * x; });
    }
    await t.wait(600);
  };
  await bump('.post:nth-of-type(1) [data-r="hug"]');
  await t.move('.post:nth-of-type(2) .text', { dx: 0.7, dy: 0.5, ms: 450 });
  // The page stays under the finger while it drags.
  t.pointer.classList.add('down');
  t.glide([t.at[0], t.at[1] - 292], 1000);
  await t.scroll('.page', 292, 1000);
  t.pointer.classList.remove('down');
  await t.wait(350);
  await bump('.post:nth-of-type(3) [data-r="like"]');
  t.hide();
}

const me = `<div class="view me"><div class="page"><div class="hero">${icon('cal')}${icon('gear')}${av(...ZEBRA, 'xl')}<b>Zebrastripes</b><small>Living with Multiple Sclerosis</small></div>
<h2>TO DO</h2><div class="todo" id="daily"><b>Today I’m feeling…</b><span class="stack">${[0, 1, 2, 3, 4].map(face).join('')}</span><i class="tick">${icon('check')}</i></div><div class="todo"><b>MonthlyMe check-in</b><i class="tick">${icon('check')}</i></div>
<h2>MY ACTIVITY</h2><div class="acts"><article class="post old">${av(...ZEBRA)}<div class="by"><p><b>You</b> completed your MonthlyMe</p><small>May 22, 11:03 AM</small></div><p class="text">I’m happy that I’m doing okay for the most part.</p>${react(31, 14, 5, '')}</article></div></div></div>
<div class="sheet away"><div class="bar"><span class="act">Cancel</span><h1>DailyMe</h1><span class="act save">Save</span></div><p class="ask">Today I’m feeling…</p><div class="moods">${[0, 1, 2, 3, 4].map((i) => `<span data-m="${i}">${face(i)}</span>`).join('')}</div>
<div class="note"><p class="ph">Share an update</p><p class="typed"></p><div class="photo">${icon('camera')}Add a photo</div></div>${keyboard.replace('"kb"', '"kb away"')}</div>`;

async function runDaily(t) {
  await t.wait(800);
  await t.tap('#daily');
  t.$('.sheet').classList.remove('away');
  await t.wait(750);
  for (const i of [2, 0]) await t.move(`[data-m="${i}"]`, { ms: 420 });
  const m = await t.tap('[data-m="0"]', { ms: 80 });
  m.classList.add('on');
  t.$('.save').classList.add('ready');
  await t.wait(300);
  t.hide();
  t.$('.kb').classList.remove('away');
  t.$('.ph').style.opacity = 0;
  t.$('.typed').classList.add('caret');
  await t.wait(450);
  await t.type(t.$('.typed'), 'Went for a walk. It helped a lot.', 48);
  await t.wait(350);
  await t.tap('.save');
  t.$('.sheet').classList.add('away');
  t.hide();
  await t.wait(420);
  t.$('#daily').classList.add('done');
  t.$('.tabs em').classList.add('gone');
  await t.wait(500);
  const box = document.createElement('div');
  box.className = 'new';
  box.innerHTML = `<div><article class="post">${av(...ZEBRA)}<div class="by"><p><b>You</b> are feeling very good ${face(0)}</p><small>Just now</small></div><p class="text">Went for a walk. It helped a lot.</p>${react(0, 0, 0, '')}</article></div>`;
  const later = [...t.$('.acts').children];
  t.$('.acts').prepend(box);
  t.shift(later, -box.offsetHeight, 600);
  t.animate(box, { opacity: [0, 1] }, 450, 'ease');
  await t.wait(1100);
  const [a, b] = box.querySelectorAll('.react b');
  for (let i = 1; i <= 6; i++) { a.textContent = i; if (i > 2) b.textContent = i - 2; await t.wait(170); }
}

const row = (who, name, text, time, unread) => `<li class="${unread ? 'unread' : ''}">${av(...who, 'l')}<p><b>${name}</b><span>${text}</span></p><time>${time}</time></li>`;
const inbox = `<div class="list"><div class="bar"><h1>Messages</h1><span class="act r">${icon('plus')}</span></div><ul>
${row(KARA, 'KaraSmith', 'Which one do you like better?', '11:30 AM', 1)}${row(KIM, 'Kimmy', 'I’ve been trying stretching and…', '11:12 AM', 1)}${row(CAT, 'KrazyKatLady', 'mentioned you', 'Thursday')}${row(SURF, 'Surfer', 'Hey, I wanted to chat about', 'Wednesday')}${row(CAT, 'KrazyKatLady', 'Followed you', 'May 30')}${row(SURF, 'Surfer', 'Reacted to your post', 'May 28')}</ul></div>
<div class="thread away"><div class="bar"><span class="act l">${icon('back')}</span><h1>${av(...KARA, 's')}KaraSmith</h1></div>
<div class="talk"><div class="them">Hi, Zebrastripes</div><div class="them">We have a couple of ideas for making your homepage a little more fun, and we would love to hear what you think.</div><div class="them">Which one do you like better?</div></div>
<div class="write"><p class="ph">Enter your message here</p><p class="typed"></p><b class="send">Send</b></div>${keyboard}</div>`;

async function runMessages(t) {
  await t.wait(800);
  await t.tap('.list li', { dx: 0.6 });
  t.$('.thread').classList.remove('away');
  t.$('.list').classList.add('behind');
  t.hide();
  await t.wait(900);
  const say = async (text) => {
    t.$('.ph').style.opacity = 0;
    const p = t.$('.typed');
    p.classList.add('caret');
    await t.type(p, text, 50);
    t.$('.send').classList.add('ready');
    await t.wait(200);
    await t.tap('.send');
    t.hide();
    p.textContent = '';
    t.$('.ph').style.opacity = 1;
    p.classList.remove('caret');
    t.$('.send').classList.remove('ready');
    add('you', text);
  };
  const add = (cls, html) => {
    const d = document.createElement('div');
    d.className = `${cls} pop`;
    d.innerHTML = html;
    const earlier = [...t.$('.talk').children];
    t.$('.talk').append(d);
    t.shift(earlier, d.offsetHeight + 8, 420);
    return d;
  };
  await say('The second one!');
  await t.wait(700);
  const typing = add('them dots', '<i></i><i></i><i></i>');
  await t.wait(1500);
  typing.className = 'them';
  typing.textContent = 'Great, thank you!';
  await t.wait(900);
}

const PHOTOS = ['#3b4a57,#90a7b5', '#8a4b34,#d39a72', '#c7a04c,#f3dfa5', '#476a43,#a9c37d', '#223,#889', '#7d1f22,#d5564d', '#e58aa5,#fbe0e6', '#2b6f8f,#8fd0dd', '#5b5470,#b8a9d4', '#c9742c,#f7c777', '#2f5d50,#8dc4a7', '#6a6a6a,#cfcfcf'];
const TREES = '<svg viewBox="0 0 120 120" class="trees"><rect width="120" height="120" fill="#41474d"/><path d="M120 6C86 22 74 40 44 62l10 2C80 50 96 34 120 28z" fill="#d9dde0" opacity=".85"/><circle cx="40" cy="78" r="15" fill="#15181b"/><circle cx="54" cy="84" r="11" fill="#1b1f22"/><circle cx="86" cy="58" r="21" fill="#121518"/><circle cx="102" cy="68" r="16" fill="#181c1f"/><path d="M39 88h3v18h-3zM88 74h4v32h-4z" fill="#0d0f11"/><path d="M0 104c40-5 80-5 120 0v16H0z" fill="#262b2f"/></svg>';
const nudge = feed.replace(/(<article class="post">[\s\S]*?<\/article>)/, `$1<section class="nudge"><i class="big"><b>K</b>${TREES}</i><h3>Complete your profile, add a photo</h3><p>Add a photo to your profile and help others connect with you.</p><span class="ask-btn">Take or choose a photo</span></section>`)
  + `<div class="dim2"></div><div class="menu2 away"><div><small>Change your profile picture</small><p>Take photo</p><p class="choose">Choose from my photos</p></div><p><b>Cancel</b></p></div>
<div class="album away"><div class="bar"><h1>Albums</h1><span class="act save ready">Cancel</span></div><h4>Tuesday</h4><div class="pics">${PHOTOS.map((c, i) => `<i style="background:linear-gradient(140deg,${c})">${i === 4 ? TREES : ''}</i>`).join('')}</div></div>`;

async function runOnboarding(t) {
  await t.wait(800);
  await t.move('.nudge p', { ms: 520 });
  t.pointer.classList.add('down');
  t.glide([t.at[0], t.at[1] - 110], 700);
  await t.scroll('.page', 110, 700);
  t.pointer.classList.remove('down');
  await t.wait(250);
  await t.tap('.ask-btn', { ms: 420 });
  t.$('.dim2').classList.add('on');
  t.$('.menu2').classList.remove('away');
  await t.wait(550);
  await t.tap('.choose', { ms: 420 });
  t.$('.menu2').classList.add('away');
  t.$('.dim2').classList.remove('on');
  t.$('.album').classList.remove('away');
  await t.wait(800);
  await t.tap('.pics i:nth-child(5)', { ms: 560 });
  t.$('.album').classList.add('away');
  t.hide();
  await t.wait(480);
  t.$('.big').classList.add('set');
  await t.wait(350);
  t.$('.nudge h3').textContent = 'Your profile has been updated';
  t.$('.nudge p').textContent = 'To change your photo later, go to your profile from the tab bar below.';
  t.$('.ask-btn').textContent = 'Done';
  t.animate(t.$('.nudge h3'), { opacity: [0, 1] }, 400, 'ease');
  t.animate(t.$('.nudge p'), { opacity: [0, 1] }, 400, 'ease');
  await t.wait(1500);
}

export const onboarding = { mobile: { html: wrap(nudge, 0), run: runOnboarding } };
export const community = { mobile: { html: wrap(feed, 0), run: runFeed } };
export const dailyme = { mobile: { html: wrap(me, 1, true), run: runDaily } };
export const messages = { mobile: { html: wrap(inbox, 2), run: runMessages } };
