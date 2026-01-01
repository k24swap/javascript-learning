// file no - 01  - async-code.html


// Is Javascript a synchronous or asynchronous programming language ?
// synchronous programming vs asynchronous programming




// synchronous programming
// synchronous programming Javascript is single threaded

// console.log("Entered synchronous Programing ----- START!!!");

// for(let i=0; i<5000; i++) {
//   console.log("For loop now executed!");
// }

// console.log("Exited synchronous Programing ----- END!!!");


// console.log(`Above is a synchronous programming \n`);








// asynchronous coding

/*

setTimeout() in JavaScript

The setTimeout() function in JavaScript is used to execute a function 
after a specified delay (in milliseconds). 
It is commonly used for scheduling tasks to run asynchronously.

Syntax:
setTimeout(function, delay, param1, param2, ...);

function: The function to execute after the delay.

delay: The time in milliseconds before executing the function.

param1, param2, ... (optional): Additional parameters to pass to the function.


Example 1: Basic Usage

setTimeout(() => {
    console.log("Hello after 2 seconds!");
}, 2000);

🔹 This will print "Hello after 2 seconds!" after a delay of 2000ms (2 seconds).


Example 2: Passing Parameters

function greet(name) {
    console.log("Hello, " + name);
}

setTimeout(greet, 3000, "Mr. Swap"); // Executes after 3 seconds

🔹 Here, "Hello, Mr. Swap" will be printed after 3 seconds.


Example 3: Stopping setTimeout() with clearTimeout()
If you want to cancel a scheduled setTimeout(), you can use clearTimeout().

let timeoutId = setTimeout(() => {
    console.log("This will not run");
}, 5000);

clearTimeout(timeoutId); // Cancels the timeout

🔹 Since clearTimeout(timeoutId) is called before 5 seconds, the function is not executed.

Key Points
✅ setTimeout() is asynchronous, meaning it does not block the execution of other code.
✅ It is commonly used for delaying function execution or scheduling tasks.
✅ Use clearTimeout() to cancel a scheduled timeout.

*/


// asynchronous programming

// console.log("Entered Asynchronous Programing ----- START!!!");

// function greet(name) { 
//   console.log("\n" + "Asynchronous coding" + "\n" + "Hello " + name);
// }

// // setTimeout(function,TimeRanges,parameter1, parameter2, ...);
// setTimeout(greet, 3000, "Swap");

// console.log("Exited Asynchronous Programing ----- END!!!");


console.log(`\nBelow is a Asynchronous programming \n`);

console.log("Entered Asynchronous Programing ----- START!!!"); 

// setTimeout((name) => {
//   console.log("Asynchronous coding: Hello " + name + "!");
// }, 2000);

// I will get error output as 
// Asynchronous coding: Hello undefined



// setTimeout((name) => {
//   console.log("Asynchronous coding: Hello " + name + "!");
// }, 2000, "harshit"); // we need to pass the parameters here to assign them to our function




/*
The event loop coordinates the smooth execution of:
🔹 Synchronous code (executed in order)
🔹 Asynchronous tasks (handled via callback functions) 
*/

// // even if the delay time is 0, the code will execute after all the synchronous code is
// // executed and the call stack is empty.
// setTimeout((name) => {
//   console.log("Asynchronous coding: Hello " + name + "!");
// }, 0, "harshit"); 
// /*
// Entered Asynchronous Programing ----- START!!!
// Exited Asynchronous Programing ----- END!!!
// Asynchronous coding: Hello harshit! 
// */




// If you want to cancel a scheduled setTimeout(), you can use clearTimeout().

// let my_id = setTimeout((name) => {

//   console.log("Async - Hello " + name);

// }, 3000, "harshit");

// console.log(my_id); // NumericId ( 1 ) 

/*
Output:
Entered Asynchronous Programing ----- START!!!
1
Exited Asynchronous Programing ----- END!!!
Async - Hello harshit 
*/



let my_id = setTimeout((name) => {

  console.log("Async - Hello " + name);

}, 3000, "harshit");

for(let i=0; i<5000; i++) {
  console.log("For loop now executed!");
}

console.log("Time out is now cleared, nothing will happen after 3 sec!")
clearTimeout(my_id);

console.log("Exited Asynchronous Programing ----- END!!!"); 






console.log(`\n\n`);

// some more examples of setTimeout() for practice

// for (let i = 0; i < 10; i++) {
//   setTimeout(function() {
//     console.log(i);
//   });
// }

/*
output:
0
1
2
3
4
5
6
7
8
9

Why does this happen?
let is block-scoped, meaning a new i is created for each loop iteration.

Each setTimeout() captures a different instance of i, so when the function executes, it prints the correct value.

*/

// whenever var is there you will get the latest value of var in your function scope
for (var i = 0; i < 10; i++) {
  setTimeout(function() {
    console.log(i);
  });
}

/*
Output:
10 
10 
10 
10 
10 
10 
10 
10 
10 
10

Why does this happen?
var is function-scoped, meaning there is only one i variable shared across all loop iterations.

By the time setTimeout() executes (after the loop finishes), i is already 10.

Since setTimeout() is asynchronous, all callbacks reference the same i, which has now become 10.

*/
