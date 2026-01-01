// important array methods

// forEach
// map
// filter
// reduce

// use of map() method in arrays

// const arr = [2,4,6,8,10];

// const myNewArray = arr.map(function (currentElement, index) {
//   let print = ("index: " + index + " and current value: " + currentElement);
//   // console.log(print);
//   // // mistake here is that you are not returning anything
//   // // inside map() but printing it directly
//   // // to make the map function work we need to return the final value
//   return print;
// });

// console.log(myNewArray); 






// The splice() method in JavaScript is used to change the contents of 
// an array by removing or replacing existing elements and/or adding 
// new elements. The basic syntax of the splice() method is as follows:

// array.splice(startIndex, deleteCount, item1, item2, ...);

// startIndex: The index at which to start changing the array.
// deleteCount: An integer indicating the number of elements in the array to remove from startIndex.
// item1, item2, ...: Elements to add to the array, starting from the startIndex.


// now lets suppose we want to create a new array out of arr[]
// we want to delete 2 items from arr[] and create a new myNewArray[]


// const arr = [2,4,6,8,10];
// console.log(arr);

// const myNewArray = arr.map((currentElement, index)=>{
//   let final = (`index ${index}: value[${currentElement}*2]-(${currentElement*2})`);
//   return final;
// });
// console.log(myNewArray);

// // now if i want to print all the values of the array then

// myNewArray.forEach(function(value) {
//   console.log(value);
// });

// conclusion - using map() method we can create a new array
// but the length remains the same as the original array.
// Even If we delete an element with splice() then also 
// the length remains that same.





// a few examples of map() in arrays

// //1 Doubling each element in an array:
// const arr = [2,4,6,8,10];
// console.log(arr);

// // // creating an new array as a copy of ariginal array
// // const newArray = arr.map(function(currentElement){
// //   return currentElement;
// // });

// const newArray = arr.map(function(currentElement, index){
//   return currentElement * 2;
// });

// console.log(newArray);



//2 Extracting values from an array of objects:

// array of objects
const users = [
  {userName: "harshit", age: 24},
  {userName: "swapnil", age: 30},
  {userName: "mona", age: 29}
];

const newArray = users.map(function(currentElement) {
  return currentElement["userName"];
});

console.log(newArray);


// // 3  Mapping to a new data structure:

// const temperaturesInCelsius = [0, 20, 25, 30];
// const temperaturesInFahrenheit = temperaturesInCelsius.map((celsius) => (celsius * 9/5) + 32);

// console.log(temperaturesInFahrenheit); // [32, 68, 77, 86]



// // 4 Using map with a function:

// const arr = [2,4,6,8,10];

// // const squareIt = function(num) {
// //   return num*num;
// // }
// // const squareIt = (num) => {
// //   return num*num;
// // }
// const squareIt = (num) => num*num;

// const newArray = arr.map(squareIt);
// console.log(newArray);