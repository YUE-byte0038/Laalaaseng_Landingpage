const boxProperties = ['x', 'y', 'width', 'height'];
const imageProperties = ['imgX', 'imgY', 'imgWidth', 'imgHeight'];
const typeProperties = ['fontSize', 'lineHeight', 'letterSpacing'];
const numericProperties = [...boxProperties, ...imageProperties, ...typeProperties, 'opacity', 'scaleX', 'scaleY'];
const dimensions = { x: 'left', y: 'top', width: 'width', height: 'height' };
const px = (value) => `${value}px`;
const clamp = (value) => Math.max(0, Math.min(1, value));
const mix = (from, to, fraction) => from + (to - from) * fraction;
const ease = (value) => value * value * (3 - 2 * value);

function unpackColor(color) {
  if (color === 'transparent') return [0, 0, 0, 0];
  if (!/^#[\da-f]{3,8}$/i.test(color)) return null;
  let hex = color.slice(1);
  if (hex.length === 3 || hex.length === 4) hex = [...hex].map((channel) => channel.repeat(2)).join('');
  if (hex.length === 6) hex += 'ff';
  if (hex.length !== 8) return null;
  return hex.match(/../g).map((channel) => parseInt(channel, 16));
}

function movingColor(from, to, fraction) {
  if (from.fill === to.fill) return from.fill;
  if (!from.color || !to.color) return fraction < 0.5 ? from.fill : to.fill;
  const [red, green, blue, alpha] = from.color.map((channel, i) => mix(channel, to.color[i], fraction));
  return `rgba(${red}, ${green}, ${blue}, ${alpha / 255})`;
}

function consolidate(animation) {
  let previous = Object.fromEntries(animation.layers.map(({ id, initial }) => [id, {
    x: 0, y: 0, width: 0, height: 0, opacity: 1, scaleX: 1, scaleY: 1,
    ...initial,
  }]));

  return animation.frames.map(({ time, layers }) => {
    previous = Object.fromEntries(animation.layers.map(({ id }) => {
      const state = { ...previous[id], ...layers?.[id] };
      state.color = unpackColor(state.fill ?? '');
      return [id, state];
    }));
    return { time, layers: previous };
  });
}

function makeLayer(spec) {
  const formControl = spec.type === 'button' || spec.type === 'input';
  const layer = document.createElement(formControl ? spec.type : 'div');
  if (spec.type === 'button') {
    layer.type = 'button';
    layer.tabIndex = -1;
    layer.className = 'hero-signup-button';
    layer.textContent = spec.text;
  } else if (spec.type === 'input') {
    layer.type = 'email';
    layer.tabIndex = -1;
    layer.className = 'hero-signup-email';
    layer.placeholder = spec.text;
  }
  layer.dataset.layer = spec.id;
  Object.assign(layer.style, {
    position: 'absolute',
    transformOrigin: '0 0',
    pointerEvents: 'none',
    ...spec.style,
  });
  if (formControl) layer.style.setProperty('--u', '1px');

  let media;
  if (spec.type === 'image' || (spec.type === 'svg' && spec.src)) {
    layer.style.overflow = 'hidden';
    media = document.createElement('img');
    media.src = spec.src;
    media.alt = '';
    media.draggable = false;
    Object.assign(media.style, {
      position: 'absolute',
      inset: '0 auto auto 0',
      maxWidth: 'none',
      maxHeight: 'none',
      width: '100%',
      height: '100%',
      objectFit: spec.fit || (spec.type === 'svg' ? 'contain' : 'fill'),
    });
    layer.append(media);
  }
  if (spec.type === 'svg' && spec.markup) {
    const source = new DOMParser().parseFromString(spec.markup, 'image/svg+xml').documentElement;
    if (source.localName === 'svg') {
      const svg = document.importNode(source, true);
      Object.assign(svg.style, { display: 'block', width: '100%', height: '100%' });
      layer.append(svg);
    }
  }
  if (spec.type === 'text') {
    if (spec.content) layer.append(...Array.from(spec.content.childNodes, node => node.cloneNode(true)));
    else layer.textContent = spec.text || '';
    layer.style.whiteSpace = spec.style?.whiteSpace || 'pre-wrap';
  }
  if (spec.clip) layer.style.overflow = 'hidden';
  return { element: layer, media, type: spec.type, cover: spec.cover };
}

function paintLayer(layer, from, to, fraction, coverBox) {
  const position = {};
  for (const property of numericProperties) {
    const a = from[property] ?? to[property];
    const b = to[property] ?? a;
    if (Number.isFinite(a) && Number.isFinite(b)) position[property] = mix(a, b, fraction);
  }
  if (layer.cover) {
    position.x = coverBox.x - 1;
    position.y = coverBox.y + position.y * coverBox.verticalRatio;
    position.width = coverBox.width + 2;
    position.height *= coverBox.verticalRatio;
  }
  const style = layer.element.style;
  for (const property of boxProperties) style[dimensions[property]] = px(position[property]);
  style.opacity = clamp(position.opacity);
  if (position.scaleX !== 1 || position.scaleY !== 1) style.transform = `scale(${position.scaleX}, ${position.scaleY})`;
  else style.transform = '';

  const fill = movingColor(from, to, fraction);
  if (fill && layer.type !== 'button' && layer.type !== 'input') style[layer.type === 'rect' ? 'backgroundColor' : 'color'] = fill;

  if (layer.type === 'text') {
    for (const property of typeProperties) {
      if (Number.isFinite(position[property])) style[property] = px(position[property]);
    }
    const fontWeight = (fraction < 0.5 ? from.fontWeight : to.fontWeight) ?? from.fontWeight;
    if (fontWeight) style.fontWeight = fontWeight;
  }
  if (layer.media && layer.type === 'image') {
    for (const [index, property] of imageProperties.entries()) {
      if (Number.isFinite(position[property])) layer.media.style[dimensions[boxProperties[index]]] = px(position[property]);
    }
  }
}

export function playIntro(stage, animation, { hero, skipButton, signal, requested = false } = {}) {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = preference.matches && !requested;
  if (reduced || signal?.aborted || !stage || !animation?.frames?.length) {
    if (stage) stage.hidden = true;
    if (skipButton) skipButton.hidden = true;
    return Promise.resolve({ reason: reduced ? 'reduced-motion' : 'unavailable' });
  }

  const frames = consolidate(animation);
  const lastTime = frames.at(-1).time;
  const backdrop = document.createElement('div');
  const canvas = document.createElement('div');
  const layers = new Map(animation.layers.map((spec) => [spec.id, makeLayer(spec)]));

  const firstCover = animation.layers.filter(({ type }) => type === 'rect').map(({ id }) => frames[0].layers[id])
    .find((layer) => layer.width >= animation.width && layer.height >= animation.height && layer.opacity === 1);
  Object.assign(backdrop.style, {
    position: 'absolute', inset: '0', backgroundColor: animation.background || firstCover?.fill || '#ff4b00',
  });
  Object.assign(canvas.style, {
    position: 'absolute', left: '0', top: '0',
    width: px(animation.width), height: px(animation.height),
    transformOrigin: '0 0',
  });
  for (const { id, parent } of animation.layers) {
    (layers.get(parent)?.element ?? canvas).append(layers.get(id).element);
  }
  stage.replaceChildren(backdrop, canvas);
  stage.hidden = false;
  if (skipButton) skipButton.hidden = false;
  const hasCover = animation.layers.some(({ cover }) => cover);

  const layout = () => {
    const viewport = stage.getBoundingClientRect();
    const landing = hero?.getBoundingClientRect() ?? viewport;
    const scale = landing.width / animation.width;
    return {
      scale,
      width: viewport.width,
      height: viewport.height,
      x: landing.left - viewport.left,
      enterY: (viewport.height - animation.height * scale) / 2,
      settleY: landing.top - viewport.top,
    };
  };
  let viewport = layout();
  const onResize = () => { viewport = layout(); };
  let segment = 0;

  function render(time) {
    while (segment < frames.length - 2 && time >= frames[segment + 1].time) segment++;
    const from = frames[segment];
    const to = frames[segment + 1] ?? from;
    const fraction = clamp((time - from.time) / Math.max(1, to.time - from.time));
    const progress = lastTime > 0 ? time / lastTime : 1;
    const settle = ease(clamp((progress - 0.35) / 0.53));
    const y = mix(viewport.enterY, viewport.settleY, settle);
    const coverBox = {
      x: -viewport.x / viewport.scale,
      y: -y / viewport.scale,
      width: viewport.width / viewport.scale,
      verticalRatio: viewport.height / (viewport.scale * animation.height),
    };
    const layerProgress = from.time === animation.settleFrom ? 1 - (1 - fraction) ** 3 : fraction;
    for (const [id, layer] of layers) paintLayer(layer, from.layers[id], to.layers[id], layerProgress, coverBox);
    canvas.style.transform = `translate(${px(viewport.x)}, ${px(y)}) scale(${viewport.scale})`;
    backdrop.style.opacity = hasCover ? 0 : 1 - ease(clamp((progress - 0.66) / 0.26));
    stage.style.opacity = 1 - ease(clamp((time - lastTime + 120) / 120));
  }

  render(0);
  return new Promise((resolve) => {
    let request;
    let elapsed = 0;
    let priorFrame;
    let ended = false;
    const finish = (reason) => {
      if (ended) return;
      ended = true;
      cancelAnimationFrame(request);
      listeners.abort();
      if (skipButton) skipButton.hidden = true;
      stage.hidden = true;
      stage.style.removeProperty('opacity');
      stage.replaceChildren();
      resolve({ reason });
    };
    const listeners = new AbortController();
    const listen = { signal: listeners.signal };
    const skip = () => finish('skipped');
    window.addEventListener('resize', onResize, listen);
    window.visualViewport?.addEventListener('resize', onResize, listen);
    const preventScroll = event => {
      if (!event.ctrlKey && (event.touches?.length ?? 0) < 2) event.preventDefault();
    };
    window.addEventListener('wheel', preventScroll, { ...listen, passive: false });
    window.addEventListener('touchmove', preventScroll, { ...listen, passive: false });
    document.addEventListener('visibilitychange', () => { priorFrame = undefined; }, listen);
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' || event.key === 'Tab') skip();
    }, listen);
    skipButton?.addEventListener('click', skip, listen);
    preference.addEventListener('change', () => {
      if (preference.matches) finish('reduced-motion');
    }, listen);
    signal?.addEventListener('abort', () => finish('aborted'), listen);

    const tick = (now) => {
      if (document.hidden) {
        priorFrame = undefined;
        request = requestAnimationFrame(tick);
        return;
      }
      // Keep background time and long rendering stalls out of the opening timeline.
      if (priorFrame !== undefined) elapsed += Math.min(now - priorFrame, 100);
      priorFrame = now;
      render(Math.min(lastTime, elapsed));
      if (elapsed >= lastTime) finish('completed');
      else request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
  });
}
