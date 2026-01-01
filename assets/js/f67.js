// (Sets - is iterable)     [ iterables - string, array & Sets ]
// Sets is an iterable
// store data
// sets also have its own methods
// No index-based access
// Order is not guaranteed
// unique items only (no duplicates allowed)

// const globalArr = [1,3,2,2,4,3,2,5];
// console.log(globalArr);

// // Sets are similar to arrays, but they do not allow duplicate values, 
// // and their elements are stored in no particular order.
// const numbers = new Set(globalArr);
// // Here Order is not guaranteed
// // and unique items only (no duplicates allowed)
// console.log(numbers); // Set(5) {1, 3, 2, 5, 6}
// // Here No index-based access is allowed
// console.log(numbers[2]); // undefined  

// // const arr = [];

// // for( let num of numbers ) {
// //   console.log(num);
// //   arr.push(num);
// // }
// // console.log("The array extracted from Set is:");
// // console.log(arr);

// // OR

// // Array.from() is a static method in JavaScript that creates a new array instance 
// // from an array-like object. It's quite versatile and can be used in various scenarios.
// // Let me explain with examples:
// // let set = new Set([1, 2, 3]);
// // let arrayFromSet = Array.from(set);
// // console.log(arrayFromSet); // Output: [1, 2, 3]

// // Here, Array.from() is used to convert a Set into an array. 
// // It extracts each unique value from the Set and creates a new array containing those values.
// const arr = Array.from(numbers);
// console.log(arr); 

// // now I need to sort the array in asc order

// const sortedArr = arr.sort(function(a,b) {
//   return a-b;
// });
// console.log("Sorting in asc order:");
// console.log(sortedArr);




// now we will understand how you can create and use a set in JavaScript:

const items = ["item1", "item2", "item3", "item2", "item3"];

const uniqueSet = new Set(items);
// just for trial to see if duplicate are removed in set
console.log(uniqueSet);


const myset = new Set();
console.log(myset);

// Adding values to the set

myset.add(1);
myset.add(2);
myset.add(2); // duplicacy is not allowed in set

myset.add(items);
// this array items has same memory location as the previous one
myset.add(items); // duplicacy is not allowed in set

myset.add(["a", "b"]); // this array has a different memory location
myset.add(["a", "b"]); // this array has a different memory location
// that is why they both are added to the set and  
// are not treated as duplicate

console.log(myset);

for (let num of myset) {
  console.log(num); // print every element in a set with for of loop
}

// Checking the size of the set
console.log(" The size of the set is: " + myset.size);

// Checking if a value exists in the set
console.log(myset.has(1)); // true
console.log(myset.has("a")); // false
console.log(myset.has(items)); // true
console.log(myset.has(["a", "b"])); // false

// The output of console.log(myset.has(["a", "b"])); is false because 
// the has() method of a Set in JavaScript checks for value equality, not reference equality.
// When you call myset.has(["a", "b"]), you're passing a new array instance ["a", "b"] 
// to the has() method. Even though the values inside this new array 
// are the same as one of the arrays added to the set, they are different objects in memory.
// In JavaScript, arrays and objects are compared by reference, not by value.
// So, when you create a new array using["a", "b"], it has a different memory reference 
// than the array added to the set earlier.
