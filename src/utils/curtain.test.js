import { curtain } from './curtain';

const sheets = () => document.querySelectorAll('.curtain').length;
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const motion = (reduced) => {
  window.matchMedia = () => ({ matches: reduced });
};

test('moves once while covered, then removes the sheet', async () => {
  motion(false);
  const move = jest.fn();
  curtain('Projects', move);
  expect(sheets()).toBe(1);
  expect(document.querySelector('.curtain').textContent).toBe('Projects');
  expect(move).not.toHaveBeenCalled();
  await wait(1600);
  expect(move).toHaveBeenCalledTimes(1);
  expect(sheets()).toBe(0);
});

test('a second click drops the sheet and goes straight there', async () => {
  motion(false);
  const first = jest.fn();
  const second = jest.fn();
  curtain('Projects', first);
  curtain('Skills', second);
  expect(sheets()).toBe(0);
  expect(second).toHaveBeenCalledTimes(1);
  await wait(700);
  expect(first).not.toHaveBeenCalled();
});

test('reduced motion skips the sheet', () => {
  motion(true);
  const move = jest.fn();
  curtain('Projects', move);
  expect(sheets()).toBe(0);
  expect(move).toHaveBeenCalledTimes(1);
});
