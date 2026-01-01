// file no - 04 - callback-demo.html


// Callbacks in asynchronous programming 
// callback hell & pyramid of DOM


console.log("Callbacks in asynchronous programming!");



/*

Callback Hell refers to a situation in JavaScript where multiple nested callback functions make the code 
hard to read, debug, and maintain. This typically happens when dealing with 
asynchronous operations like API requests, database calls, or setTimeout().

The Pyramid of DOM is a situation where JavaScript code manipulates the DOM in a deeply nested structure, 
making it hard to read, debug, and maintain.
It usually happens when multiple event listeners, DOM manipulations, or AJAX calls are nested inside each other, 
similar to Callback Hell, but specifically related to DOM manipulation.

*/

// callback hell & pyramid of DOM

// const heading1 = document.querySelector(".heading1") ;
// const heading2 = document.querySelector(".heading2") ;
// const heading3 = document.querySelector(".heading3") ;
// const heading4 = document.querySelector(".heading4") ;
// const heading5 = document.querySelector(".heading5") ;
// const heading6 = document.querySelector(".heading6") ;
// const heading7 = document.querySelector(".heading7") ;

// /*
// Text        Delay           Color              
// one           1s            green
// two           2s            purple
// three         3s            red
// four          4s            Pink 
// five          5s            green
// six           6s            blue
// seven         7s            brown
// */


// // callback hell & pyramid of DOM

// setTimeout(() => {
//   heading1.textContent = "one";
//   heading1.style.color = "green";
//   setTimeout(() => {
//     heading2.textContent = "Two";
//     heading2.style.color = "purple";
//     setTimeout(() => {
//       heading3.textContent = "Three";
//       heading3.style.color = "red";
//       setTimeout(() => {
//         heading4.textContent = "Four";
//         heading4.style.color = "pink";
//         setTimeout(() => {
//           heading5.textContent = "Five";
//           heading5.style.color = "blue";
//           setTimeout(() => {
//             heading6.textContent = "Six";
//             heading6.style.color = "brown";
//             setTimeout(() => {
//               heading7.textContent = "Seven";
//               heading7.style.color = "cyan";
//             }, 7000);
//           }, 6000);
//         }, 5000);
//       }, 4000);
//     }, 3000);
//   }, 2000);
// }, 1000); 








// good approach for this async task

const my_async_div = document.querySelectorAll("#async-div h1");

console.log(my_async_div);

let my_async_div_length = my_async_div.length;
let counter = 1000;
// var counter = 1000; // works the same as it is global to our for loop

for(let i=0; i<my_async_div_length; i++) {
  
  const my_R = Math.floor(Math.random() * 256); 
  const my_G = Math.floor(Math.random() * 256); 
  const my_B = Math.floor(Math.random() * 256); 

  const my_random_clr = `rgb(${my_R}, ${my_G}, ${my_B})`;

  setTimeout(() => {

    my_async_div[i].textContent = `Heading${i+1}`;
    my_async_div[i].style.background = my_random_clr;
    my_async_div[i].style.color = "#fff";
    my_async_div[i].style.padding = "6px 12px";
    my_async_div[i].style.textShadow = "1px 1px 5px #000";

  }, counter);

  counter = counter + 2000;

}
