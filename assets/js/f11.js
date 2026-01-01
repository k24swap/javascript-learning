// Primitive Data Types in Javascript ( string, boolean, number )
// undefined
// null 
// BigInt

// undefined

console.log("undefined \n ");

var firstName;
console.log(firstName +' ----- '+ typeof firstName);
firstName = "harshit";
console.log(firstName +' ----- '+ typeof firstName);

// null

console.log(" \n\n\nnull\n ");
var myVariable = null;
console.log(myVariable + "----> " + typeof(myVariable));
// this is a error or a bug in Js that typeof(null) is an object.
myVariable = "harshit";
console.log(myVariable + "--> " + typeof(myVariable));

// BigInt

console.log(" \n\n\nBigInt\n ");
var myNumber = 11280;
console.log(myNumber);
console.log("Number.MAX_SAFE_INTEGER ------> " + Number.MAX_SAFE_INTEGER);

// myNumber = BigInt(26);
// var myNum = 124;
// // This will throw an error - Cannot mix BigInt and other types, use explicit conversions
// console.log(myNumber + myNum);


myNumber = BigInt(26);
// explicit conversion of integer to BigInt
var myNum = 124n;
console.log(myNumber + myNum);
