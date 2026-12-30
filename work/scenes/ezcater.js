// ezCater menu editor: Brand Item Catalog, compare view, bulk price edit. Sample menu.
import { icon } from './kit.js';

const TOP = `<header>${['Admin', 'Recents', 'Orders', 'Brands', 'Caterers', 'Users', 'Tasks', 'Help'].map((n) => `<span>${n}</span>`).join('')}<em>Search</em></header>`;
const btn = (t, c = '') => `<span class="bt ${c}">${t}</span>`;
const pick = (t, c = '') => btn(`<b>${t}</b>${icon('down')}`, `pick ${c}`);
const chan = '<div class="tabs"><b class="on">All Channels</b><b>Marketplace</b><b>Relish</b></div>';
const ITEMS = [['All-American Buffet w/ Fruit', '3/3'], ['All-American Buffet w/ Drinks', '1/3'], ['Classic French Toast', '1/3', 1], ['Praline French Toast', '1/3'], ['Breakfast Burrito', '2/3']];
const MAIN = [['Thanksgiving Turkey Sandwich', '3/3', 1], ['Middle Eastern Chicken', '3/3'], ['Chicken Parmesan', '3/3']];
const use = (v) => (v === '3/3' ? `<i class="ok">${icon('check')}</i>` : `<i class="part">${v}</i>`);
const table = (title, rows, id) => `<section class="block" id="${id}"><h2>${title}</h2><div class="links"><b>+ Add New Items</b><b class="edit">$ Edit prices</b><b>Categorize</b></div><div class="tr th"><i class="box"></i><span>Name</span><span>Selected</span><span>Exceptions</span><span>Prices</span><span>Qty</span><span>Per</span><span class="props">Properties</span></div>${rows.map(([n, u, w]) => `<div class="tr row"><i class="box"></i><span class="nm">${n}</span><span class="use" data-u="${u}">${use(u)}</span><span class="ex${w ? ' warn' : ''}">${w ? icon('alert') : '--'}</span><span class="price">$8.75</span><span>&gt;15</span><span>Person</span><span class="props">${icon('thumb')}${icon('cup')}${icon('leaf')}${icon('drop')}</span></div>`).join('')}</section>`;
const head = `<div class="crumb">Admin &nbsp;/&nbsp; Brands &nbsp;/&nbsp; Sample Kitchen &nbsp;/&nbsp; Brand Item Catalog</div><div class="head"><h1>Brand Item Catalog</h1><em class="pill">You’re editing the full catalog</em>${btn('Compare Menus', 'main')}<div class="filters">${pick('Caterer Group: Riverside')}${pick('Locations: All', 'loc')}${btn(`${icon('search')}Find Locations`)}</div>${chan}</div>`;
const LOCS = ['Boston, Seaport', 'Cambridge, Kendall Sq', 'Somerville, Assembly', 'Brookline, Coolidge', 'Quincy Center'];
const body = `<div class="body"><div class="page">${table('Breakfast', ITEMS, 'one')}${table('Chicken and Turkey Entrees', MAIN, 'two')}</div></div>`;
const catalogHtml = `<div class="ez">${TOP}${head}${body}<div class="menu">${LOCS.map((l) => `<p><i class="box"></i>${l}</p>`).join('')}${btn('Apply', 'main')}</div></div>`;

const tick = (el) => { el.classList.add('on'); el.innerHTML = icon('check'); };

async function runCatalog(t) {
  // The full catalog has every item everywhere, so counts only show up once you filter.
  t.$$('.use').forEach((u) => { u.innerHTML = use('3/3'); });
  t.$$('.warn').forEach((w) => { w.innerHTML = '--'; });
  await t.wait(900);
  await t.tap('.loc');
  t.$('.menu').classList.add('up');
  await t.wait(350);
  const label = t.$('.loc b');
  for (const [k, i] of [0, 1, 3].entries()) {
    tick((await t.tap(`.menu p:nth-child(${i + 1}) .box`, { ms: 360 })));
    label.textContent = `Locations: ${k + 1}`;
  }
  await t.wait(200);
  await t.tap('.menu .main', { ms: 420 });
  t.$('.menu').classList.remove('up');
  t.$('.pill').textContent = 'You’re editing selected locations';
  t.$('.pill').classList.add('on');
  await t.wait(250);
  for (const row of t.$$('.row')) {
    const u = row.querySelector('.use'), w = row.querySelector('.warn');
    u.innerHTML = use(u.dataset.u);
    if (w) w.innerHTML = icon('alert');
    row.classList.add('flash');
    await t.wait(80);
  }
  await t.wait(500);
  await t.move('#one .row:nth-of-type(4) .part, #one .part', { ms: 700 });
  await t.wait(900);
  await t.move('#two .nm', { ms: 600 });
  await t.scroll('.body .page', 170, 900);
  await t.wait(900);
  t.hide();
}

const CMP = [['Breakfast'], ['The All-American Buffet w/ Fruit', '$9.00'], ['Classic French Toast', '$9.00 · Individually wrapped · Relish', 'alert'], ['Breakfast Burrito', '$9.00'], ['Chicken and Turkey Entrees'], ['Thanksgiving Turkey Breast', '$9.00', 'copy'], ['Middle Eastern Chicken Kabob', '$9.00', 'arrowL'], ['Chicken Parmesan', '$9.00']];
const cmp = (side) => CMP.map(([n, s, x], i) => (s ? `<div class="it" data-i="${i}"><i class="ok${side === 'l' && x === 'arrowL' ? ' no' : ''}">${side === 'r' && x && x !== 'alert' ? '' : icon(side === 'l' && x === 'arrowL' ? 'x' : 'check')}</i>${side === 'r' && x && x !== 'alert' ? `<i class="act">${icon(x)}</i>` : ''}<p><b>${n}</b><span class="sub">${side === 'l' ? s.replace('Relish', 'Marketplace') : s}</span></p>${side === 'l' && x && x !== 'arrowL' ? `<i class="warn">${icon('alert')}</i>` : ''}</div>` : `<h2>${n}</h2>`)).join('');
const compareHtml = `<div class="ez cmp">${TOP}<div class="head"><p class="back">${icon('arrowL')}Back to Editor</p><h1>Compare Menu</h1><div class="filters">${pick('Caterer Group: Riverside')}${pick('Locations: 3')}</div></div><div class="two"><div class="side l"><div class="filters">${pick('Categories: All')}${btn(`${icon('search')}Search`)}</div><div class="page">${cmp('l')}</div></div><div class="side r"><div class="filters">${pick('Source: Brand Item Catalog')}${pick('Categories: All')}</div><div class="page">${cmp('r')}</div></div></div><div class="toast">${icon('check')}<span></span></div></div>`;

async function runCompare(t) {
  await t.wait(900);
  const pair = (i, on) => t.$$(`[data-i="${i}"]`).forEach((e) => e.classList.toggle('hot', on));
  const say = async (text) => { t.$('.toast span').textContent = text; t.$('.toast').classList.add('up'); await t.wait(1300); t.$('.toast').classList.remove('up'); };
  for (const i of [1, 2]) { await t.move(`.r [data-i="${i}"] p`, { dx: 0.4, ms: 560 }); pair(i, true); await t.wait(650); pair(i, false); }
  const fix = async (i, text) => {
    await t.move(`.r [data-i="${i}"] .act`, { ms: 620 });
    pair(i, true);
    await t.wait(350);
    await t.tap(`.r [data-i="${i}"] .act`, { ms: 60 });
    const l = t.$(`.l [data-i="${i}"]`), r = t.$(`.r [data-i="${i}"]`);
    r.querySelector('.act').remove();
    r.querySelector('.ok').innerHTML = icon('check');
    l.querySelector('.ok').classList.remove('no');
    l.querySelector('.ok').innerHTML = icon('check');
    l.querySelector('.warn')?.classList.add('gone');
    l.classList.add('flash');
    await say(text);
    pair(i, false);
    await t.wait(150);
  };
  await fix(6, 'Middle Eastern Chicken Kabob added to 3 locations');
  await fix(5, 'Thanksgiving Turkey Breast now matches the catalog');
  t.hide();
}

const NEW = ['9.50', '9.50', '8.95', '12.00', '12.50'];
const box = (v, c = '') => `<i class="in ${c}">${v}</i>`;
const editHtml = `<div class="ez">${TOP}${head}${body}<div class="shade"><div class="modal"><h3>Multi-Edit: Price in Breakfast${icon('x')}</h3><div class="me th"><span>Name</span><span>Price</span><span>Sizes</span><span>Serves</span></div>${ITEMS.map(([n], i) => `<div class="me"><span class="nm">${n}</span><span>${box('8.75', `p${i}`)}${box('--')}${box('--')}</span><span>${box('1')}${box('--')}</span><span>${box('1', `s${i}`)}${box('--')}</span></div>`).join('')}<footer>${btn('Save', 'main save')}${btn('Cancel')}</footer></div></div></div>`;
async function runEdit(t) {
  await t.wait(900);
  await t.tap('#one .edit');
  t.$('.shade').classList.add('up');
  await t.wait(650);
  await t.tap('.p0', { ms: 520 });
  t.hide();
  for (const [i, v] of NEW.entries()) {
    const el = t.$(`.p${i}`);
    el.classList.add('focus');
    el.textContent = '';
    await t.wait(120);
    for (const ch of v) { el.textContent += ch; await t.wait(75); }
    await t.wait(110);
    el.classList.remove('focus');
    el.classList.add('done');
  }
  await t.wait(250);
  await t.tap('.save', { ms: 480 });
  t.$('.shade').classList.remove('up');
  await t.wait(320);
  for (const [i, row] of t.$$('#one .row').entries()) {
    row.querySelector('.price').textContent = `$${NEW[i]}`;
    row.classList.add('flash');
    await t.wait(90);
  }
  t.hide();
  await t.wait(700);
}

export const catalog = { desktop: { html: catalogHtml, run: runCatalog } };
export const compare = { desktop: { html: compareHtml, run: runCompare } };
export const prices = { desktop: { html: editHtml, run: runEdit } };

/* The older admin, for the before and after view. Redrawn from Art's screenshots, with made-up people and details. */
const ed = (...x) => x.map((v) => `<a>[${v}]</a>`).join(' ');
const pairs = (rows) => `<div class="kv">${rows.map(([a, b]) => `<b>${a}:</b><span>${b}</span>`).join('')}</div>`;
const part = (name, links, html) => `<h4>${name} ${ed(...links)}</h4><div class="bx">${html}</div>`;
const storeHtml = `<div class="ezo"><div class="nav">${['Admin', 'Recents', 'Orders', 'Brands', 'Caterers', 'Users', 'Tasks'].map((n) => `<span class="dn">${n}</span>`).join('')}<span>Help</span><span>Store</span><span>Grab Call</span><em>Search</em></div>
<div class="cr"><a>Admin</a> / <a>Brands</a> / <a>Sample Kitchen</a> / <a>Riverside</a> / <a>Riverside #100482</a></div><h1>Store : Riverside #100482 <a>ezCater Store</a><u>Delete</u></h1>
<div class="tb">${['View', 'Edit', 'Menu', 'Map', 'Orders', 'Notes', 'Docs', 'Emails', 'Change Log', 'Export Caterer Data'].map((n, i) => `<a${i ? '' : ' class="on"'}>${n}</a>`).join('')}</div><p class="er">Setup Errors: No business listing for this store</p>
<div class="co"><div>${part('Temporary Closures (formerly Vacations)', ['Add New'], 'No temporary closures scheduled.')}
${part('Summary', ['View', 'Edit'], pairs([['EZ-ID', '#100482'], ['Store Name', ''], ['Store Number', ''], ['ID For API', ''], ['Brand Type', 'Independent Caterer'], ['Business Group', ''], ['Individually Wrap All Items', 'No'], ['Show In Store', 'Yes'], ['Decommission Reason', ''], ['Store Mode', 'Commissioned'], ['Sales Status', 'Agreed'], ['Sales Priority', '<i>★★★★★</i>'], ['Sales Rep', 'Sample Rep'], ['Account Manager', '---'], ['Menu Status', 'Complete'], ['Menu Builder', 'Sample Builder'], ['Menu Reviewer', 'Sample Reviewer'], ['Location Desc', ''], ['Menu Link', '']]))}
${part('Menu Block – Group › Riverside', ['Current Menu Editor'], pairs([['Menu Editor Code', 'Yes'], ['Last Updated', 'Mon 10/04/21 at 9:20 AM']]))}</div>
<div>${part('Brand', ['Edit'], '<p class="ds"><i>["American", "Breakfast", "Sandwiches"]</i><br>A sample kitchen serving breakfast buffets, sandwiches, and hot entrees for offices and events.</p>')}
${part('Contacts &amp; Notifications', ['Edit in PaSTA →'], `<div class="ct"><b>Name</b><b>Contact Methods</b><b></b><a>Store</a><a>555-0142</a>${ed('Edit')}<mark><a>Sample Owner</a></mark><a>owner@example.com</a>${ed('Edit')}</div>${ed('Create Contact')} ${ed('Attach Contact')} ${ed('Edit User Permissions in PaSTA →')}`)}
${part('Contacts Block – Group › Riverside', ['Edit', 'New'], 'Auto Food Prep: No<br>Place Orders Online: No<br>Needs Order Invoice?: No<br><u>API User For Transmit, Accept, and Reject:</u> <i>(When enabled <b>NO</b> other order transmission methods will be used!!)</i><br>Disabled<br><u>Caterer Contact Notes:</u><br><i>None</i>')}
${part('Tasks', ['New'], '&nbsp;')}${part('Notes', [], `${ed('Edit')} Asked to close for one week in March.<br><i>Misc — sample note</i><br>${ed('Edit')} Commercial kitchen, no walk-ins.<br><i>Misc — sample note</i>`)}${part('Task Instructions', ['New'], '&nbsp;')}${part('Orders', [], 'None')}</div></div></div>`;
export const storeBefore = { desktop: { html: storeHtml } };
