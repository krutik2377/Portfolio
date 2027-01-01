import { useEffect, useRef } from 'react';

// Calls `onArrive` once, after `ref` has been `amount` visible for `stay` ms. Passing by quickly does not count.
// Without IntersectionObserver, or with reduced motion, it calls `onSkip` straight away instead.
export const useOnArrival = (ref, onArrive, { amount = 0.6, stay = 400, onSkip } = {}) => {
  const calls = useRef({});
  calls.current = { onArrive, onSkip };

  useEffect(() => {
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (still || !window.IntersectionObserver) {
      calls.current.onSkip?.();
      return undefined;
    }
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.intersectionRatio < amount) return;
        timer = setTimeout(() => {
          observer.disconnect();
          calls.current.onArrive();
        }, stay);
      },
      { threshold: amount }
    );
    observer.observe(ref.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [ref, amount, stay]);
};
