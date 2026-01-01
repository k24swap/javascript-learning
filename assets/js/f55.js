// function returning function - higher order function

function main() {
  function inner(a,b=0) {
    if( a === undefined ) {
      console.log("Please enter the value of a");
    }
    return a+b;
  }
  return inner;
}

const mainResult = main();
// now by calling main() it returns the inner() as it is
console.log(mainResult); // so const mainResult contains a function now which needs to be called in order to be executed
// ƒ inner() {
//   console.log("Hello From Inner()");
// }

// so to execute the inner() in mainResult const variable 
// we need to call mainResult which will call inner()

console.log(mainResult()); // undefined + 0 = NaN
console.log(mainResult(6)); // 6+0 = 6
console.log(mainResult(6,4)); // 6+4 = 10
