// Prediction: the title and serving count print, but the recipe prints as
// "[object Object]" instead of showing its ingredients.
// Explanation: a plain object does not automatically format its properties
// when interpolated into a string; use recipe.ingredients to access the array.

// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

console.log(`${recipe.title} serves ${recipe.serves}
  ingredients:
${recipe.ingredients.join("\n")}`);
