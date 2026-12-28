import React, { useEffect, useRef } from 'react';
import styled, { useTheme } from 'styled-components';

const GAP = 28;
const REACH = 150;
const WAVE_MS = 2400;

const Canvas = styled.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;

// Dot grid that leans away from the cursor. Passing a new `wave` ({ x, y }) sends a ring out from that point.
const DotField = ({ wave }) => {
  const ref = useRef(null);
  const kick = useRef(() => {});
  const waveRef = useRef(null);
  const { text_primary: ink, highlight } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const at = { x: -999, y: -999 };
    const to = { x: -999, y: -999 };
    let frame = 0;
    let width = 0;
    let height = 0;

    const draw = (now) => {
      frame = 0;
      at.x += (to.x - at.x) * 0.2;
      at.y += (to.y - at.y) * 0.2;
      const ring = waveRef.current;
      const age = ring ? now - ring.start : Infinity;
      ctx.clearRect(0, 0, width, height);
      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          const dx = x - at.x;
          const dy = y - at.y;
          const dist = Math.hypot(dx, dy) || 1;
          const near = Math.max(0, 1 - dist / REACH);
          const lit =
            age < WAVE_MS
              ? Math.max(0, 1 - Math.abs(Math.hypot(x - ring.x, y - ring.y) - age * 0.75) / 90)
              : 0;
          ctx.fillStyle = lit > 0.05 ? highlight : ink;
          ctx.globalAlpha = Math.min(1, 0.14 + near * 0.3 + lit * 0.8);
          ctx.beginPath();
          ctx.arc(x + (dx / dist) * near * 8, y + (dy / dist) * near * 8, 1 + near * 0.6 + lit * 2, 0, 7);
          ctx.fill();
        }
      }
      if (!still && (Math.hypot(to.x - at.x, to.y - at.y) > 0.5 || age < WAVE_MS)) kick.current();
    };

    kick.current = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = host.clientWidth;
      height = host.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      kick.current();
    };

    const move = (event) => {
      if (still) return;
      const box = host.getBoundingClientRect();
      to.x = event.clientX - box.left;
      to.y = event.clientY - box.top;
      if (at.x < -900) Object.assign(at, to);
      kick.current();
    };

    const leave = () => {
      Object.assign(to, { x: -999, y: -999 });
      Object.assign(at, to);
      kick.current();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    return () => {
      observer.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(frame);
    };
  }, [ink, highlight]);

  useEffect(() => {
    if (!wave || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    waveRef.current = { ...wave, start: performance.now() };
    kick.current();
  }, [wave]);

  return <Canvas ref={ref} aria-hidden="true" />;
};

export default DotField;
