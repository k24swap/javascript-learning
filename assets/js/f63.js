// some() method in js

// rewise - sorting by string value

// const products = [
//   { id: 1, name: "Watch", price: 20000 },
//   { id: 2, name: "TV", price: 40000 },
//   { id: 3, name: "Mobile", price: 9000 },
//   { id: 4, name: "Laptop", price: 56000 },
// ];

// console.log(products);

// const newProducts = products.slice(0);

// // console.log(newProducts);

// // newProducts.sort(function(a,b){
// //   const my_1st_value = a["name"].toUpperCase();
// //   const my_2nd_value = b["name"].toUpperCase();
  
// //   if(my_1st_value > my_2nd_value) {
// //     return 1;
// //   }
// //   if(my_2nd_value > my_1st_value) {
// //     return -1;
// //   }
// //   return 0;
// // });

// // console.log(newProducts);

// // rewise - sorting by numeric value

// newProducts.sort(function(a,b){
//   return a["price"] - b["price"];
// });

// console.log(newProducts);





// use of some() in js

// In JavaScript, the some() method is used to test whether 
// at least one element in an array passes a given condition 
// implemented by a provided function. 
// It iterates through the array elements until 
// the callback function returns a truthy value for one of the elements.

// array.some(callback(element, index, array), thisArg)

const arr = [1,3,5,7,9,12]; // one even element in array return true

const newArr = arr.some(function(currentElement){
  return currentElement % 2 === 0;
});

console.log(newArr);

const some_products = [
  { id: 1, name: "Watch", price: 1000 },
  { id: 2, name: "TV", price: 9000 },
  { id: 3, name: "Mobile", price: 10000 },
  { id: 4, name: "Laptop", price: 20000 },
  { id: 4, name: "MacBook", price: 250000 },
];

const new_some_products = some_products.some((element) => {
  return element["price"] > 150000;
});

console.log(new_some_products);
