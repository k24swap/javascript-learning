// how to iterate object

const person = {
  name: "harshit",
  age: 30,
  "person hobbies": ["games","sleping"]
};

console.log(person);



// for in loop
// Object.keys method



// for(var key in person) {
//   // console.log(key); 
//   console.log(person.key); 
//   // 3 times undefined - why bcz there is no key named property
//   // present in the person object
// }

// for ( var key in person ) {
//   // console.log("The Key is: " + key + " & the value is: " + person[key] );
//   console.log( key + " : " + person[key] );
//   // console.log( ` ${key}: ${person[key]} ` ); // with template literal
// }

// console.log(Object.keys(person));

var myobjkeys = Object.keys(person);

// console.log("0 : " + myobjkeys[0] );
// console.log("1 : " + myobjkeys[1] );
// console.log("2 : " + myobjkeys[2] );
// this displays all the object keys in an array

// console.log(typeof (Object.keys(person))); // tells the typeof 
// var isArr = Array.isArray(Object.keys(person));
// console.log(isArr); // Although this return type is object 
//but to confirm this that it contains array we have used this method 

// for ( var key of myobjkeys ) {
//   // console.log(key);
//   console.log(person[key]);
// }

// Keep in mind that Object.keys() only returns the keys of an 
// object's own properties, not those inherited from its prototype chain.