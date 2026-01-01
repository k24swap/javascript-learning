// file no - 05 - promise.html


// Intro to promises


console.log("Promises in asynchronous programming!");
console.log("Script Start!");

/*

A Promise in JavaScript is an object that represents the eventual completion (or failure) of an asynchronous operation. 
It acts as a placeholder for the result, which may be available now, later, or never.

A promise contains future value.

Why Use Promises?
✅ Avoid Callback Hell (nested callbacks that make code unreadable).

✅ Better Error Handling compared to callbacks.

✅ More readable & scalable asynchronous code.


Promise States
A Promise can be in one of three states:

Pending → Initial state (waiting for result).

Fulfilled → Operation completed successfully (resolve() is called).

Rejected → Operation failed (reject() is called).

*/


/*
Creating a Promise
You create a promise using the Promise constructor, 
which takes a function with two parameters: resolve (for success) and reject (for failure).
*/

const myArr = ["chips", "tea", "salt", "vegetables", "rice"];
// const myArr = ["chips", "tea", "vegetables", "rice"];

// Creating a Promise
// a promise is future value, executor function()=>{} with 2 para which are both functions()
let myPromise = new Promise((resolve, reject) => {

  // we want to make fried rice for this we need salt, veg & rice
  if( myArr.includes("salt") && myArr.includes("vegetables") && myArr.includes("rice") ) {
    resolve("Fried Rice"); // we can put any value inside this resolve(any)
  }
  else {
    // reject("Error: Ingridients missing!"); // we can put any value inside this resolve(any)
    reject(new Error("Ingridients missing!")); // we can put any value inside this resolve(any)
  }

});

// console.log(myPromise); // Promise {<fulfilled>: 'Fried Rice'}

// Handling a Promise

myPromise.then((result) => {
  console.log("Enjoy your dish:", result);
}).catch((error) => {
  console.log(error);
}).finally(() => {
  console.log("Promise Operation Completed!");
});


/*

Handling a Promise

JavaScript Promises provide methods to handle asynchronous operations efficiently. 

The three main methods used with Promises are:

.then() → Handles successful promise resolution.

.catch() → Handles promise rejection (errors).

.finally() → Executes after promise completion (regardless of success or failure).


1. .then() Method
✅ Used to handle successful resolution of a promise.
It takes a callback function that executes when the promise is resolved.

Can return a new promise for chaining multiple asynchronous operations.

2. .catch() Method
❌ Used to handle errors (promise rejection).
If a promise is rejected, .catch() will handle it.

Prevents unhandled promise rejections.

3. .finally() Method
🔄 Executes after promise completion (resolved or rejected).
Used for cleanup operations like hiding loaders, closing database connections, etc.

Does not modify the promise value.

*/




/*
Promise Chaining
You can chain multiple .then() calls to handle sequential asynchronous operations. 
*/

let numPromise = new Promise((resolve, reject) => {
  resolve(10);
});

// console.log(numPromise); // Promise {<fulfilled>: 10}

numPromise.then((num) => {
  console.log(num); // 10
  return num * 2;
}).then((num) => {
  console.log(num); // 20
  return num * 3;
}).then((num) => {
  console.log(num); // 60
}).catch((error) => {
  console.log(error);
});




console.log("Script End!");

/* 

Output:

Script Start!
Script End!
Enjoy your dish: Fried Rice
10
20
Promise Operation Completed!
60

*/




/* 

why is my output coming like this

Script Start!
Script End!
Enjoy your dish: Fried Rice
10
20
Promise Operation Completed!
60

Answer:

This is happening because of how JavaScript handles asynchronous operations and the event loop. 

Let me explain why the output appears in that order:

When JavaScript runs your code, it executes synchronous code immediately and 
queues asynchronous operations (like Promises) to run later. 

Here's the sequence of events:

1. `console.log("Script Start!")` runs immediately (synchronous)
2. The two Promises are created and their executors run immediately
3. `console.log("Script End!")` runs immediately (synchronous)
4. Now JavaScript starts handling the Promise callbacks in the microtask queue
5. First, `myPromise` resolves with "Fried Rice" and logs "Enjoy your dish: Fried Rice"
6. Then `numPromise` starts its chain, logging "10" and returning 10*2
7. The next `.then()` in the `numPromise` chain logs "20" and returns 20*3
8. Then `myPromise`'s `.finally()` callback runs, logging "Promise Operation Completed!"
9. Finally, the last `.then()` in the `numPromise` chain logs "60"

The key insight is that when multiple Promises are resolved, 
their `.then()` callbacks are processed in the order they were triggered, 
but each Promise's chain doesn't complete all at once. 

Instead, JavaScript processes one `.then()` callback from each Promise chain 
before moving to the next one in a round-robin fashion.

That's why "Promise Operation Completed!" appears between "20" and "60" instead 
of right after "Enjoy your dish: Fried Rice".

Round-robin is a scheduling or allocation method where items are handled in a circular, 
sequential manner. In the context of JavaScript's handling of Promises and the event loop:
Round-robin scheduling means that when multiple asynchronous tasks (like Promise callbacks) 
are ready to be executed, JavaScript doesn't complete all callbacks from one Promise chain 
before moving to the next. Instead, it takes one task from each queue in rotation.

Instead of emptying all callbacks from one Promise before moving to the next, 
JavaScript takes one callback from the first Promise, then one from the second, and so on

*/