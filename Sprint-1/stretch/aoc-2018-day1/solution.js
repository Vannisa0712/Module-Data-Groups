const fs = require("fs");
const path = require("path");

function parseFrequencyChanges(input) {
  if (typeof input === "string") {
    return input
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((value) => Number(value));
  }

  if (!Array.isArray(input)) {
    return [];
  }

  return input
    .map((value) => (typeof value === "string" ? value.trim() : value))
    .filter((value) => value !== "")
    .map((value) => Number(value))
    .filter((value) => Number.isFinite(value));
}

function calculateFrequency(input) {
  return parseFrequencyChanges(input).reduce((frequency, change) => frequency + change, 0);
}

function findRepeatedFrequency(input) {
  const changes = parseFrequencyChanges(input);
  const seen = new Set([0]);
  let frequency = 0;

  if (changes.length === 0) {
    return undefined;
  }

  while (true) {
    for (const change of changes) {
      frequency += change;
      if (seen.has(frequency)) {
        return frequency;
      }
      seen.add(frequency);
    }
  }
}

function solve(input) {
  return {
    partOne: calculateFrequency(input),
    partTwo: findRepeatedFrequency(input),
  };
}

if (require.main === module) {
  const inputPath = path.join(__dirname, "input.txt");
  const input = fs.readFileSync(inputPath, "utf8");
  const answer = solve(input);
  console.log(`Part One: ${answer.partOne}`);
  console.log(`Part Two: ${answer.partTwo}`);
}

module.exports = calculateFrequency;
module.exports.calculateFrequency = calculateFrequency;
module.exports.parseFrequencyChanges = parseFrequencyChanges;
module.exports.findRepeatedFrequency = findRepeatedFrequency;
module.exports.solve = solve;
module.exports.solvePartOne = calculateFrequency;
module.exports.solvePartTwo = findRepeatedFrequency;