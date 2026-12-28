import { classifyFeedback, SAMPLE_FEEDBACK } from './vocClassifier';

test('reads its own samples correctly', () => {
  const read = SAMPLE_FEEDBACK.map(({ text }) => classifyFeedback(text));
  expect(read.map((r) => r.sentiment)).toEqual(['negative', 'positive', 'negative']);
  expect(read.map((r) => r.primaryTheme)).toEqual(['Billing', 'Product', 'Account']);
});

test('matches whole words only', () => {
  expect(classifyFeedback('It feels great, I am happy').themes).toEqual(['General']);
});

test('understands a simple negation', () => {
  expect(classifyFeedback('I am not happy').sentiment).toBe('negative');
  expect(classifyFeedback("This isn't very helpful").sentiment).toBe('negative');
});

test('lists each matched word once', () => {
  expect(classifyFeedback('I was charged twice').highlights).toEqual(['charged']);
});
