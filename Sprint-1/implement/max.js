function findMax(elements) {
  if (!Array.isArray(elements)) {
    return -Infinity;
  }

  return elements
    .filter((element) => typeof element === "number" && Number.isFinite(element))
    .reduce((largest, element) => Math.max(largest, element), -Infinity);
}

module.exports = findMax;
