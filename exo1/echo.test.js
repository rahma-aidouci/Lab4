const exf = require('./echo');

describe("echo tests", () => {
  test('print n times', () => {
    // fake function that replaces console.log so wa can count how many time it was called and what arguments were passed

    console.log = jest.fn();

    exf("hello", 3);

    //.toHaveBeenCalled() work only on mock(fake)functions to check how many times the function has been called
    expect(console.log).toHaveBeenCalledTimes(3);
    expect(console.log).toHaveBeenCalledWith("hello");
    
  });
});



 
