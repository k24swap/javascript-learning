// fill() in js

// In JavaScript, the fill() method is used 
// to fill all the elements of an array with a specified value, 
// starting from a specified index and ending at another specified index. 
// It modifies the original array and 
// returns a reference to the modified array.

// array.fill(value, start, end)

// value: The value to fill the array with.
// start (Optional): The index at which to start filling the array. 
// If omitted, 0 is used.
// end (Optional): The index at which to stop filling the array. 
// If omitted, the length of the array is used.


// suppose we want to create an array with 10 elements all with value -1
// [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]

// const myArr = new Array();
// console.log(myArr);

const myArr = new Array(10).fill(-1);
console.log(myArr); // [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1]

const myArray = [1,2,3,4,5,6,7,8,9];
console.log(myArray);

// now using fill() we will insert some values in our array
// array.fill(value, start, end)

myArray.fill(0,1,4);
console.log(myArray);
