// file no - 6


// lexical environment, scope chaining

/*

A lexical environment is a structure that holds 
Environment Record: Stores variable and function declarations.
Reference to the Outer Lexical Environment: Points to the parent lexical environment (if one exists).


A scope chain is the mechanism that works by traversing the lexical environments to find a variable.

When a variable is accessed in a function, 
- JavaScript first looks in the current lexical environment.
- If the variable isn't found, it moves to the outer lexical environment.
- This process continues until it reaches the global environment. 
- If the variable is still not found, ReferenceError is thrown. 
*/

// printName();

// const lastName = "Vashistha";

// const printName = function() {
//   const firstName = "Harshit";
//   console.log(firstName);
//   console.log(lastName);
// }

// printName();


// global lexical environment
const lastName = "Vashistha";  

const printName = function() { // function lexical environment
  const firstName = "Harshit";
  function myFunc() { // function scope
    console.log(firstName);
    console.log(lastName);
  }
  myFunc();
}

printName();

/* In JavaScript, closures are a way for functions to remember and access variables from their outer scope, even after the outer function has finished executing. Closures are created automatically whenever a function is defined inside another function.
A closure is formed when:

    An inner function is defined inside an outer function.
    The inner function remembers the variables in the outer function's scope, even if the outer function is no longer active. */