// file no - 8


// Closure in Js - Example 1

function hello(x) {
  const a = "Var a";
  const b = "Var b";
  return function() {
    console.log(a, b, x);
  }
}

const ans = hello("myVarX");
console.log(ans); // ƒ () { console.log(a, b, x); }
console.log(`\n\n`);
ans(); // Var a Var b myVarX
