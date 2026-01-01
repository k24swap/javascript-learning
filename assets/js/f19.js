
// Switch statements

var day = 4; // when the value is type number
var dayName;

switch (day) {

  case 1:
    dayName = "Monday";
    break;

  case 2:
    dayName = "Tuesday";
    break;

  case 3:
    dayName = "Wednesday";
    break;

  case 4:
    dayName = "Thursday";
    break;

  case 5:
    dayName = "Friday";
    break;

  default:
    dayName = "Weekend";

}

console.log("Today is: " + dayName + ".\n ");

var lang = "english"; // when the value is type string
var greeting;

switch(lang) {

  case "english":
    greeting = "Hello!";
    break;
  
  case "spanish":
    greeting = "Hola!";
    break;

  default:
    greeting = "Unknown Language";

}

console.log("Greeting: " + greeting);
