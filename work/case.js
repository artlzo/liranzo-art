// <device-view desktop="a.png" mobile="b.mp4">Caption</device-view>
// Give a view a file to show it, leave it empty ("") for a placeholder,
// or leave the attribute out to drop that view. See README.md.
const VIEWS = {
  desktop: { label: 'Desktop', frame: 'browser', min: 16 / 10 },
  mobile: { label: 'Mobile', frame: 'phone', min: 9 / 19.5 },
  ios: { label: 'iOS', frame: 'phone', min: 9 / 19.5 },
  android: { label: 'Android', frame: 'phone', min: 9 / 19.5 },
};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

class DeviceView extends HTMLElement {
  connectedCallback() {
    if (this.ready) return;
    this.ready = true;
    const caption = this.textContent.trim();
    const title = this.closest('.feature')?.querySelector('h2')?.textContent ?? caption;
    this.views = Object.keys(VIEWS)
      .filter((name) => this.hasAttribute(name))
      .map((name) => this.build(name, this.getAttribute(name).trim(), title));
    if (!this.views.length) return;

    this.play = el('button', { type: 'button', onclick: () => this.togglePlay() });
    this.speed = el('button', { type: 'button', onclick: () => this.toggleSpeed() });
    const controls = el('div', { className: 'controls' }, this.play, this.speed);
    if (this.views.length > 1) controls.append(...this.views.map((v) => v.button));

    this.replaceChildren(
      el('div', { className: 'stage' }, ...this.views.map((v) => v.frame)),
      el('div', { className: 'below' }, el('p', { textContent: caption }), controls),
    );
    this.show(this.views[0]);
  }

  build(name, src, title) {
    const { label, frame, min } = VIEWS[name];
    const screen = el('div', { className: 'screen' });
    const alt = `${title}, ${label}`;
    // Taller than the device: keep the device shape and scroll inside it.
    const fit = (w, h) => w && h && screen.style.setProperty('--ratio', Math.max(w / h, min));
    let video;
    if (!src) {
      screen.append(el('div', { className: 'empty' }, `${label} screenshot to come`));
    } else if (/\.(mp4|webm|mov)$/i.test(src)) {
      video = el('video', { src, muted: true, loop: true, playsInline: true, preload: 'metadata' });
      video.setAttribute('aria-label', alt);
      video.onloadedmetadata = () => fit(video.videoWidth, video.videoHeight);
      video.onplay = video.onpause = () => this.sync();
      screen.append(video);
    } else {
      const img = el('img', { alt });
      img.onload = () => fit(img.naturalWidth, img.naturalHeight);
      img.src = src;
      screen.append(el('a', { href: src, title: 'Open full size' }, img));
    }
    const view = { video, frame: el('div', { className: `frame ${frame}` }, screen) };
    view.button = el('button', { type: 'button', textContent: label, onclick: () => this.show(view) });
    return view;
  }

  show(view) {
    this.current = view;
    for (const v of this.views) {
      v.frame.hidden = v !== view;
      v.button.setAttribute('aria-pressed', v === view);
      v.video?.pause();
    }
    if (!calm) view.video?.play().catch(() => {});
    this.sync();
  }

  togglePlay() {
    const { video } = this.current;
    video.paused ? video.play() : video.pause();
  }

  toggleSpeed() {
    const { video } = this.current;
    video.playbackRate = video.playbackRate === 1 ? 0.5 : 1;
    this.sync();
  }

  sync() {
    const { video } = this.current;
    this.play.hidden = this.speed.hidden = !video;
    if (!video) return;
    this.play.textContent = video.paused ? 'Play' : 'Pause';
    this.speed.textContent = `${video.playbackRate}x`;
    this.speed.setAttribute('aria-label', `Playback speed ${video.playbackRate}x`);
  }
}
customElements.define('device-view', DeviceView);

// The side list comes from the feature headings.
const list = document.querySelector('nav ul');
for (const feature of document.querySelectorAll('.feature')) {
  const name = feature.querySelector('h2').textContent;
  feature.id ||= name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  list?.append(el('li', {}, el('a', { href: `#${feature.id}`, textContent: name })));
}
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
