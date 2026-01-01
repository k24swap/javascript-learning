// how to clone an array

// how to concatenate 2 arrays



// var array1 = ["item1","item2"];
// var array2 = array1;

// array1.push("item3");

// console.log(array1 === array2);
// console.log(array1);
// console.log(array2);




var array1 = ["item1","item2"];

// // 1st way to clone one array to another array
// var array2 = array1.slice(0); // this is now a seperate array 

// // 2nd way to clone one array to another array
// var array2 = [].concat(array1); // this is now a seperate array 

// 3rd way to clone one array to another array
// Using spread operator

// What is spread opertor in JS
// The spread operator (...) in JavaScript is a syntax that allows for 
// the expansion of iterable objects, such as arrays or strings, into 
// individual elements. It's a convenient way to copy the contents of one 
// array or object into another.

// var array2 = [...array1]; // this is now a seperate array 
// OR
// var array2 = [...array1, "item4", "item5"]; // this is now a seperate array 
// OR
var arrayNew = ["item8","item9"];
var array2 = [...array1, ...arrayNew]; // this is now a seperate concatenated array 


array1.push("item3");

console.log(array1 === array2);
console.log(array1);
console.log(array2);
