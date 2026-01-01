// file no - 02 - setInterval.html


// SetInterval() and create little project with setInterval



/*

setInterval() is a JavaScript function that repeatedly executes a specified function or code snippet 
at fixed time intervals. It continues to run until explicitly stopped using clearInterval().

Syntax:

let intervalID = setInterval(function, delay, param1, param2, ...);

Parameters:
function – The function to execute at each interval.

delay – The time interval in milliseconds (1000ms = 1 second).

param1, param2, ... (Optional) – Additional arguments to pass to the function.

Example:

function greet() {
    console.log("Hello, Mr. Swap!");
}

let intervalID = setInterval(greet, 2000); // Runs every 2 seconds

// Stop the interval after 10 seconds
setTimeout(() => {
    clearInterval(intervalID);
    console.log("Interval stopped.");
}, 10000);

Stopping setInterval()
To stop setInterval(), use clearInterval(intervalID), where intervalID is the returned value from setInterval().

*/




// console.log("Script START!!!");

// setInterval(function() {

//   console.log(Math.ceil(Math.random() * 101));

// }, 2000);

// console.log("Script END!!!");






// console.time("Execution Time"); // Start timer

// console.log("Script START!!!");

// for(let i = 0; i<10000; i++) {
//   console.log("For loop now executed");
// }

// let intervalID = setInterval(() => {

//   console.log(Math.floor(Math.random() * 11));

// }, 2000);

// console.log(intervalID);

// // we want to stop this after 10s delay

// setTimeout(() => {

//   clearInterval(intervalID);
//   console.log("set interval is now cleared and stopped after 10s!");

// }, 10000);

// console.log("Script END!!!");

// console.timeEnd("Execution Time"); // End timer





// now a little practice project

// we need to create a page whose background color changes every 1s
// we need to click on a button on page to stop the changing bg color

console.log("Project Started!");

const my_body = document.body;

let my_IntervalID = setInterval(() => {

  let my_R = Math.floor(Math.random() * 257);
  let my_G = Math.floor(Math.random() * 257);
  let my_B = Math.floor(Math.random() * 257);

  my_body.style.backgroundColor = `rgb(${my_R}, ${my_G}, ${my_B})`;

}, 1000);

const my_stop_bg_clr = document.querySelector("#stop_bg_clr");

my_stop_bg_clr.addEventListener("click", (event) => {

  clearInterval(my_IntervalID);
  console.log("set interval is now cleared, no new color will be added to the Bg now.");
  // event.target.textContent = "Bg Color is now Stopped at: " + my_body.getAttribute("style");
  event.target.textContent = "Bg Color is now Stopped at: " + my_body.style.backgroundColor;

});

