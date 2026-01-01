// for in loop in arrays

const fruits = ["Apple", "Banana", "Cherry", "Mango"];
const fruits2 = [];

for( var currentFruitIndex in fruits ) {
  console.log("The current Fruit Index is: " + currentFruitIndex);
  fruits2.push(fruits[currentFruitIndex]);
}

console.log(fruits2);
