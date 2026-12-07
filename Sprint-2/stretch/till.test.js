const totalTill = require("./till.js");

test("returns the total value of coins in pounds", () => {
  expect(
    totalTill({
      "1p": 10,
      "5p": 6,
      "50p": 4,
      "20p": 10,
    }),
  ).toBe("£4.4");
});

test("returns zero pounds for an empty till", () => {
  expect(totalTill({})).toBe("£0");
});
