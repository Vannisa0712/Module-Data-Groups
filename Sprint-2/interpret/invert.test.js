const invert = require("./invert.js");

test("swaps keys and values", () => {
  expect(invert({ a: 1, b: 2 })).toEqual({ 1: "a", 2: "b" });
});

test("returns an empty object for an empty object", () => {
  expect(invert({})).toEqual({});
});

test("uses the last key when multiple keys share a value", () => {
  expect(invert({ first: "same", second: "same" })).toEqual({
    same: "second",
  });
});
