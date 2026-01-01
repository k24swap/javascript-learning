// important array methods

// forEach
// map
// filter
// reduce

// const arr = [2,4,6,8,10];

// function multiplyBy2(num) {
//   if ( num === undefined ) {
//     var arrayUndefined = ("Please enter a number!!!");
//     return arrayUndefined;
//   }
//   for ( let i in arr ) {
//     if ( arr[i] === num ) {
//       var arrayIndex = i;
//       var array2mul = num * 2;
//       var arrayResult = ("The number is: " + num + " \nThe index of num is: " + arrayIndex + " \nnum * 2 value is: " + array2mul );
//       return arrayResult; 
//     }
//   }
//   var noArrayResult = ("The element was not found in the array!");
//   return noArrayResult;
// }

// multiplyBy2(); 
// // by calling this function here it will not print anything
// // we need to print it in order to see its data
// console.log(multiplyBy2()); // Please enter a number!!!
// console.log(multiplyBy2(50)); // The element was not found in the array!
// console.log(multiplyBy2(10)); 
// // The number is: 10 
// // The index of num is: 4 
// // num * 2 value is: 20




// use of forEach() method in arrays

// Here is the basic syntax of the forEach() method:

// array.forEach(function(currentValue, index, array) {
//   // Your code here
// });

// currentValue: The current element being processed in the array.
// index: The index of the current element.
// array: The array that forEach is being applied to.

// const arr = [2,4,6,8,10];

// // arr.forEach(function(number, index, array) {
// //   console.log("The current number is: " + number + " \nThe index is: " + index );
// //   console.log(array);
// // });
// arr.forEach((number, index, array) => {
//   console.log("The current number is: " + number + " \nThe index is: " + index );
//   console.log(`${number} * 2 = ${number*2}`);
//   console.log(array);
// });

// forEach() is a callback function

// const arr = [2,4,6,8,10];

// function print(number, index, array) {
//   console.log("The current number is: " + number + " \nThe index is: " + index );
//   console.log(array);
// }

// arr.forEach(print);


const users = [
  {userName: "harshit", "my age": 24},
  {userName: "swapnil", "my age": 30},
  {userName: "mona", "my age": 29},
];

let counter = 0;
users.forEach(function(currentUser){
  counter++;
  // console.log("The name of user" + counter + " is: " + currentUser["userName"]);
  // console.log(`The name of user${counter} is:${currentUser["userName"]} and age is:${currentUser["my age"]}.`);
  console.log(`${/*The*/``}  name of user${counter} is:${currentUser["userName"]} and age is:${currentUser["my age"]}.`);

});
