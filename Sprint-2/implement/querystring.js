function parseQueryString(queryString) {
  const queryParams = {};
  if (queryString.length === 0) {
    return queryParams;
  }

  for (const pair of queryString.split("&")) {
    if (pair.length === 0) {
      continue;
    }

    const separatorIndex = pair.indexOf("=");
    const key = separatorIndex === -1 ? pair : pair.slice(0, separatorIndex);
    const value = separatorIndex === -1 ? "" : pair.slice(separatorIndex + 1);
    Object.defineProperty(queryParams, key, {
      value,
      writable: true,
      enumerable: true,
      configurable: true,
    });
  }

  return queryParams;
}

module.exports = parseQueryString;
