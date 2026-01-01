// In Js function ===> function + Object

function hello() {
  console.log("Hello World");
}

// normal wokring of a function
console.log(hello);
hello();

console.log("\n");

// In Js function ===> function + Object

// by default property of a function is also - name a part from call(),apply(),bind()

console.log(hello.name); // function.name

// we can add our own properties also to the function

hello.myOwnProperty = "This is my own custom property for my function";

console.log("\n");
console.log(hello.myOwnProperty);

// only functions provide prototype property not objects or arrays

console.log("\n");
console.log(hello.prototype); // output is an empty {} object that can be used to store extra data
// it can be used to store properties and methods

hello.prototype.newProperty = "THis is NEW Property inside prototype";

hello.prototype.sing = function () {
  return "Hey la la la la !";
}

console.log("\n");
console.log(hello.prototype.newProperty);
console.log(hello.prototype); // {newProperty: 'THis is NEW Property inside prototype'}
console.log("\n");
console.log(hello.prototype.sing());
