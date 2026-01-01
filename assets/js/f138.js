// file no - 09 - refactor-with-promise.html


// pyramid of dom with functions & using promise chaining

console.log("refactor-with-promise START!");


const heading1 = document.querySelector(".heading1") ;
const heading2 = document.querySelector(".heading2") ;
const heading3 = document.querySelector(".heading3") ;
const heading4 = document.querySelector(".heading4") ;
const heading5 = document.querySelector(".heading5") ;
const heading6 = document.querySelector(".heading6") ;
const heading7 = document.querySelector(".heading7") ;
const heading8 = document.querySelector(".heading8") ;
const heading9 = document.querySelector(".heading9") ;
const heading10 = document.querySelector(".heading10");
const heading11 = document.querySelector(".heading11"); // not present in the DOM


// function changeText(element, text, clr, time) {
//   setTimeout(() => {
//     if(element) {
//       element.textContent = text;
//       element.style.color = clr;
//     }
//     else {
//       console.error("Your element does not exists!");
//     }
//   }, time);
// }

// changeText(heading1, "One", "blue", 1000);
// changeText(heading2, "Two", "green", 2000);
// changeText(heading3, "Three", "yellow", 3000);
// changeText(heading4, "Four", "orange", 4000);
// changeText(heading5, "Five", "red", 5000);
// changeText(heading6, "Six", "lightblue", 6000);
// changeText(heading7, "Seven", "lightgreen", 7000);
// changeText(heading8, "Eight", "purple", 8000);
// changeText(heading9, "Nine", "cyan", 9000);
// changeText(heading10, "Ten", "violet", 10000);
// changeText(heading11, "Eleven", "brown", 10000); // error: Your element does not exists!



// function changeText(element, text, clr, time, onSuccessCallback, onFailureCallback) {
//   setTimeout(() => {
//     if(element) {
//       element.textContent = text;
//       element.style.color = clr;
//       if(onSuccessCallback) {
//         onSuccessCallback();
//       }
//     }
//     else {
//       if(onFailureCallback) {
//         onFailureCallback();
//       }
//     }
//   }, time);
// }

// // callback hell or pyramid of Dom

// changeText(heading1, "One", "violet", 1000, () => {
//   changeText(heading2, "Two", "#4B0082", 1000, () => {
//     changeText(heading3, "Three", "blue", 1000, () => {
//       changeText(heading4, "Four", "green", 1000, () => {
//         changeText(heading5, "Five", "yellow", 1000, () => {
//           changeText(heading6, "Six", "orange", 1000, () => {
//             changeText(heading7, "Seven", "red", 1000, () => {
//               changeText(heading8, "Eight", "brown", 1000, () => {
//                 changeText(heading9, "Nine", "cyan", 1000, () => {
//                   changeText(heading10, "Ten", "purple", 1000, () => {
//                     changeText(heading11, "Eleven", "#4B0082", 1000, () => {

//                     }, () => { console.warn("Your element does not exists!"); });
//                   }, () => { console.warn("Your element does not exists!"); });
//                 }, () => { console.warn("Your element does not exists!"); });
//               }, () => { console.warn("Your element does not exists!"); });
//             }, () => { console.warn("Your element does not exists!"); });
//           }, () => { console.warn("Your element does not exists!"); });
//         }, () => { console.warn("Your element does not exists!"); });
//       }, () => { console.warn("Your element does not exists!"); });
//     }, () => { console.warn("Your element does not exists!"); });
//   }, () => { console.warn("Your element does not exists!"); });
// }, () => { console.warn("Your element does not exists!"); });







// now we need to do the above work using promise

// function changeText(element, text, clr, time) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if(element) {
//         element.textContent = text;
//         element.style.color = clr;
//         resolve("Promise fullfilled for " + text + "!");
//       }
//       else {
//         reject(new Error("Element does not exists for " + text + "!"));
//       }
//     }, time);
//   });
// }

// changeText(heading1, "One", "violet", 1000)
//   .then((result) => { 
//     console.log(result);
//     return changeText(heading2, "Two", "#4B0082", 1000); // new promise return ho raha hain
//   })
//   .then((result) => {
//     console.log(result);
//     return changeText(heading3, "Three", "blue", 1000); // new promise return ho raha hain
//   })
//   .then((result) => {
//     console.log(result);
//     return changeText(heading4, "Four", "green", 1000); // new promise return ho raha hain
//   })
//   .then((result) => {
//     console.log(result);
//     return changeText(heading5, "Five", "yellow", 1000); // new promise return ho raha hain
//   })
//   .then((result) => {
//     console.log(result);
//     return changeText(heading11, "Six", "orange", 1000); // new promise return ho raha hain
//   })
//   .then((result) => {
//     console.log(result);
//     return changeText(heading7, "Seven", "red", 1000); // new promise return ho raha hain
//   })
//   .then((result) => {
//     console.log(result);
//     return changeText(heading8, "Eight", "brown", 1000); // new promise return ho raha hain
//   })
//   .then((result) => {
//     console.log(result);
//     return changeText(heading9, "Nine", "cyan", 1000); // new promise return ho raha hain
//   })
//   .then((result) => {
//     console.log(result);
//     return changeText(heading10, "Ten", "purple", 1000); // new promise return ho raha hain
//   })
//   .then((result) => {
//     console.log(result);
//     return changeText(heading6, "Eleven", "#4B0082", 1000); // new promise return ho raha hain
//   })
//   .catch((error) => {
//     console.warn(error);
//   });


/* 

When heading6 causes an error, 
the Promise chain is broken, 
and the execution jumps directly to the .catch() block, skipping all remaining .then() calls.


Why does this happen?

Each .then() returns a new Promise created by changeText().

If a Promise is rejected, the chain stops, and the .catch() block is executed.

Once .catch() is triggered, further .then() blocks are ignored because the chain is no longer active.


Flow of Execution Before the Error

heading1 to heading5 exist → They get updated successfully.

heading11 does not exist → The changeText() function rejects the Promise.

Since a Promise was rejected, the next .then() does not execute.

The chain skips directly to .catch().

*/









// To make the promise chain work even after a promise is rejected or fails then
// we need to modify the else part of our code


function changeText(element, text, clr, time) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if(element) {
        element.textContent = text;
        element.style.color = clr;
        resolve("Promise fullfilled for " + text + "!");
      }
      else {
        // reject(new Error("Element does not exists for " + text + "!"));
        console.error(new Error("Element does not exists for " + text + "!"));
        resolve("Skipping for " + text + "!");
      }
    }, time);
  });
}

changeText(heading1, "One", "violet", 1000)
  .then((result) => { 
    console.log(result);
    return changeText(heading2, "Two", "#4B0082", 1000); // new promise return ho raha hain
  })
  .then((result) => {
    console.log(result);
    return changeText(heading3, "Three", "blue", 1000); // new promise return ho raha hain
  })
  .then((result) => {
    console.log(result);
    return changeText(heading4, "Four", "green", 1000); // new promise return ho raha hain
  })
  .then((result) => {
    console.log(result);
    return changeText(heading5, "Five", "yellow", 1000); // new promise return ho raha hain
  })
  .then((result) => {
    console.log(result);
    return changeText(heading11, "Six", "orange", 1000); // new promise return ho raha hain
  })
  .then((result) => {
    console.log(result);
    return changeText(heading7, "Seven", "red", 1000); // new promise return ho raha hain
  })
  .then((result) => {
    console.log(result);
    return changeText(heading8, "Eight", "brown", 1000); // new promise return ho raha hain
  })
  .then((result) => {
    console.log(result);
    return changeText(heading9, "Nine", "cyan", 1000); // new promise return ho raha hain
  })
  .then((result) => {
    console.log(result);
    return changeText(heading10, "Ten", "purple", 1000); // new promise return ho raha hain
  })
  .then((result) => {
    console.log(result);
    return changeText(heading6, "Eleven", "#4B0082", 1000); // new promise return ho raha hain
  })
  .catch((error) => {
    console.warn(error);
  });

console.log("refactor-with-promise END!");
