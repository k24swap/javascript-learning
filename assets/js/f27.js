// arrays push and pop

// arrays shift and unshift


var fruits = ["Apple", "Banana", "Cherry"];
console.log(fruits);

// push

fruits.push("Mango");
console.log(fruits);

// pop

var myPOP = fruits.pop();
console.log(fruits);
console.log("The element removed or poped from the array is: " + myPOP);

// unshift

fruits.unshift("Mango");
console.log(fruits);

// shift

var myShift = fruits.shift();
console.log(fruits);
console.log("The value that has been removed or shifted from the starting position of the array is: " + myShift);


// push and pop is faster in comparison with unshift and shift