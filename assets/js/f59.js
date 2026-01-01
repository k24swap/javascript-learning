// important array methods

// forEach
// map
// filter
// reduce

// use of reduce() method in arrays

// The reduce() method in JavaScript is used 
// to reduce an array to a single value. 
// It iterates over each element in the array, 
// applying a callback function that accumulates a result, 
// and returns the final accumulated value.

// The syntax for reduce() is as follows:

// const result = array.reduce((accumulator, currentValue, index, array) => {
//   // Your code here
//   return updatedAccumulator;
// }, initialValue);

// accumulator: The accumulated result of the previous iterations.
// currentValue: The current element being processed in the array.
// index: The index of the current element.
// array: The array that reduce is being applied to.
// initialValue: Optional. A value to use as the initial accumulator.

// array of numbers
const numbers = [1,2,3,4,5];

const sum = numbers.reduce(function(accumulator, currentValue){
  return accumulator + currentValue;
}, 100);

console.log(sum);

// array of strings
const text = ["Hello","","World","","!"];

const sumText = text.reduce(function(textAccumulator, currentValueText){
  return textAccumulator + currentValueText;
}, "");

console.log(sumText);

// array of objects
const userCart = [
  {productId: 1, productName: "Mobile", productPrice: 12000},
  {productId: 2, productName: "Laptop", productPrice: 28000},
  {productId: 3, productName: "Tv", productPrice: 10000}
];

const userCartTotal = userCart.reduce((productAccumulator, currentProductPrice) => {
  return  productAccumulator + currentProductPrice["productPrice"];
}, 0);

console.log(userCartTotal);
