// Making new object with the help of contructor function and new keyword

// constructor function - naming convension first letter is always Capital
// eg: CreateUser, Person, etc.

/* A constructor function in JavaScript is a special type of function 
used to create and initialize objects. 
When you use the new keyword with a constructor function, 
it creates a new object and sets up inheritance through the prototype chain. */
function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Using prototype to store methods
/* The prototype is an object associated with a constructor function. 
Any methods or properties attached to the prototype 
are shared among all instances of the object created by the constructor. */
Person.prototype.sayHello = function () {
  return `Hi Greetings my name is ${this.name} and age is ${this.age}`;
}





/* The new keyword in JavaScript is used to create 
a new instance of an object from a constructor function. 

When you use the new keyword with a constructor function, 
it performs several essential tasks:

1) It creates a new, empty object {} Without new, no object is automatically created.
2) It Sets the this Context - properties and methods to the New Object being created.
3) Linking the New Object's __proto__ to the Constructor's Prototype (prototype inheritance)

One of the most important things the new keyword does is set up prototype inheritance. 
The new object's internal [[Prototype]] (commonly accessed as __proto__) 
is linked to the constructor function’s prototype.

This means that any methods or properties defined on the constructor's prototype 
will be available to the new object through prototype inheritance.

*/

// Creating an instance of CreateUser (constructor function)
const user1 = new Person("Swap", 29);
const user2 = new Person();

console.log(user1);
console.log(user1.sayHello());

console.log("\n");
console.log(user2); /* Here it first creates and empty object {}
then it sets the this conetxt into the new empty object, this means that
all the properties and methods inside our constructor function are now given inside
the new object being created.
After this the methods inside the prototype of constructor function are linked
with the __proto__ of the new object being created with the help of new keyword.
This means that now finally all the properties and methods inside constructor function
are now avaialble in the new Object. */
console.log(user2.sayHello());

