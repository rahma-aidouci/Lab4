const chunk = require('./chunk');

describe("chunk() tests", () => {

  test("splits array into chunks of given size", () => {
    const arr = [1, 2, 3, 4, 5];
    expect(chunk(arr, 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(chunk(arr, 3)).toEqual([[1, 2, 3], [4, 5]]);
  });

});
