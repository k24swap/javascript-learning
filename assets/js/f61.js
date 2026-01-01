// find() method in js

// In JavaScript, the find() method is used to retrieve 
// the first element in an array that satisfies a provided condition. 
// It iterates over each element in the array and 
// returns the first element for which the provided 
// callback function returns true. 
// If no such element is found, it returns undefined.

// array.find(callback(currentElement, index, array), thisArg)

const arr = [1,3,5,7,9,10,11,12]; // 10
// const arr = [1,3,5,7,9,11,13]; // undefined

const newArr = arr.find(function(currentElement,currentIndex){
  return currentElement % 2 === 0;
});

console.log(newArr); // 10
// returns the first element or object for which 
// the provided callback function returns true. 
// If no such element is found, it returns undefined.



// Now the real world example

const users = [
  { name: "harshit", age: 25 }, 
  { name: "swapnil", age: 30 }, // currentElement
  { name: "mona", age: 29 },
];

const mySearchUser = users.find(function(currentElement){
  return currentElement["age"] === 30;
});

console.log(mySearchUser);
// returns the first object for which 
// the provided callback function returns true. 
// If no such element is found, it returns undefined.
