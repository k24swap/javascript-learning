// hoisting in js

// function hello() {
//   console.log("Hello World!");
// }

// hello();

// In JavaScript, hoisting is a behavior that allows 
// variable and function declarations to be moved to the 
// top of their containing scope during the compilation phase. 
// This means that you can use a variable or call a function 
// even before it is declared in your code. However, it's important 
// to note that 
// * only the declarations are hoisted, not the initializations *

// function declaration - hoisting  

hello();

function hello() {
  console.log("Hello World!!!");
}

// function initialization - No hoisting

// hello(); // error - uncaught referenceError: Cannot access 'hello' before initialization

// let hello = function() {
//   console.log("Hello World!");
// }

// hello(); // error - Uncaught TypeError: hello is not a function

// var hello = function() {
//   console.log("Hello World!");
// } 





// variable declaration - hoisting

// console.log(hello);
// var hello = "Hello WORLD!";
// console.log(hello);

// variable initialization - No hoisting

// console.log(hello);
// let hello = "Hello WORLD!";
// console.log(hello);

