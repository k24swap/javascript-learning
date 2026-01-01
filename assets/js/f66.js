// iterables
// those on which we can use for of loop
// like string and array

const firstName = "harshit";

for( let i of firstName ) {
  console.log(i);
}

const myArr = ["item1", "item2", "item3"];

for ( let value of myArr ) {
  console.log(value);
}

// object is not iterable
// const users = {"key1": "val1", "key2": "val2", "key3": "val3"}

// for ( let item of users ) {
//   console.log(item); // Uncaught TypeError: users is not iterable
// }


// array like object
// jinke pass length property hoti hain
// aur jinko hum index se access kar sakte hain
// example:- string

const myName = "harshit";

console.log(myName.length);
console.log(myName[2]);
