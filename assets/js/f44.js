// functions in Js

// function declaration - function is created and code is 
// written inside it for execution
function HappyBirthday() {
  console.log("Happy Birthday To You!");
}

// function needs to be called in order to execute its commands
HappyBirthday();


// function for adding 2 numbers manually

// function sum2Numbers() {
//       console.log(2+4);
// }

// sum2Numbers();

// function sum2Numbers() {
//   return 2+4;
// }

// // in this case the function is returning 2+4 but we have not
// // printed it yet so by calling the function we get no value.
// sum2Numbers();

// // Now to print this value we need to print it using console.log
// // now sum2Numbers() contain 2+4(6) so we need to print it so see the value

// var sum2Result = sum2Numbers();
// console.log(sum2Result); 




// now we need to create a function that can add automaticaly

// this function has 2 parameters
// parameters are variables defined in the function signature
// function SUM(num1, num2) {
//   return num1 + num2; 
// }

// // when calling function then this function has 2 arguments
// // arguments are the actual values passed to a function 
// // during its invocation or when a function is called
// var finalSum = SUM(4,5);

// console.log(finalSum);




// isEven()
// Input: 1 number
// output: true,false

// function isEven(num) {

//   // if ( num % 2 == 0 ) {
//   //   console.log("true");
//   // }
//   // else {
//   //   console.log("false");
//   // }

//   return num % 2 == 0;

// }

// var test = isEven(20);
// console.log(test);
// var test = isEven(11);
// console.log(test);





// firstChar()
// input: string
// output: return first chracter of the string

// function firstChar(customString) {
//   // console.log(customString[0]);
//   return customString[0];
// }

// var firstCharResult = firstChar("HELLO");
// console.log(firstCharResult);
// var firstCharResult = firstChar("ALL");
// console.log(firstCharResult);
// var firstCharResult = firstChar("ALL");
// console.log(firstCharResult);
// var firstCharResult = firstChar("!");
// console.log(firstCharResult);





// findTarget()
// input: array, number or string as target and find it in array
// output: give index of target if found else print not found


// doing using simple for loop with array & function return

// function findTarget(myArr, myTarget) {

//   for( let i = 0; i < myArr.length; i++ ) {

//     if( myArr[i] === myTarget ) {
//       return i;
//       // Functions can have multiple return statements, 
//       // but once a return statement is executed, 
//       // the function exits, and no further code in the 
//       // function is executed.
//     }

//   }
//   return -1;
//   // Functions can have multiple return statements, 
//   // but once a return statement is executed, 
//   // the function exits, and no further code in the 
//   // function is executed.

// }

// var demoArray = [1,"B",3,"D","AA","Z",21,79,69];
// var finalTargetPrint = findTarget(demoArray, 21);
// console.log(finalTargetPrint);
// var finalTargetPrint = findTarget(demoArray, "AAWW");
// console.log(finalTargetPrint);



// var myArr = [1,"B",3,"D","AA","Z",21,79,69];
// var myTarget = "AA";

// function findTarget(myArr, myTarget) {

//   var finalTargetResult;

//   for( const myArrKey in myArr ) {

//     // console.log(myArrKey);
//     // console.log(myArr[myArrKey]);
//     // console.log(myArrKey + " : " + myArr[myArrKey]);
//     var currentElement_myArr = myArr[myArrKey];
  
//     if ( currentElement_myArr === myTarget ) {
//       // console.log("Found It! :):):):)");
//       finalTargetResult = "The index value of target: " + myTarget + " is: " + myArrKey;
//       break;
//     }
//     else {
//       // console.log("Not Found :( ");
//       finalTargetResult = "Not Found :( ";
//     }
  
//   }

//   console.log(finalTargetResult);

// }

// findTarget( [1,"B",3,"D","AA","Z",21,79,69], 258 );
// findTarget( [1,"B",3,"D","AA","Z",21,79,69], "Z" );




// doing the same function work
// Array.includes() method & Array.indexOf() method in less code lines

function findTarget(myArr, myTarget) {

  // If I am using includes & indexOf then no for loop is required

  if( myArr.includes(myTarget) ) {
    
    var myTarget_indexValue = myArr.indexOf(myTarget);
    console.log( "The index value of target: " + myTarget + " is: " + myTarget_indexValue );

  }
  else {
    console.log("Not Found :( ");
  }

}

findTarget( [1,"B",3,"D","AA","Z",21,79,69], 100 );
findTarget( [1,"B",3,"D","AA","Z",21,79,69], "AA" );
