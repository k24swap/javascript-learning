// file no - 06 - promise.html


// function returning promise


console.log("function returning promise START!");

// function myPromise() {
  
//   const myArr = ["chips", "tea", "salt", "vegetables", "rice"];
  
//   return new Promise((resolve, reject) => {
//     if( myArr.includes("salt") && myArr.includes("vegetables") && myArr.includes("rice") ) {
//       resolve("Fried Rice");
//     }
//     else {
//       reject(new Error("Ingridients Missing!"));
//     }
//   });
  
// }


// const myFunc = function myPromise() {
  
//   const myArr = ["chips", "tea", "salt", "vegetables", "rice"];
  
//   return new Promise((resolve, reject) => {
//     if( myArr.includes("salt") && myArr.includes("vegetables") && myArr.includes("rice") ) {
//       resolve("Fried Rice");
//     }
//     else {
//       reject(new Error("Ingridients Missing!"));
//     }
//   });
  
// }


const myPromise = () => {
  
  const myArr = ["chips", "tea", "salt", "vegetables", "rice"];
  
  return new Promise((resolve, reject) => {
    if( myArr.includes("salt") && myArr.includes("vegetables") && myArr.includes("rice") ) {
      resolve("Fried Rice");
    }
    else {
      reject(new Error("Ingridients Missing!"));
    }
  });
  
}

// console.log(myPromise()); 
// Promise {<status>: 'value'}   
// Promise {<fulfilled>: 'Fried Rice'}

// myPromise().then((result) => {
// myFunc().then((result) => {
myPromise().then((result) => {
  console.log("Enjoy your dish: ", result);
}).catch((error) => {
  console.log(error);
});




// console.log(`\n\n`);




function myAddPromise() {

  return new Promise((resolve, reject) => {

    let myStatus = 1;
    if( myStatus === 1 ) {
      resolve(10);
    }
    else {
      reject(new Error("myStatus is 0 Add!"));
    }
    
  });

}

myAddPromise().then((result) => {
  console.log("Add-1: ", result); // 10
  return result + result; 
}).then((result) => {
  console.log("Add-2: ", result); // 20
  return result + result;
}).then((result) => {
  console.log("Add-3: ", result); // 40
  return result + result;
}).then((result) => {
  console.log("Add-4: ", result); // 80
  return result + result;
}).catch((error) => {
  console.log(error);
});


function myMultyPromise() {

  return new Promise((resolve, reject) => {

    let mulStatus = 1;
    if( mulStatus === 1 ) {
      resolve(2);
    }
    else {
      reject(new Error("myStatus is 0 Multy!"));
    }

  });

}

myMultyPromise().then((num) => {
  console.log("Mul-1: ", num); // 2
  return num * 2;
}).then((num) => {
  console.log("Mul-2: ", num); // 4
  return num * 2;
}).then((num) => {
  console.log("Mul-3: ", num); // 8
  return num * 2;
}).then((num) => {
  console.log("Mul-4: ", num); // 16
  return num * 2;
}).then((num) => {
  console.log("Mul-5: ", num); // 32
  return num * 2;
}).catch((error) => {
  console.log(error);
});


/*

Output:

function returning promise START!
function returning promise END!
Enjoy your dish:  Fried Rice
Add-1:  10
Mul-1:  2
Add-2:  20
Mul-2:  4
Add-3:  40
Mul-3:  8
Add-4:  80
Mul-4:  16
Mul-5:  32 

*/

console.log("function returning promise END!");

