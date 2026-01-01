// file no - 2

console.log(this);
console.log(window);
console.log(`\n`);
console.log(myFunction); // ƒ myFunction() { console.log("This is myFunction!"); }
// console.log(myFunction()); // This is myFunction!
console.log(`\n`);
console.log(fullName); // undefined
console.log(`\n`);

// function decleration
function myFunction() {
  console.log("This is myFunction!");
}

var firstName = "Swap";
var lastname = "Kumar";
var fullName = firstName + " " + lastname;
console.log(fullName); // Swap Kumar
