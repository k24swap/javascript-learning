// functions expression

// simple function decleration
// function HappyBirthday() {
//   console.log("Happy Birthday To You!");
// }

// now with function expresion
const HappyBirthday = function() {
  console.log("Happy Birthday To You!!!");
}

HappyBirthday();

// function SUM(num1, num2) {
//   return num1 + num2; 
// }

const SUM = function(num1,num2) {
  return num1+num2;
}

console.log( SUM(2,4) );

// function isEven(num) {
//   return num % 2 == 0;
// }

const isEven = function(num) {
  return num % 2 === 0;
}

console.log( isEven(10) );
console.log( isEven(21) );

// function firstChar(customString) {
//   return customString[0];
// }

const firstChar = function(customString) {
  return customString[0];
}

var myString = "Hello";
console.log( firstChar(myString) );

// function findTarget(myArr, myTarget) {
//   for( let i = 0; i < myArr.length; i++ ) {
//     if( myArr[i] === myTarget ) {
//       return i;
//     }
//   }
//   return -1;
// }

const findTarget = function(myArr, myTarget) {
  for( let i = 0; i < myArr.length; i++ ) {
    if(myArr[i] === myTarget ) {
      return i;
    }
  }
  return -1;
}

var myArray = ["A",21,81,16,"AA",69,"VZ"];
console.log( findTarget(myArray, 100) );
console.log( findTarget(myArray, "AA") );
console.log( findTarget(myArray, 69) );