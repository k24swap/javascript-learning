// file no - 08 - promise.html


// promise.resolve
// promise chaining

console.log("promise chaining START!");

// In JavaScript, if a function does not explicitly return a value, it returns undefined by default.
// then() in Javascript always returns a promise to us.

function myPromise() {
  return new Promise((resolve, reject) => {
    let myStatus = true;
    // let myStatus = false;
    setTimeout(() => {
      if( myStatus === true ) {
        resolve(10);
      }
      else {
        reject(new Error("Status Rejected i.e false!"));
      }
    }, 2000);
  });
}

// console.log(myPromise()); // Promise {<pending>}
// console.log(Promise.resolve()); // Promise {<fulfilled>: undefined}




// then() always returns a promise to us.

myPromise()
      .then((num) => {
        console.log(Promise.resolve(num));
        console.log(num); // 10
        return num += num; // num = Promise().resolve(20); returned a promise to us
      })
      .then((num) => { // num = Promise().resolve(20); returned a promise to us
        console.log(Promise.resolve(num));
        console.log(num); // 20
        return num += num; // num = Promise().resolve(40); returned a promise to us
      })
      .then((num) => { // num = Promise().resolve(40); returned a promise to us
        console.log(Promise.resolve(num));
        console.log(num); // 40
      })
      .catch((error) => {
        console.log(error);
      });


myPromise()
      .then((num) => {
        console.log(Promise.resolve(num));
        console.log(num); // 10
        // return num += num; // we will not return anything so undefined will be returned by default
      })
      .then((num) => { // num = Promise().resolve(undefined);
        console.log(Promise.resolve(num));
        console.log(num); // undefined
      })
      .catch((error) => {
        console.log(error);
      });


console.log("promise chaining END!");

/*

Output:

promise chaining START!
promise chaining END!
10
20
10
undefined

*/
