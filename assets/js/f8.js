// typeof operator

// data types
// string "harshit"
// number 24, 2.4
// boolean True or false
// undefined
// null
// BigInt
// symbol

var age = 24; // number
var firstName = "harshit"; //string

console.log(age);
console.log(typeof(age));

console.log(firstName);
console.log(typeof(firstName));

// convert number to string

age = age + "";
console.log(age + " --> typeof: " + typeof(age));
// OR
age = String(age);
console.log(age + " --> typeof: " + typeof(age));

// converting string to number

var newStrNumber = -"42";
console.log(newStrNumber + " --> typeof: " + typeof(newStrNumber));
// OR
var newNum = "18";
newNum = Number(newNum);
console.log(newNum + " --> typeof: " + typeof(newNum));

var numFirstName = +firstName;
console.log(numFirstName + " --> typeof: " + typeof(numFirstName));
