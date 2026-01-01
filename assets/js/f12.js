// booleans and comparison operator

console.log("num1 = 10, num2 = 20\n ");
console.log("Boolean true & false\n ");

var num1 = 10;
var num2 = 20;

console.log("Is this expresion (num1 > num2) TRUE OR FALSE: " + (num1>num2) );

if(num1<num2) {
  console.log("\nIs this expresion (num1 < num2) TRUE OR FALSE: " + "TRUE \n " );
}
else {
  console.log("\nIs this expresion (num1>num2) TRUE OR FALSE: " + "FALSE \n " );
}

// comparison operator

console.log("\n\nComparison operator == & ===\n ");
console.log("num1 = '10', num2 = 10 \n\n");

var num1 = "10"; // string
var num2 = 10; // number

console.log("Data type of num1 is:\t" + typeof(num1) );
console.log("Data type of num2 is:\t" + typeof(num2) + "\n ");

// here it is just comparing the values not the data types
console.log("Check if they are equal when (==) is used: " + (num1 == num2) );
// here it is comparing both the values & data types
console.log("\nCheck if they are equal when (===) is used: " + (num1 === num2) );


console.log("\n\nComparison operator != & !==\n ");
console.log("num1 = '10', num2 = 10 \n\n");

var num1 = "10"; // string
var num2 = 10; // number

// here it is just comparing the values not the data types, here the ans is TRUE
console.log("Check if they are not equal when (!=) is used: " + (num1 != num2) );
// here it is comparing both the values & data types, here the ans is FALSE
console.log("\nCheck if they are equal when (!==) is used: " + (num1 !== num2) );
