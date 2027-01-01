import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';

const SIZE = 720;

const Light = styled.div`
  position: fixed;
  top: -${SIZE / 2}px;
  left: -${SIZE / 2}px;
  z-index: -1;
  width: ${SIZE}px;
  height: ${SIZE}px;
  opacity: 0;
  pointer-events: none;
  background: radial-gradient(closest-side, var(--cursor-light), transparent);
  transition: opacity 400ms cubic-bezier(0.22, 1, 0.36, 1);
`;

// A soft light behind the text that trails the mouse, like the lamp over the code in the hero.
const CursorLight = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const light = ref.current;
    let at = null;
    let to = null;
    let frame = 0;

    const draw = () => {
      at = at.map((value, i) => value + (to[i] - value) * 0.14);
      light.style.transform = `translate(${at[0]}px, ${at[1]}px)`;
      const far = Math.hypot(to[0] - at[0], to[1] - at[1]) > 0.5;
      frame = far ? requestAnimationFrame(draw) : 0;
    };
    const move = (event) => {
      if (event.pointerType === 'touch') return;
      to = [event.clientX, event.clientY];
      at = at || to;
      light.style.opacity = 1;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const leave = () => {
      light.style.opacity = 0;
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return <Light ref={ref} aria-hidden="true" />;
};

export default CursorLight;
