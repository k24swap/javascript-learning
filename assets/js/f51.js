// default parameters in functions JS

// normal function with normal parameters
// function Add2Num(a,b) {
//   return a+b;
// }

// var Total = Add2Num(4,6);
// console.log(Total);

// In the above function now if use does not enter the value of b

// function Add2Num(a,b) { // a=4, b=undefined
//   // so to tackle this error we do error handling for b
//   if( b === undefined ) {
//     b=10;
//   }
//   return a+b; // 4+undefined (NaN)
// }

// var Total = Add2Num(4);
// console.log(Total);



// now to do the above operation in less line of code we use 

// default parameters in js
function Add2Num(a,b=10) {
  return a+b;
}

var Total = Add2Num(5); // only 1 value
console.log(Total); // 5+10=15
var Total = Add2Num(5,5); // only 1 value
console.log(Total); // 5+5=10
