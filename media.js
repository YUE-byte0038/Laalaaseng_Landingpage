export function createMedia({ src, kind, poster }, { lazy = false, alt = '', manual = false } = {}) {
  if (kind === 'youtube') {
    const player = document.createElement('iframe');
    player.src = 'https://www.youtube-nocookie.com/embed/' + src + '?playsinline=1';
    player.title = alt || 'YouTube video';
    player.loading = 'lazy';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.style.border = '0';
    player.style.background = '#000';
    return player;
  }
  const element = document.createElement(kind === 'video' ? 'video' : 'img');
  element.src = src;
  element.draggable = false;
  if (kind === 'video') {
    element.defaultMuted = !manual;
    element.muted = !manual;
    element.loop = !manual;
    element.autoplay = !manual;
    element.controls = manual;
    element.playsInline = true;
    element.preload = manual ? 'none' : lazy ? 'metadata' : 'auto';
    if (poster) element.poster = poster;
    if (alt) element.setAttribute('aria-label', alt);
  } else {
    element.alt = alt;
    element.decoding = 'async';
    if (lazy) element.loading = 'lazy';
    else element.fetchPriority = 'high';
  }
  return element;
}

export function openingImage(media) {
  return media.kind === 'video' ? media.poster : media.src;
}
