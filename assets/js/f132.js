// file no - 03  - async-code.html


// Understand callbacks in general



console.log("Understand callbacks in general");

/*

What is a Callback Function in JavaScript?
A callback function is a function that is passed as an argument to another function 
and is executed later, usually after some operation has completed.

Why Use Callbacks?
To handle asynchronous operations (e.g., API calls, file reading, timers).

To ensure that one function executes only after another has finished.

To improve code modularity and reusability.

*/

function greet(name, callback) {

  console.log(`Hello ${name}`);
  callback();

}

function goodBye() { // callback function
  console.log("GoodBye!");
}

greet("Swap", goodBye); // goodBye is passed as an argument to the greet()

/*

Output:

Hello Swap
GoodBye!

*/




console.log(`\n`);

function myFunc(callback) {

  console.log("Task 1 is completed!");
  callback();

}

myFunc(() => {
  console.log("Task 2 is completed!");
});






// we can also have multiple callback() in one function also as per our need
// we need to create a function that is used for adding 2 numbers with 2 callback 
// onSuccess , onFailure



console.log(`\n`);

// function getAdd2Numbers(number1, number2, callback) {

//   console.log(number1, number2);
//   callback(number1, number2);

// }

// function add2Numers(num1, num2) {

//   console.log(num1 + num2);

// }

// getAdd2Numbers(10, 20, add2Numers);






// we can also have multiple callback() in one function also as per our need

function getAdd2Numbers(number1, number2, onSuccess, onFailure) {
  
  if( typeof number1 === "number" && typeof number2 === "number" ) {
    console.log("OnSuccess is exe! \n\n");
    onSuccess(number1, number2);
  }
  else {
    console.log(`\n`);
    console.log("OnFailure is exe! \n\n");
    onFailure();
  }

}

function onSuccess(num1, num2) {

  console.log(num1 + num2);

}

function onFailure() {
  console.log("Wrong Data Entered!");
  console.log("Please enter numbers only!");
  
}

getAdd2Numbers(10, 20, onSuccess, onFailure);
getAdd2Numbers(10, "20", onSuccess, onFailure);

