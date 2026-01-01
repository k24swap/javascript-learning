// clone using Object.assign

const obj1 = {
  key1: "Value1",
  key2: "value2"
}

//  we have created a simple object.

console.log("Obj1 is: \n");
console.log(obj1);

// const obj2 = obj1; 
// // this means that our obj2 object is poniting to the same data in
// // the heap memory as present inside obj1 object

// console.log("\n");

// console.log("Obj2 is: \n");
// console.log(obj2);

// // Now just to check if obj2 is referencing to the same data inside obj1 
// // we will add a new key to obj1 and then print obj2 again to check this.

// obj1.key3 = "value3";

// console.log("\n");
// console.log("Obj2 after we have added obj1 a new key: \n");
// console.log(obj2);


// Now we need to make a clone of obj1 inside obj2 so that both of them
// are independent of each other.
// to do this we use ...spread operator

// console.log("\n");
// const obj2 = {...obj1}; // using spread operator we have created a clone of obj1 in obj2
// obj1.key4 = "value4";

// console.log("\n");
// console.log("obj1 is: \n");
// console.log(obj1);

// console.log("\n");
// console.log("obj2 is: \n");
// console.log(obj2);

// now doing cloing using Object.assign(target, ...sources) method

console.log("\n");

const obj2 = Object.assign( {}, obj1 );

obj1.key5 = "value5";
console.log("obj1 is: \n");
console.log(obj1);

console.log("\n");

console.log("obj2 is: \n");
console.log(obj2);
