const { scores, avg } = require('./fileImport');

test('calculate the correct average', () => {
  expect(scores).toEqual([1, 2, 3, 4, 5]);
  expect(avg).toBe(3);
});