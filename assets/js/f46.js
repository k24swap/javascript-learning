// arrow functions


// // now with function expresion
// const HappyBirthday = function() {
//   console.log("Happy Birthday To You!!!");
// }

// HappyBirthday();

// now with arrow function
const HappyBirthday = () => {
  console.log("Happy Birthday To You!!!");
}

HappyBirthday();


// const SUM = function(num1,num2) {
//   return num1+num2;
// }
// console.log( SUM(2,4) );

const SUM = (num1,num2) => {
  return num1 + num2;
}

console.log( SUM(4,6) );

// const isEven = function(num) {
//   return num % 2 === 0;
// }
// console.log( isEven(10) );
// console.log( isEven(21) );

const isEven = (num) => {
  return num % 2 === 0;
}

console.log( isEven(9) );
console.log( isEven(4) );


// const firstChar = function(customString) {
//   return customString[0];
// }
// var myString = "Hello";
// console.log( firstChar(myString) );

// const firstChar = (customString) => {
//   return customString[0];
// }

// * we can also write this arrow function in a single line 
// * when we have only 1 parameter in it, it works the same as above 

const firstChar = customString => customString[0];

console.log( firstChar("Hello") );

// const findTarget = function(myArr, myTarget) {
//   for( let i = 0; i < myArr.length; i++ ) {
//     if(myArr[i] === myTarget ) {
//       return i;
//     }
//   }
//   return -1;
// }

// var myArray = ["A",21,81,16,"AA",69,"VZ"];
// console.log( findTarget(myArray, 100) );
// console.log( findTarget(myArray, "AA") );
// console.log( findTarget(myArray, 69) );

const findTarget = (myArr, myTarget) => {
  for( let i=0; i < myArr.length; i++ ) {
    if( myArr[i] === myTarget ) {
      return i;
    }
  }
  return -1;
}

var myArray = ["AA",69,21,"ZZ",89];
console.log( findTarget(myArray, "Hello") );
console.log( findTarget(myArray, "AA") );
console.log( findTarget(myArray, 69) );