const SVG = 'http://www.w3.org/2000/svg';
const RISE = 480;
const HOLD = 200;
const LIFT = 520;
const BOW = 32;

const soften = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const settle = (t) => 1 - (1 - t) ** 3;
const portion = (time, start, length) => Math.min(1, Math.max(0, (time - start) / length));

// The sheet in a 100 by 100 box. Its moving edge is a curve that is flat at both ends of the trip.
const sheet = (progress, lifting) => {
  const edge = 100 - 100 * soften(progress);
  const bow = BOW * Math.sin(Math.PI * progress);
  return lifting
    ? `M0 0V${edge}Q50 ${edge + bow} 100 ${edge}V0Z`
    : `M0 100V${edge}Q50 ${edge - bow} 100 ${edge}V100Z`;
};

const build = (label) => {
  const root = document.createElement('div');
  root.className = 'curtain';
  root.setAttribute('aria-hidden', 'true');
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('preserveAspectRatio', 'none');
  const path = document.createElementNS(SVG, 'path');
  svg.append(path);
  const text = document.createElement('span');
  text.textContent = label;
  text.style.opacity = 0;
  root.append(svg, text);
  return { root, path, text };
};

let finish = null;

// Covers the page with a sheet naming the section, calls `move` while nothing shows, then lifts the sheet.
// A second call while one is running drops the sheet and moves straight away.
export const curtain = (label, move) => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (finish || still || document.hidden) {
    finish?.(false);
    move();
    return;
  }

  const { root, path, text } = build(label);
  document.body.append(root);
  const began = performance.now();
  let frame = 0;
  let moved = false;

  const moveOnce = () => {
    if (moved) return;
    moved = true;
    move();
  };
  const onHide = () => finish?.();
  finish = (arrive = true) => {
    finish = null;
    cancelAnimationFrame(frame);
    document.removeEventListener('visibilitychange', onHide);
    root.remove();
    if (arrive) moveOnce();
  };
  // Browsers stop drawing hidden tabs, which would leave the sheet over the page.
  document.addEventListener('visibilitychange', onHide);

  const draw = (now) => {
    const time = now - began;
    const lift = portion(time, RISE + HOLD, LIFT);
    const lifting = time >= RISE + HOLD;
    if (time >= RISE) moveOnce();
    if (lift === 1) {
      finish();
      return;
    }
    path.setAttribute('d', sheet(lifting ? lift : portion(time, 0, RISE), lifting));
    const shown = settle(portion(time, RISE * 0.5, RISE * 0.7));
    const left = portion(lift, 0, 0.6);
    text.style.opacity = shown * (1 - left);
    text.style.transform = `translateY(${48 * (1 - shown) - 120 * soften(left)}px)`;
    frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
};
