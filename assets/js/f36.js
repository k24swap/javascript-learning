// object is a reference type
// arrays are good but not sufficient for real world data.
// object store key value pair.
// object don't have indexing.

// how to create an object
const person = {
  name: "harshit",
  age: 30,
  hobbies: ["music","games","sleeping"]
};

console.log(person);

// how to access data from an object

console.log(person.name);
console.log(person.age);
console.log(person.hobbies);
console.log(person.hobbies[0]);
console.log(person.hobbies[1]);
console.log(person.hobbies[2]);

// how to add key value pair to an object

person.gender = "male";
console.log(person);
