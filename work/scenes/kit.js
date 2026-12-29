// Small parts shared by the scenes.
const P = {
  home: '<path d="M3.5 10.5 12 3l8.5 7.5V20a1 1 0 0 1-1 1H15v-6.5H9V21H4.5a1 1 0 0 1-1-1z"/>',
  user: '<circle cx="12" cy="7.5" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  mail: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3 7 9 6.5L21 7"/>',
  back: '<path d="m15 4-8 8 8 8"/>', arrowL: '<path d="M20 12H4m6-6-6 6 6 6"/>', chev: '<path d="m9 5 7 7-7 7"/>', down: '<path d="m5 9 7 7 7-7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  camera: '<path d="M3 8.5a1.5 1.5 0 0 1 1.5-1.5H8l1.5-2.5h5L16 7h3.5A1.5 1.5 0 0 1 21 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/><circle cx="12" cy="13" r="3.7"/>',
  pencil: '<path d="M5 19l1-4L16.5 4.5l3 3L9 18z"/>', dots: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.4"/>',
  heart: '<path d="M12 20.5S3 15.3 3 9.2A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 9 2.6c0 6.1-9 11.3-9 11.3z"/>',
  pulse: '<path d="M12 20.5S3 15.3 3 9.2A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 9 2.6c0 6.1-9 11.3-9 11.3z"/><path d="M4 12h4l2-3 3 5 1.6-2H17"/>',
  thumb: '<path d="M7 10.5V21H3.5V10.5zM7 11l4.2-8c1.8 0 2.8 1.2 2.5 3l-.6 3.2h5.4a2 2 0 0 1 2 2.4l-1.4 7.2A2.8 2.8 0 0 1 16.4 21H7"/>',
  chat: '<path d="M3.5 4.500h17v12H11l-4.5 4v-4h-3z"/>', bell: '<path d="M6 17V10.500a6 6 0 0 1 12 0V17l1.5 1.500h-15zM10 21h4"/>', gear: '<circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="7.5" stroke-dasharray="3.9 2"/>',
  sun: '<circle cx="12" cy="12" r="3.8"/><path d="M12 3v.01M12 21v.01M3 12h.01M21 12h.01M5.6 5.600h.01M18.4 5.600h.01M5.6 18.400h.01M18.4 18.400h.01" stroke-width="2.8"/>',
  hand: '<circle cx="13.5" cy="5.5" r="2.5"/><path d="M9 13c0-2.5 2-4 4.5-4S18 10.5 18 13M2.5 14.500h4l4 2h4M2.5 19.500l9 1.5 9.5-5c-.700-1.3-2-1.3-3-.900L14.5 17"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  book: '<rect x="5" y="3" width="15" height="18" rx="2"/><circle cx="12.5" cy="10" r="2.3"/><path d="M8.5 16.500c.500-2 2-3 4-3s3.5 1 4 3M3 7h3M3 12h3M3 17h3"/>',
  sat: '<path d="m9.5 9.5 5 5M8 4l4 4-4 4-4-4zM16 12l4 4-4 4-4-4z"/>', leaf: '<path d="M5 19C4 9 10 4 20 4c0 10-5 16-13 14M5 21c1-5 4-8 9-11"/>', wave: '<path d="M2 13h4l3-8 4 14 3-9 2 3h4"/>', drop: '<path d="M12 3s7 7.3 7 11.500a7 7 0 0 1-14 0C5 10.3 12 3 12 3z"/>',
};
export const icon = (name, fill) => `<svg class="ic" viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[name]}</svg>`;

export const status = `<div class="status"><b>9:41</b><span>
<svg width="19" height="12" viewBox="0 0 19 12"><rect y="7.5" width="3.2" height="4.5" rx="1"/><rect x="5" y="5" width="3.2" height="7" rx="1"/><rect x="10" y="2.5" width="3.2" height="9.5" rx="1"/><rect x="15" width="3.2" height="12" rx="1"/></svg>
<svg width="17" height="12" viewBox="0 0 17 12"><path d="M8.5 12 6 9.400a3.7 3.7 0 0 1 5 0zM3.6 6.900a7.2 7.2 0 0 1 9.8 0L12 8.400a5.1 5.1 0 0 0-7 0zM.900 4.200a11 11 0 0 1 15.2 0l-1.4 1.500a9 9 0 0 0-12.4 0z"/></svg>
<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".500" y=".500" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2.5"/><path d="M25 4.500v4c.800-.300 1.4-1.1 1.4-2s-.600-1.7-1.4-2z" opacity=".5"/></svg></span></div>`;

const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
const key = (k) => `<b data-k="${k}">${k}</b>`;
export const keyboard = `<div class="kb"><div>${[...rows[0]].map(key).join('')}</div><div class="r2">${[...rows[1]].map(key).join('')}</div><div><b class="fn">⇧</b>${[...rows[2]].map(key).join('')}<b class="fn">⌫</b></div><div><b class="fn wide">123</b><b class="space" data-k="space">space</b><b class="fn wide">return</b></div></div>`;

export const money = (n, d = 2) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const lerp = (a, b, t) => a + (b - a) * t;
export const line = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
export const smooth = (pts) => pts.map(([x, y], i) => {
  if (!i) return `M${x} ${y}`;
  const [px, py] = pts[i - 1], m = (px + x) / 2;
  return `C${m} ${py} ${m} ${y} ${x} ${y}`;
}).join('');
