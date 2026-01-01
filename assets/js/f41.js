// object destructuring

const person = {
      name: "Harshit",
      "age": 30,
      "person hobbies": ["Games", "sleeping"], //extra property
      "person hobbies extra": ["Reading", "Coding"] //extra property
};

// var myName = person["name"];
// var myAge = person["age"];
// var myHobbies = person["person hobbies"];

// console.log(person);
// console.log("\n");
// console.log(myName);
// console.log(myAge);
// console.log(myHobbies);

// destructuring of array
// var [A,B,...C] = array;

// destructuring of an object
var {name:myName, age:myAge, ...myHobbies} = person;

console.log(person);
console.log("\n");
console.log(myName);
console.log(myAge);
console.log("\n");
console.log(myHobbies);
