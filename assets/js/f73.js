// use of methods call(), apply() & bind() in Js



// call()



console.log(`In JavaScript, the call() method is a built-in function that allows you to invoke a function with a specific this value and arguments provided individually. It’s often used to borrow methods from one object and use them on another, or to invoke a function with a different this context. 
  
Syntax: function.call(thisArg, arg1, arg2, ...)
  thisArg: The value to be passed as the this context to the function. If null or undefined is passed, the global object (or window in browsers) will be used.
  arg1, arg2, ...: Arguments that the function will receive.

`);



// Example 1 - Using call() to change this context


function greet() {
  console.log("Hello my dear!");
}

// Traditional way of calling a function
greet();

console.log(`But we can also call this function with call() method
  
  `);

console.log(`Behavior of $ {this.name} in greetPerson.call()

When you run greetPerson.call() without any arguments:

    In Non-Strict Mode (old Browsers):
        In non-strict mode, this is bound to the global object (window in browsers). However, if this.name does not exist on the global object, $ {this.name} will resolve to undefined.

    In Non-Strict Mode (Modern Browsers):
        In non-strict mode, this is bound to the global object (window in browsers). However, if this.name does not exist on the global object, $ {this.name} will resolve to an empty string, which might result in an empty space or no visible output for that part.

    In Strict Mode:
        If you're in strict mode, this is undefined, and attempting to access this.name would throw a TypeError.
        `);

function greetPerson() {
  // "use strict"
  console.log(`Hello my dear ${this.name}!`);
}

const person = {
  name: "harshit"
};

// function.call(thisArg, arg1, arg2, ...)
greetPerson.call(); // if we want we can call any function like this also
console.log(`
Now with call(thisArg) - greetPerson(person)`);
greetPerson.call(person);




// Example 2: Using call() to borrow a method

const person1 = {
  fullName: function() {
    console.log(`The first name is: ${this.firstName} & the last name is: ${this.lastName}`);
  }
};

const person2 = {
  firstName: "swap",
  lastName: "Kapoor"
};

console.log("\n\n");
console.log(person1.fullName);
console.log("\n");
person1.fullName();
console.log("\n");
// now using call() to give context of this argument
person1.fullName.call(person2);



// Example 3: Using call() with arguments

console.log("\n");

function add(a,b) {
  return a+b;
}

console.log(add.call());
console.log("\n");
console.log(add.call(null,4,6));
console.log("\n");







// apply()



console.log(`The apply() method in JavaScript is very similar to the call() method, with the key difference being how arguments are passed to the function. Instead of passing arguments individually like call(), apply() takes an array or an array-like object as its second parameter.
  
  Syntax: function.apply(thisArg, [argsArray]);
  
  thisArg: The value to be passed as the this context to the function. If null or undefined is passed, the global object (or window in browsers) will be used.
  argsArray: An array or array-like object containing the arguments that the function will receive.`);
  
  
  
  // Example 1: Using apply() to change this context
  
  function applyGreeting(greeting, punctuation) {
    console.log( greeting + " my name is: " + this.name + "" + punctuation);
  }
  
  const applyPerson = {
    name: "Swapnil"
  };
  
  // function.apply(thisArg, [argsArray]);
  console.log("\n");
  applyGreeting.apply(applyPerson, ["Hello", "!"]);
  



  // Example 2: Using apply() to borrow a method

  const applyPerson1 = {
    about: function() {
      console.log(`Hello my name is ${this.firstName} ${this.lastName}.`);
    }
  };

  const applyPerson2 = {
    firstName: "Mona",
    lastName: "Gupta" 
  }

  console.log("\n");
  // applyPerson1.about().apply(applyPerson2); mistake
  console.log(applyPerson1.about);
  applyPerson1.about.apply(applyPerson2);
  console.log("\n");
  
  
  
  // Example 3: Using apply() with arrays of arguments
  
  function applyAdd(a,b) {
    console.log(a+b);
  }
  
  console.log(applyAdd.apply());
  applyAdd.apply(null);
  console.log("\n");
  applyAdd.apply(null,[6,4]);
  console.log("\n");









  // bind()




  console.log(`The bind() method in JavaScript is another way to control the this context of a function. However, unlike call() and apply(), which immediately invoke the function, bind() returns a new function with a specified this value and optional arguments, allowing you to invoke the function later.`);
  console.log(`Synax: const boundFunction = function.bind(thisArg, arg1, arg2, ...)`);

  console.log("\n");



  // Example 1: Using bind() to set this context

  function bindGreeting(greeting, punctuation) {
    console.log(`${greeting} my name is ${this.name}${punctuation}`);
  }

  const bindPerson = {
    name: "Harshit"
  }

  const bindFunctionGreet = bindGreeting.bind(bindPerson);
  console.log("\n");
  console.log(bindFunctionGreet);
  // when we call this it gets the this context but does not get the args that is why it sends the args value as undefined.
  bindFunctionGreet(); 
  console.log("\n");
  bindFunctionGreet("Hello", "!");





  // Example 2: Pre-setting Arguments with bind()



  function bindMultiply(a,b) {
    return a*b;
  }

  const bindFunctionResult = bindMultiply.bind(null, 2); // Pre-set `a` to 2
  console.log("\n");
  console.log(bindFunctionResult(5));





  // Example 3: Binding a Method to an Object


  console.log("\n");

  const bindPerson2 = {
    name: "Mona",
    intro: function() {
      console.log(`Hello my name is ${this.name}!`);
    }
  };

  // this contains the whole function with this context of bindPerson2 object
  const bindFunctionIntro = bindPerson2.intro.bind(bindPerson2); 
  console.log("\n");
  bindFunctionIntro();