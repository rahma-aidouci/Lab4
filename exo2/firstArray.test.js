const first = require('./firstArray');



test('returns first n elements', () => {
  expect(first([1, 2, 3, 4], 2)).toEqual([1, 2]);
});
