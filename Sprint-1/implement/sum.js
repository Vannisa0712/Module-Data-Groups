function sum(elements) {
  if (!Array.isArray(elements)) {
    return 0;
  }

  return elements
    .filter((element) => typeof element === "number" && Number.isFinite(element))
    .reduce((total, element) => total + element, 0);
}

module.exports = sum;
