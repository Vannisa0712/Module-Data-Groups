// totalTill takes an object representing coins in a till

// Given an object of coins
// When this till object is passed to totalTill
// Then it should return the total amount in pounds

function totalTill(till) {
  let total = 0;

  for (const [coin, quantity] of Object.entries(till)) {
    total += Number.parseInt(coin, 10) * quantity;
  }

  return `£${total / 100}`;
}

const till = {
  "1p": 10,
  "5p": 6,
  "50p": 4,
  "20p": 10,
};
const totalAmount = totalTill(till);

// a) What is the target output when totalTill is called with the till object
// Answer: "£4.4" (the coins total 440 pence).

// b) Why do we need to use Object.entries inside the for...of loop in this function?
// Answer: It returns [coin, quantity] pairs so the loop can use both values.

// c) What does coin * quantity evaluate to inside the for...of loop?
// Answer: Before the fix, it evaluated to NaN because coin includes the "p"
// suffix (for example, "1p" cannot be converted to a number).

// d) Write a test for this function to check it works and then fix the implementation of totalTill
// Answer: The coin value is now parsed as pence before multiplying; see till.test.js.

module.exports = totalTill;
