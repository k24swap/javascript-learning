// use of static properties and static methods in classes OOP's in Js

// In Js a class only has direct access to static properties and methods.
// It cannot access normal instance methods directly
// It will give Uncaught TypeError: Calculator.multiply is not a function

class Calculator {

  // Instance property (defined in the constructor)
  constructor(a, b) {
    this.value1 = a;
    this.value2 = b;
  }

  // Static property ( defined in the class - can only be used by class not instance )
  static pi = 3.14159;

  // static method
  static add(val1, val2) {
    return (val1 + val2);
  }

  // Instance method
  multiply() {
    return `${this.value1}` * `${this.value2}`; 
  }

}

// Static methods and properties are tied to the class itself, not to instances

console.log(Calculator.pi); // accessed static property
// Calculator.add(5, 10) works because 
// add is a static method, called directly on the Calculator class.
console.log(Calculator.add(5,10));

// console.log(Calculator.multiply()); // Uncaught TypeError: Calculator.multiply not a function

// Instance methods

const myCalc = new Calculator(5, 10);
console.log(`\n`);

// Trying to call a static method on an instance (this will throw an error)
// console.log(myCalc.add(5, 10)); // Error: myCalc.add is not a function

console.log(myCalc);

console.log(myCalc.pi);

// calc.multiply(5, 10) works because multiply is an instance method, 
// called on an object of the class.
console.log(myCalc.multiply());
