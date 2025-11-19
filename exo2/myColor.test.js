const concatination = require('./myColor');

describe("concatination() tests", () => {

    test('string format', () => {
      const myColor = ["Red", "Green", "White", "Black"];
      const result=concatination(myColor);
      expect (result.toStringformat).toBe("Red,Green,White,Black")
      expect (result.join).toBe("RedGreenWhiteBlack")
  });

});