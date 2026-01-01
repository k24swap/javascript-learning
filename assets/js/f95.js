// file no - 4


/* let & const Case

Hoisting with TDZ: Variables declared with let (and const) are also hoisted, 
but they remain uninitialized until the execution reaches their declaration. 
This uninitialized period is called the temporal dead zone (TDZ).

Accessing the variable during the TDZ causes a ReferenceError.

Execution: When console.log(firstName); is executed, 
the variable firstName is still in the TDZ because 
the interpreter has not yet reached the 
let firstName = "Harshit"; declaration.

As a result, this code throws a ReferenceError. 
Uncaught ReferenceError: Cannot access 'LastName' before initialization */

// global memory 
// firstName : uninitialized

console.log(typeof firstName);
console.log(firstName); // Uncaught ReferenceError: Cannot access 'firstName' before initialization
// let firstName;
// const firstName;
// let firstName = "Harshit";
// const firstName = "Harshit";
// console.log(firstName);
 