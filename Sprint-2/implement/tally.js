function tally(items) {
  if (!Array.isArray(items)) {
    throw new TypeError("tally expects an array");
  }

  const counts = {};
  for (const item of items) {
    if (Object.prototype.hasOwnProperty.call(counts, item)) {
      counts[item] += 1;
    } else {
      Object.defineProperty(counts, item, {
        value: 1,
        writable: true,
        enumerable: true,
        configurable: true,
      });
    }
  }

  return counts;
}

module.exports = tally;
