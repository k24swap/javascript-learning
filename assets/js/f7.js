// trim()
// toUpperCase()
// toLowerCase()
// slice

let firstName = "harshit";
// h a r s h i t
// 0 1 2 3 4 5 6

// console.log(firstName+" [ length is: "+ firstName.length+" ]");
// firstName = "    Harshit    ";
// console.log(firstName+" [ length is: "+ firstName.length+" ]");
// let newTrimName = firstName.trim();
// console.log(newTrimName+" [ length after trim is: "+ newTrimName.length+" ]");

console.log(firstName.toUpperCase() + "[ Length is: "+ firstName.length +" ]");

console.log(firstName.toLowerCase() + " [ Length is: "+ firstName.length +" ]");

// Slice(start_index,end_index);
let newString = firstName.slice(0,4); // hars
console.log(newString);
newString = firstName.slice(0,5); // harsh
console.log(newString);
newString = firstName.slice(1); // arshit
console.log(newString);