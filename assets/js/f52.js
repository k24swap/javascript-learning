// reset parameters in functions JS

// function myTest(a,b,...c) {
//   console.log("The value of a: " + a);
//   console.log("The value of b: " + b);
//   console.log(c);
//   console.log("The value of c: " + c);
// }

// myTest(5,3,8,1,9,7,4,2);

// AddAll() (5,3,8,1,9,7,4,2) add each number

// reset parameters in functions JS
function AddAll(...a) {
  var Total = 0;
  for( let i = 0; i < a.length; i++ ) {
    Total = Total + a[i];
  }
  // for ( let i in a ) {
  //   Total = Total + a[i];
  // }
  return Total;
}

var printTotal = AddAll(10,5,10,5,10,10);
console.log(printTotal);
