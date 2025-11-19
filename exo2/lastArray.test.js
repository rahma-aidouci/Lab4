const last = require('./lastArray');

describe("last() tests", () => {

    test('returns last n elements', () => {
  expect(last([1, 2, 3, 4], 2)).toEqual([3, 4]);
  });

});
