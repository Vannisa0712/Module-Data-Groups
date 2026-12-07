// Prediction: this throws a TypeError because a plain object is not iterable,
//so the loop never logs any values.
// Explanation: use Object.values(author) to get an iterable array of its values.

// This program attempts to log out all the property values in the object.
// But it isn't working. Explain why first and then fix the problem

const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

for (const value of Object.values(author)) {
  console.log(value);
}
