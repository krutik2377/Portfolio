import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import { ThemeProvider } from 'styled-components';
import { darkTheme } from '../../utils/Themes';
import Contact from './index';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
test.each([
  ['ok', async () => ({ ok: true, json: async () => ({ success: true }) }), 'Your message was sent', ''],
  ['rejected', async () => ({ ok: false, json: async () => ({ success: false, message: 'x' }) }), "didn't send", 'Line one'],
  ['offline', async () => { throw new TypeError('net'); }, "didn't send", 'Line one'],
])('%s', async (_, reply, text, left) => {
  const calls = [];
  global.fetch = async (u, o) => { calls.push([u, JSON.parse(o.body)]); return reply(); };
  const el = document.createElement('div'); document.body.appendChild(el);
  await act(async () => { createRoot(el).render(<ThemeProvider theme={darkTheme}><Contact /></ThemeProvider>); });
  const f = el.querySelector('form');
  el.querySelector('#name').value = 'Test'; el.querySelector('#email').value = 'a@b.co';
  el.querySelector('#subject').value = 'Hi'; el.querySelector('#message').value = 'Line one';
  await act(async () => { f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); await new Promise(r => setTimeout(r, 50)); });
  expect(el.querySelector('[role=status]').textContent).toContain(text);
  expect(el.querySelector('#message').value).toBe(left);
  expect(calls).toEqual([['https://api.web3forms.com/submit', { name: 'Test', email: 'a@b.co', subject: 'Hi', message: 'Line one', access_key: '6d6c3db1-5476-4091-b971-c84260b48bc0', from_name: 'Portfolio contact form' }]]);
  el.remove();
});
