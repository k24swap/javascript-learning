// functions inside function

 function app() {

  function myPrint() {
    console.log("Hi from inside myPrint()");
  }

  const add2Num = function(num1, num2) {
    return num1 + num2;
  }

  const mul2Num = (num1, num2) => num1 * num2;

  myPrint();
  console.log( "Add 2 Numbers: " + add2Num(4,6) );
  console.log( "Mul 2 Numbers: " + mul2Num(4,6) );

 }

 app();