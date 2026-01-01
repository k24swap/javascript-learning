// getter & setter in class OOP's in JS

/* In Object-Oriented Programming (OOP) in JavaScript, 
getters and setters are special methods used 
to access and update the properties of an object. 
These methods provide controlled access to the properties, 
allowing you to add custom logic when getting or setting a value, 
rather than just directly accessing or modifying it. */


// class Person {

//   constructor(firstName, lastName, age) {
//     this.firstName = firstName;
//     this.lastName = lastName;
//     this.age = age;
//   }

//   fullName() {
//     return `[${this.firstName} ${this.lastName}]`;
//   }
//   myAge() {
//     return `[${this.firstName} ${this.lastName}] age is ${this.age}`;
//   }

// }

// // creating instance of Person class contructor
// const person1 = new Person("swap", "kumar", 29);
// console.log(person1);
// console.log(person1.fullName());
// console.log(person1.myAge());

// the above is the normal way to work with classes property and methods

// Now we want to make our methods accessable the same way as a property in a class
// to do so we use getter & setter in classes



class Person {
  
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }

  // // Normal method that takes 2 parameters to change the 
  // // firstName, lastName property values
  // setfullName(firstN, lastN) {
  //   this.firstName = firstN;
  //   this.lastName = lastN;
  // }

  // Getter method for the fullName property
  get fullName() {
    return `[${this.firstName} ${this.lastName}]`;
  }
  

  // Now using setter() method for modifying the firstName, lastName property
  // Setter for the fullName property
  // In JavaScript by design, setter() can only take one argument.

  set fullName(name) { 

    // const nameParts = name.split(" "); // "Mona Gupta" -> ["Mona", "Gupta"]
    // this.firstName = nameParts[0];
    // this.lastName = nameParts[1];

    const [firstN1, lastN2] = name.split(" "); // through destructuring directly
    this.firstName = firstN1;
    this.lastName = lastN2;

  }


}

// // creating instance of Person class contructor
const person1 = new Person("swap", "kumar", 29);
console.log(person1);
console.log("\n");
// now I can access my method the same way as a property in a class without calling them ()
console.log("Using getter() as a property =>perosn1.fullName");
console.log(person1.fullName); // using getter() method as a property


// console.log("\n");
// console.log("Using simple method" + "\n" + "=>perosn1.setfullName(arg1, arg2)");
// person1.setfullName("harshit", "Vashistha");
// // OR
// // person1.firstName = "Mona";
// // person1.lastName = "Gupta";
// console.log(person1.fullName);


console.log("\n");
console.log("Using setter() to modify the properties");
console.log('person1.fullName = "Mona Gupta"');
person1.fullName = "Mona Gupta"; // Using/calling the setter() method
console.log(person1.fullName);

