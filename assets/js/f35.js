// destructuring an array

var myArr = ["value1", "value2", "value3", "value4"];
// var A_Arr = myArr[0];
// var B_Arr = myArr[1];

// console.log(A_Arr);
// console.log(B_Arr);

// var [myVar1, myVar2, myVar3] = myArr;

// myVar2 = "NEW value4";
// console.log("The value of myVar1 is: " + myVar1); 
// console.log("The value of myVar2 is: " + myVar2); 
// console.log("The value of myVar3 is: " + myVar3); 

// now if you want value of 0th index and 2nd index but not the 1st index
// var [myVar1, , myVar2] = myArr;

// console.log("The value of myVar1 is: " + myVar1); 
// console.log("The value of myVar2 is: " + myVar2);


// putting all the value after index 2 in a new variable using destructuring of an array 
var [myVar1, myVar2, ...myNewArray] = myArr;

console.log("The value of myVar1 is: " + myVar1);
console.log("The value of myVar2 is: " + myVar2);

console.log(myNewArray);
console.log("Use of - for of & for in loop");

for ( var newArrayValue of myNewArray) {
  console.log("The Value is: "+newArrayValue);
} 

for ( var newArrayKey in myNewArray ) {
  console.log("The key " + newArrayKey + " value is: " + myNewArray[newArrayKey]);
}
