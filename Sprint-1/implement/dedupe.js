function dedupe(elements) {
  if (!Array.isArray(elements)) {
    return [];
  }

  return [...new Set(elements)];
}

module.exports = dedupe;
