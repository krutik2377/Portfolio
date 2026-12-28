import { flushSync } from 'react-dom';

const POINTS = 120;
const FRAMES = 16;
const TURN = Math.PI * 2;

// An uneven outline: a few slow waves around the edge, different on every press.
const blot = () => {
  const waves = [3, 5, 9, 17].map((count, i) => ({
    count,
    size: 0.11 / (i + 1),
    offset: Math.random() * TURN,
  }));
  return (angle) => waves.reduce((sum, w) => sum + w.size * Math.sin(angle * w.count + w.offset), 0);
};

const outline = ({ x, y }, radius, spread, edge) => {
  const corners = Array.from({ length: POINTS }, (_, i) => {
    const angle = (i / POINTS) * TURN;
    const reach = radius * (1 + edge(angle) * spread);
    return `${(x + Math.cos(angle) * reach).toFixed(1)}px ${(y + Math.sin(angle) * reach).toFixed(1)}px`;
  });
  return `polygon(${corners.join(',')})`;
};

// Runs `update` and lets the new page soak in from `origin` like ink. Browsers without view transitions just switch.
export const inkReveal = (origin, update) => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || still) {
    update();
    return;
  }

  const transition = document.startViewTransition(() => flushSync(update));
  transition.ready
    .then(() => {
      const { innerWidth: width, innerHeight: height } = window;
      const far = Math.hypot(Math.max(origin.x, width - origin.x), Math.max(origin.y, height - origin.y));
      const edge = blot();
      const clipPath = Array.from({ length: FRAMES + 1 }, (_, i) => {
        const time = i / FRAMES;
        return outline(origin, far * 1.2 * time ** 1.5, 1.7 - time, edge);
      });
      document.documentElement.animate(
        { clipPath },
        { duration: 1000, easing: 'cubic-bezier(0.3, 0, 0.5, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    })
    .catch(() => {}); // A second press cancels the first; the theme has still changed.
};
