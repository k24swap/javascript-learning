
// ternary operator

// var age = 11;
var age = 9;
var drink;

if(age>10) {
  drink = "Coffee";
}
else {
  drink = "Milk";
}

console.log("Your age is: "+ age + " so you can drink: " + drink);

// All of the above can be achieved by using ternary operator for drink variable

// var age = 4;
var age = 11;

// used ternary operator to use the if else condition in one line only
var drink = age>10 ? "Coffee" : "Milk"; // syntax: condition ? "true value here" : "false value here"

console.log("\nYour age is: "+ age + " so you can drink: " + drink);
