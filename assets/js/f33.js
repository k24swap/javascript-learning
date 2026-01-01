// for of loop in arrays

const fruits = ["Apple", "Banana", "Cherry", "Mango"];
const fruits2 = [];

for( var currentFruitName of fruits ) {
  console.log("The current Fruit Name is: " + currentFruitName.toUpperCase());
  fruits2.push(currentFruitName);
}

console.log(fruits2);
