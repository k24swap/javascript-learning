// file no - 7


// Closure in Js

/* In JavaScript, 
closures are a way for functions to remember and access variables from their outer scope, 
even after the outer function has finished executing. 

Closures are created automatically whenever a function is defined inside another function.

A closure is formed when:

An inner function is defined inside an outer function.

The inner function remembers the variables in the outer function's scope, 
even if the outer function is no longer active. 

*/


// function outerFunc() {
//   function innerFunc() {
//     console.log(" Inside Inner Function! ");
//   }
//   return innerFunc;
// }

// const result = outerFunc();
// result();




function printFullName(firstname, lastname) { // outer function: firstname,lastname - local variables

  function printName() { // inner function remembers and has access to the outer func varaiables

    console.log(`${firstname} ${lastname}`); 

  }

  return printName; // its returns printName function + firstname, lastname also

}

// const ans = printFullName();
const ans = printFullName("Harshit", "Sharma");
console.log(ans);
ans();


console.log(`\n\n\nfew more examples of closure\n\n`);



// few more examples of closure

function outerCounter() {

  let counter = 0;

  function innerCounter() {
    console.log(counter);
    return counter++;
  }

  return innerCounter;

}

const showCount = outerCounter();
console.log(showCount);
showCount(); // 0
showCount(); // 1
showCount(); // 2

/* In JavaScript, 
Closures are a way for functions to remember and access variables from their outer scope, 
even after the outer function has finished executing. 
Closures are created automatically whenever a function is defined inside another function.
*/
