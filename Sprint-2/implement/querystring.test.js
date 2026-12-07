// In the prep, we implemented a function to parse query strings.
// Unfortunately, it contains several bugs!
// Below is one test case for an edge case the implementation doesn't handle well.
// Fix the implementation for this test, and try to think of as many other edge cases as possible - write tests and fix those too.

const parseQueryString = require("./querystring.js");

test("parses querystring values containing =", () => {
  expect(parseQueryString("equation=x=y+1")).toEqual({
    "equation": "x=y+1",
  });
});

test("parses empty values and parameters without equals signs", () => {
  expect(parseQueryString("empty=&flag")).toEqual({
    empty: "",
    flag: "",
  });
});

test("ignores empty pairs and keeps the last duplicate value", () => {
  expect(parseQueryString("&a=1&&a=2&")).toEqual({
    a: "2",
  });
});

test("treats special property names as ordinary query keys", () => {
  const result = parseQueryString("__proto__=safe");

  expect(Object.prototype.hasOwnProperty.call(result, "__proto__")).toBe(true);
  expect(result.__proto__).toBe("safe");
});
