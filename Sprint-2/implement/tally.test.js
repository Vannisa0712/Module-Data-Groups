const tally = require("./tally.js");

/**
 * tally array
 *
 * In this task, you'll need to implement a function called tally
 * that will take a list of items and count the frequency of each item
 * in an array
 *
 * For example:
 *
 * tally(['a']), target output: { a: 1 }
 * tally(['a', 'a', 'a']), target output: { a: 3 }
 * tally(['a', 'a', 'b', 'c']), target output: { a : 2, b: 1, c: 1 }
 */

// Acceptance criteria:

// Given a function called tally
// When passed an array of items
// Then it should return an object containing the count for each unique item

// Given an empty array
// When passed to tally
// Then it should return an empty object
test("returns an empty object for an empty array", () => {
  expect(tally([])).toEqual({});
});

// Given an array with duplicate items
// When passed to tally
// Then it should return counts for each unique item
test("counts each unique item", () => {
  expect(tally(["a", "a", "b", "c"])).toEqual({
    a: 2,
    b: 1,
    c: 1,
  });
});

// Given an invalid input like a string
// When passed to tally
// Then it should throw an error
test("throws for non-array input", () => {
  expect(() => tally("a")).toThrow(TypeError);
});

test("counts items whose names are object prototype properties", () => {
  expect(Object.entries(tally(["__proto__", "constructor", "__proto__"]))).toEqual([
    ["__proto__", 2],
    ["constructor", 1],
  ]);
});
