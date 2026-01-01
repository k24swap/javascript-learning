// lexical scope in js

// Lexical scoping allows functions to access variables in their 
// containing scopes, forming a chain of nested scopes.
// lexical scope in js means that a function has access to 
// variables defined in its outer (enclosing) scope.

// lexical scope - outer scope

var outerVal = "Outer Value";
function outer() {
  // var outerVal = "Outer Value";
  const middle = function() {
    var middleVal = "Middle Value";
    const inner = () => {
      console.log("Outer:- " + outerVal + " & " + "Middle:- " + middleVal);
    }
    inner();
  }
  middle();
}

outer();
