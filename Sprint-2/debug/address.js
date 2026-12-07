// Prediction: this logs "My house number is undefined" because address[0]
// looks for a property named "0", which the address object does not have.
// Explanation: houseNumber is a named property, so access it with
// address.houseNumber (or address["houseNumber"]).

// This code should log out the houseNumber from the address object
// but it isn't working...
// Fix anything that isn't working

const address = {
  houseNumber: 42,
  street: "Imaginary Road",
  city: "Manchester",
  country: "England",
  postcode: "XYZ 123",
};

console.log(`My house number is ${address.houseNumber}`);
