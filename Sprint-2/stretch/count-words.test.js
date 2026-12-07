const countWords = require("./count-words.js");

test("counts words in a string", () => {
  expect(countWords("you and me and you")).toEqual({
    you: 2,
    and: 2,
    me: 1,
  });
});

test("ignores case and removes punctuation", () => {
  expect(countWords("Hello, hello! WORLD? world.")).toEqual({
    hello: 2,
    world: 2,
  });
});

test("orders words from most frequent to least frequent", () => {
  expect(Object.keys(countWords("one two two three three three"))).toEqual([
    "three",
    "two",
    "one",
  ]);
});

test("returns an empty object for a string with no words", () => {
  expect(countWords("!?.,")).toEqual({});
});

test("throws for non-string input", () => {
  expect(() => countWords(null)).toThrow(TypeError);
});
