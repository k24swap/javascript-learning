
// Nested If else

// Game to guess the winning number 19

// if num is lower then 19 - too low!!!
// if num is greater then 19 - too high!!!

var winNum = 19;
var userGuess = prompt("Guess a number"); // "19"
// var userGuess = +prompt("Guess a number"); // 19 now it converts the string input directly as a number and store it in the variable directly

console.log(typeof userGuess + "-----" + userGuess);

// since our prompt is comming as a string value so we
// to convert our string to number by adding a + in front of string

userGuess = +userGuess; // 19
console.log(typeof userGuess + "-----" + userGuess);

if( userGuess === winNum ) {
  console.log("Your guess is right!!!");
}
else {
  console.log("Your guess is wrong!!!");

  if( userGuess < winNum ) {
    console.log("Your guess is too low!!!");
  }
  else {
    console.log("Your guess is too high!!!");
  }
}