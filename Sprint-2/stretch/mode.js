// Stage 1: track the frequency of each numeric value.
function trackFrequencies(list) {
  const freqs = new Map();

  for (const num of list) {
    if (typeof num !== "number") {
      continue;
    }

    freqs.set(num, (freqs.get(num) || 0) + 1);
  }

  return freqs;
}

// Stage 2: find the value with the highest frequency.
function findMode(freqs) {
  let maxFreq = 0;
  let mode;
  for (const [num, freq] of freqs) {
    if (freq > maxFreq) {
      mode = num;
      maxFreq = freq;
    }
  }

  return maxFreq === 0 ? NaN : mode;
}

function calculateMode(list) {
  return findMode(trackFrequencies(list));
}

module.exports = calculateMode;
