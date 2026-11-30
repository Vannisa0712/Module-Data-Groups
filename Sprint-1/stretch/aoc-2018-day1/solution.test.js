const {
  calculateFrequency,
  findRepeatedFrequency,
  solve,
} = require("./solution");

describe("Advent of Code 2018 Day 1", () => {
  test("calculates example frequencies", () => {
    expect(calculateFrequency([+1, -2, +3, +1])).toBe(3);
    expect(calculateFrequency([+1, +1, +1])).toBe(3);
    expect(calculateFrequency([+1, +1, -2])).toBe(0);
    expect(calculateFrequency([-1, -2, -3])).toBe(-6);
  });

  test("finds the first repeated frequency", () => {
    expect(findRepeatedFrequency([+1, -1])).toBe(0);
    expect(findRepeatedFrequency([+3, +3, +4, -2, -4])).toBe(10);
    expect(findRepeatedFrequency([-6, +3, +8, +5, -6])).toBe(5);
    expect(findRepeatedFrequency([+7, +7, -2, -7, -4])).toBe(14);
  });

  test("solves both parts from string input", () => {
    expect(solve("+1\n-1")).toEqual({
      partOne: 0,
      partTwo: 0,
    });
  });

  test("returns no repeated frequency for an empty or zero-change input", () => {
    expect(findRepeatedFrequency([])).toBeUndefined();
  });
});
