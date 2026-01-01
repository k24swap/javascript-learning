// String concatenation

var str1 = "Harshit";
var str2 = "Kumar";

var fullName = str1 + " " + str2;
console.log(fullName + " --> typeof is: " + typeof(fullName));

var string1 = "17";
var string2 = "10";

var newNumString = string1 + string2;
console.log(newNumString + " --> typeof is: " + typeof(newNumString));

// now we need to change above string to number
var newNumString = +string1 + +string2;
console.log(newNumString + " --> typeof is: " + typeof(newNumString));
