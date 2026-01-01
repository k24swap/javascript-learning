
// while loop statements

// print numbers 0-9

var i = 0;

while( i<= 3 ) { // it will run until this condition is false
  console.log(i);
  i++;
}


// Using While Loop for Input Validation - go to the page to check this 

// let userAge;
// while (true) {
//     userAge = prompt("Please enter your age:");
//     if (userAge !== null && userAge !== "" && !isNaN(userAge)) {
//         break;
//     } else {
//         alert("Invalid input. Please enter a valid age.");
//     }
// }

// console.log(`You are ${userAge} years old.`);


// Looping through an Array

var customColors = ["voilet", "Indigo", "Blue", "Green", "Yellow", "Orange", "Red"];
var index = 0;

while ( index < customColors.length ) {
  console.log(" The color is: " + customColors[index] + "\n");
  index++;
}
