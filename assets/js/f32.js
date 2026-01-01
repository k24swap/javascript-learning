// while loop in arrays

const fruits = ["Apple","Banana","Mango"];

var i = 0;
const fruits2 = [];

while ( i < fruits.length ) {  
 
 console.log(fruits[i]);
 fruits2.push(fruits[i]);
 i++;
}

console.log(fruits2);
