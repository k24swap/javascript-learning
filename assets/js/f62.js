// every() method in js

// The every() method is used to check whether 
// all elements in an array satisfy a certain condition. 
// It iterates through each element in the array and 
// calls a provided callback function on it. 
// If the callback function returns a truthy value 
// (anything other than false, 0, "", null, undefined, or NaN) 
// for every element, every() returns true. 
// However, if even one element causes the callback function 
// to return a falsy value, 
// every() immediately stops iterating and returns false.

// const arr = [2,4,6,8,10];
const arr = [2,4,6,8,10,11];

const myEveryArr = arr.every(function(currentElement){
  return currentElement % 2 === 0;
});

console.log(myEveryArr);


// real life example

const products = [
  { id: 1, name: "Watch", price: 1000 },
  { id: 2, name: "TV", price: 9000 },
  { id: 3, name: "Mobile", price: 10000 },
  { id: 4, name: "Laptop", price: 20000 },
];

// const products = [
//   { id: 1, name: "Watch", price: 1000 },
//   { id: 2, name: "TV", price: 9000 },
//   { id: 3, name: "Mobile", price: 10000 },
//   { id: 4, name: "Laptop", price: 35000 },
// ];

const myProductLess30 = products.every(function(currentElement){
  return (currentElement["price"] < 30000);
});

console.log("All my products price is less than 30,000 : "+myProductLess30);
