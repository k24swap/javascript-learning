// splice method in js


// remove duplication in an array[] and find the 2ns largest number
// in array[] js

// const arr = [1, 9, 9, 4, 9, 6, 7, 8, 2, 5, 3, 10];
// // console.log(arr);

// const newArr = arr.slice(0);
// console.log(newArr);

// const sortedArr = newArr.sort(function(a,b){
//   return a-b;
// });

// console.log(sortedArr);

// // // print the second largest number now

// // console.log(sortedArr[sortedArr.length - 2]);
// // // now the problem is that this array has duplications in it 
// // // so first we need to remove those duplictions and then find the
// // // 2nd largest element.

// // Syntax: array.includes(element, start)

// const duplicateArr = [];
// const uniqueArr = [];

// sortedArr.forEach(function(currentElement,index){
//   if(!uniqueArr.includes(currentElement)) {
//     uniqueArr.push(currentElement);
//   }
//   else {
//     duplicateArr.push({DupId: index, DupValue: currentElement});
//   }
// });

// console.log(duplicateArr);
// console.log(uniqueArr);

// // now we can find the second largest element in our new
// // uniqueAr[] which has no duplicacy

// console.log("The second largest element in the array is: " + uniqueArr[uniqueArr.length - 2]);


// splice() in js
// start, delete, insert

// In JavaScript, the splice() method is used to change 
// the contents of an array by removing or replacing existing elements 
// and/or adding new elements in place. 
// It's a versatile method that can be used for various 
// array manipulation tasks.

// Here's the syntax for the splice() method:
// array.splice(start, deleteCount, item1, item2, ...)

// start: The index at which to start modifying the array. 
// If negative, it will begin that many elements from the end of the array.
// deleteCount: An integer indicating the number of 
// elements in the array to remove from start. 
// If set to 0, no elements will be removed. 
// If omitted, all elements from start to the end of the 
// array will be removed.
// item1, item2, ...: Optional. 
// The elements to add to the array, 
// beginning from the start index. 
// If no elements are specified, splice() will only remove elements.

// The splice() method returns an array containing the removed elements, 
// or an empty array if no elements are removed.

const newArray = ["item1", "item2", "item3"];

console.log(newArray);

// Here's the syntax for the splice() method:
//             (start, delete, insert)
// array.splice(start, deleteCount, item1, item2, ...)

// delete
const spliceArray = newArray.splice(1,1);
console.log("Deleted element is: " + spliceArray);
console.log(newArray);

// insert & no delete
newArray.splice(1,0,"inserted item1", "inserted item2");
console.log(newArray);

// delete & insert together with splice()
const finalArray = newArray.splice(1,3,"itemAbc");
console.log("Final deleted array:- " + finalArray); 
console.log(newArray);