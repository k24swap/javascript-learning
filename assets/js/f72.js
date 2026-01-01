console.log(this);

console.log(`In JavaScript, the 'this' keyword is a reference to the context in which a function is executed. Its value can change depending on where and how the function is called. Here are some key points about how this works in different situations:
1. Global Context

    When used outside of any function or object, this refers to the global object (window in browsers, global in Node.js).

javascript

console.log(this); // In the browser, this will log the window object.`);

function myFunc() {
  console.log("\n");
  console.log("Hello Test!");
}

myFunc(); // window object is calling this function myFunc()
// window.myFunc(); // its the same thing

// console.log(this) will return window object only.

function myFunc2() {
  console.log("\n");
  console.log(this);
  console.log("\n");
}

myFunc2(); 


console.log(`sometimes we need to make our function work in the natural was as it is, so we don't want 'this' keyword to refer to the window object as this can affect our code and its execution to stop all this we use "use strict" to make our code work as per our lines only, there is no influence of the global objects like window object.`);
console.log("\n");

function myFuncST() {
  "use strict";
  console.log("\n");
  console.log(this); // undefined
}

myFuncST();
