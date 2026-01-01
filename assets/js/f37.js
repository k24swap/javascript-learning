// difference between dot and bracket notation

// const person = {
//   name: "harshit",
//   age: 30,
//   person hobbies: ["games","sleping"]
// };

// In javascript spaces are not allowed so the person hobbies is not valid

const key = "email";

const person = {
  name: "harshit",
  age: 30,
  // "age": 30, 
  // by default this is in double quotes only so both the 
  // lines means the same
  "person hobbies": ["games","sleping"]
};

console.log(person);
// console.log(person.name);
// console.log(person.person hobbies); 
// this will throw an error
// to access this property we will need [] bracket notaion not dot notation

// console.log(person["person hobbies"]);
// console.log(person["age"]);
// console.log(person["name"]);

// // person.key = "myemail@gmail.com"; // dot notation
// person["key"] = "myemail@gmail.com"; // brackets notation
// here we have created a property "key" for object - person 
// with value "myemail@gmail.com"

// console.log(person);

console.log("\n\n");

person[key] = "myemail@gmail.com"; // brackets notation
// here we have created a new property for object - person but
// with the help of a variable or const key that store's the name
// of the new property "email" for the object - person.


console.log(person);

