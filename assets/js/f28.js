
// primitive data types Vs Reference Types

var num1 = 6;
var num2  = num1;

console.log("The value of num1 is: " + num1);
console.log("The value of num2 is: " + num2);

console.log("\n");

num1++;

console.log("The value of num1 after increment" + "\n\n");

console.log("The value of num1 is: " + num1);
console.log("The value of num2 is: " + num2);


console.log("\n\n\n");

// Reference Types

var arr1 = [1,2,3];
var arr2 = arr1;

console.log("The value of arr1 is: " + arr1);
console.log("The value of arr2 is: " + arr2);

arr1.push(4);

console.log("\n");
console.log("Since these are reference types so what ever happens to arr1 will also affect/echo in arr2" + "\n\n");

console.log("The value of arr1 is: " + arr1);
console.log("The value of arr2 is: " + arr2);
