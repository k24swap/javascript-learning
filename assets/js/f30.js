// for loop in array

// var fruits = ["Apple", "Banana", "Cherry", "Mango"];

// for ( var i=0; i < fruits.length; i++ ) {
//     console.log(fruits[i]);
// }


var fruits = ["Apple", "Banana", "Cherry", "Mango"];

var fruits2 = [];

for ( var i=0; i < fruits.length; i++ ) {

    console.log(fruits[i]);
    fruits2.push(fruits[i].toUpperCase());

}

console.log(fruits2);
