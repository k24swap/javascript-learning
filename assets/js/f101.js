// file no - 10


// Closure in Js - Example 3

/*  we need to track if our function is called more then once or not.
If called more then once the show the message telling that the
function is already called */

function func() {

  let counter = 0;

  return function() {
    if( counter > 0 ) {
      console.log(`Hi, I am already called ${counter} times`);
    }
    else {
      console.log(`Hi, you called me!`);
    }
    counter++;
  }

}

const myFunc = func();
myFunc();
myFunc();
myFunc();
