// important array methods

// forEach
// map
// filter
// reduce

// use of filter() method in arrays

// The filter() method in JavaScript is used to 
// create a new array with all the elements that 
// pass a certain condition. 
// It iterates over each element in the array and 
// includes only those elements for which the 
// provided function returns true.

// The syntax for filter() is as follows:

// const newArray = array.filter((currentValue, index, array) => {
//   // Your code here
//   return condition;
// });

// currentValue: The current element being processed in the array.
// index: The index of the current element.
// array: The array that filter is being applied to.

// The condition returned by the callback function 
// should be a Boolean value. 
// If the condition is true, the element is included in the new array; 
// otherwise, it is excluded.

// const arr = [12,81,19,64,89,69,24];
// console.log(arr);

// const isEven = arr.filter(function(currentElement){
//   return (currentElement % 2 === 0);
// });

// const isOdd = arr.filter(function(currentElement){
//   return (currentElement % 2 !== 0);
// });

// console.log(isEven);
// console.log(isOdd);


// const arr = ["Apple", "Banana", "Cherry", "Mango", "Mango", "Mango"];
// console.log(arr);

// let searchVal = "Mango";
// const filteredArray = arr.filter(function(currentElement) {
//   return currentElement === searchVal;
// });

// console.log(filteredArray);


// few examples of filter() in arrays

// 2 Filtering objects based on a condition:

const users = [
  {ID: 1, name: "harshit", age: 25},
  {ID: 2, name: "swapnil", age: 30},
  {ID: 3, name: "mona", age: 22}
];

const adults = users.filter(function(currentValue){
  // let myCond = currentValue["age"] >= 25;
  // return myCond;
  if( currentValue.age >= 25 ) {
    return currentValue;
  }
});

console.log(adults);




// // 3 Filtering based on a string condition:

// const fruits = ["Apple", "Banana", "Cherry", "Mango", "pomegranade", "Mango"];

// const searchResult = fruits.filter(function(currentValue){
//   let myCond = currentValue.includes("a");
//   return myCond;
// });

// console.log(searchResult); // (4) ['Banana', 'Mango', 'pomegranade', 'Mango']



// // 4. Filtering out null or undefined values:

// const mixedArray = [1, 'apple', null, true, undefined, 'banana', 42];

// const result = mixedArray.filter(function(currentElement){
//   let myCond = currentElement !== null && currentElement !== undefined;
//   return myCond
// });

// console.log(result);
