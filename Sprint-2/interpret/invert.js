// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}

// a) What is the current return value when invert is called with { a : 1 }
// Answer: Before the fix, it returned { key: 1 }.

// b) What is the current return value when invert is called with { a: 1, b: 2 }
// Answer: Before the fix, it returned { key: 2 }, because each loop iteration
// overwrote the same "key" property.

// c) What is the target return value when invert is called with {a : 1, b: 2}
// Answer: { "1": "a", "2": "b" }.

// c) What does Object.entries return? Why is it needed in this program?
// Answer: Object.entries({ a: 1, b: 2 }) returns [["a", 1], ["b", 2]].
// It lets the loop access each original key and value.

// d) Explain why the current return value is different from the target output
// Answer: The original code used the literal property name "key" rather than
// using the current value as the new key, so it overwrote "key" each iteration.

// e) Fix the implementation of invert (and write tests to prove it's fixed!)
// Answer: The loop now assigns invertedObj[value] = key. Tests are in
// invert.test.js.
