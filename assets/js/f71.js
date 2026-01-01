// methods - use of this object

// const person = {
//   firstName: "swapnil",
//   age: 29,
//   about: function() {
//     console.log("The person name is harshit and age is 29");
//   }
// };

// console.log(person.about);
// console.log("\n");
// person.about();




// console.log("\n");
// console.log(`Now i want to make the name and age dynamic so that whatever name is changed in firstName property and age property that automatically gets updated inside this about property function()`);

// const person = {
//   firstName: "swapnilK",
//   age: 29,
//   about: function() {
//     console.log(this);
//     console.log("\n");
//     console.log(`The person name is: ${this.firstName} and age is: ${this.age}`);
//   }
// };

// console.log("\n");
// person.about();




// Now we will do all this with the help of a seperate function

const personalInfo = function() {
  console.log("The person name is: " + this.firstName + " and age is: " + this.age + "\n");
};

const person1 = {
  firstName: "harshit",
  age: 26,
  about: personalInfo
};

const person2 = {
  firstName: "swapnil",
  age: 29,
  about: personalInfo
};

const person3 = {
  firstName: "mona",
  age: 28,
  about: personalInfo
};

personalInfo();
person1.about();
person2.about();
person3.about();
