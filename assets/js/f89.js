// Polymorphism - Method Overriding in classes in OOP's Js

/* In JavaScript, the super keyword is used in object-oriented programming (OOP) 
to call functions on parent class. It's particularly useful in class inheritance, 
where a child class needs to access properties or methods from its parent class.

1. Calling Parent Constructor - When a class extends another class, 
the child class can use the super() function to call the parent class's constructor.

2. Calling Parent Methods - In addition to constructors, super can be used 
to call methods defined in the parent class that might be overridden in the child class. 
*/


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


// sub class
// Now if we want to add a new property inside Dog class but also want to keep the 
// properties of the Animal classes also.

class Dog extends Animal {

  constructor(name, age, speed) {
    super(name, age); // super() 
    this.speed = speed;
  }

  eat() {
    return `[method overriding]\nDog - ${this.name} age:${this.age} is eating.`;
  }

  run() {
    console.log(`${super.eat()} \n\n`); // parent class method call
    console.log(`${this.eat()} \n\n`); // sub class method call 
    return `[${this.name}] is running at a speed of ${this.speed}Kmph.`;
  }

}

// creating an instance
const tommy = new Dog("Tommy", 4, 45);

console.log(tommy);
// console.log("\n");
// console.log(tommy.eat());
console.log("\n");
console.log(tommy.run());