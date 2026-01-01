// Use of OOP's concepts in Js like

// Classes & Objects - constructor function ( new keyword is used to create objects )
// Inheritance - extends keyword used to do this in classes
// Polymorphism - method overriding
// Encapsulation - Hiding a property
// Abstraction - Hiding a method

// Inheritance in classes in Js OOP's

// parent class
class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  eat() {
    return `${this.name} age:${this.age} is eating.`;
  }
}

// creating an instance
const animal1 = new Animal("Lion", 12);

console.log(animal1);
console.log(animal1.eat());
console.log("\n");

// Now we want to create a sub class that inherits all the
// properties and methods of the parent class

class Dog extends Animal {

}

// creating an instance
const tommy = new Dog("Tom", 4);

console.log(tommy);
console.log(tommy.eat());







// OOP's - polymorphism (method Overriding) in Js

// // parent class
// class Animal {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   eat() {
//     return `${this.name} age:${this.age} is eating.`;
//   }
// }

// // sub class
// class Dog extends Animal {
//   // polymorphism - method overriding
//   eat() {
//     return `${this.age} yrs old animal-${this.name} is now eating food.`;
//   }
// }

// // creating an instance
// const tommy = new Dog("Tom", 4);

// console.log(tommy);
// console.log(tommy.eat());






// OOP's - Encapsulation in Js
// Hiding a property → Encapsulation.
// Hiding a property (e.g., using # to make it private) is encapsulation. 
// It restricts access to the object's data to ensure the internal state is secure.

/*
Encapsulation refers to bundling data (properties) and methods (functions) together 
inside an object, while 
controlling access to them using access modifiers (public, private, etc.).
*/

// class Person {
//   #age; // Private field '#age' must be declared in an enclosing class
//   constructor(name, age) {
//       this.name = name;
//       this.#age = age; // private property
//   }
//   getAge() {
//       return this.#age;
//   }
// }

// const person1 = new Person('John', 30);
// console.log(person1.getAge()); // 30

// console.log(person1.name);// Jhon
// // Trying to directly access the private property (will fail)
// console.log(person1.age); // Undefined, since it's encapsulated






// OOP's - Abstraction in Js
// Hiding a method → Contributes to Abstraction.
// Hiding a method (e.g., making a method private using #) is often 
// related to abstraction because it hides internal logic, 
// exposing only essential functionality.


// class Car {
  
//   constructor(brand) {
//     this.brand = brand;
//     this.engineRunning = false;
//   }
  
//   // Abstract method to start the car
//   start() {
//     this.#igniteEngine();
//     return (`${this.brand} car started!\n`);
//   }
  
//   // Abstract method to stop the car
//   stop() {
//     this.#shutDownEngine();
//     return (`${this.brand} car stopped!`);
//   }
  
//   // Private method: Internal logic to start the engine (hidden from the user)
//   #igniteEngine() {
//     this.engineRunning = true;
//      console.log('\nEngine is now running...');
//   }
  
//   // Private method: Internal logic to stop the engine (hidden from the user)
//   #shutDownEngine() {
//     this.engineRunning = false;
//     console.log('Engine is now off...');
//   }
  
// }

// const myCar = new Car("Toyota");

// console.log(myCar);
// console.log(myCar.start());
// console.log(myCar.stop());
