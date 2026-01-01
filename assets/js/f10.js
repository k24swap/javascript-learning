// template string

var age = 24;
var firstName = "harshit";

// My name is harshit and my age is 24

// Javascript normal way to use strings and variables
var aboutMe = "My name is " + firstName + " and my age is " + age;
console.log(aboutMe);



// Javascript template string way to use strings and variables
// ${}<--placeholder

aboutMe = `My name is ${firstName} and my age is ${age}`;
console.log(aboutMe);