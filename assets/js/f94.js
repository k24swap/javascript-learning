// file no - 3

console.log(this);
console.log(window);
console.log(`\n`);
console.log(myFunction); // undefined
// console.log(myFunction()); // Uncaught TypeError: myFunction is not a function
console.log(`\n`);
console.log(fullName); // undefined
console.log(`\n`);

// function expression
// var myFunction = function() {
//   console.log("This is myFunction!");
// } 

// OR

// arrow function
var myFunction = () => {
  console.log("This is myFunction!");
}

console.log(myFunction());
console.log(`\n`);

var firstName = "Swap";
var lastname = "Kumar";
var fullName = firstName + " " + lastname;
console.log(fullName); // Swap Kumar
