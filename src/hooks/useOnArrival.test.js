import React, { useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import { useOnArrival } from './useOnArrival';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let see;

const Probe = (props) => {
  const ref = useRef(null);
  useOnArrival(ref, props.onArrive, { amount: 0.6, stay: 50, onSkip: props.onSkip });
  return <div ref={ref} />;
};

const show = async (reduced) => {
  window.matchMedia = () => ({ matches: reduced });
  window.IntersectionObserver = class {
    constructor(callback) {
      see = (intersectionRatio) => callback([{ intersectionRatio }]);
    }
    observe() {}
    disconnect() {}
  };
  const calls = { onArrive: jest.fn(), onSkip: jest.fn() };
  await act(async () => createRoot(document.createElement('div')).render(<Probe {...calls} />));
  return calls;
};
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

test('waits until the element has stayed in view', async () => {
  const { onArrive } = await show(false);
  see(0.3);
  await wait(80);
  expect(onArrive).not.toHaveBeenCalled();
  see(0.7);
  see(0.1);
  await wait(80);
  expect(onArrive).not.toHaveBeenCalled();
  see(0.7);
  await wait(80);
  expect(onArrive).toHaveBeenCalledTimes(1);
});

test('reduced motion skips it', async () => {
  const { onArrive, onSkip } = await show(true);
  expect(onSkip).toHaveBeenCalledTimes(1);
  expect(onArrive).not.toHaveBeenCalled();
});
