// file no - 9


// Closure in Js - Example 2

function myFunc(power) {
  return function(number) {
    return number ** power;
  }
}

const squarerootFunc = myFunc(2);
const ans = squarerootFunc(3);
console.log(`The square root of 3 is 3X3 \n`);
console.log(ans); 

const cuberootFunc = myFunc(3);
const ans1 = cuberootFunc(3);
console.log(`\n\n`);
console.log(`The cube root of 3 is 3X3X3 \n`);
console.log(ans1);
