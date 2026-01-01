// file no - 33


// Events
// Create demo project



// working with little-demo.html file
// Click on the below button to change the color of body randomly

const my_bodyBtn = document.querySelector(".body_btn");
const my_clrDisplayDiv = document.querySelector("#clrShowDiv");
const my_clrArr = ["#FFFF00", "#008000", "#FF0000", "#0000FF", "#808080", "#FFA500"]; // limited Colors

// unlimited Colors
function randomGenerator() {

  const red = Math.floor(Math.random() * 256);
  const green= Math.floor(Math.random() * 256);
  const blue= Math.floor(Math.random() * 256);

  const randomGeneratedClr = `rgb(${red}, ${green}, ${blue})`;

  return randomGeneratedClr;

}

my_bodyBtn.addEventListener("click", function() {
  
  document.body.removeAttribute("style");

  // const randomClr = Math.floor(Math.random() * my_clrArr.length);
  // my_clrDisplayDiv.textContent = my_clrArr[randomClr];
  // document.body.style.backgroundColor = my_clrArr[randomClr];

  const my_inner_randomGenClr = randomGenerator();
  my_clrDisplayDiv.textContent = my_inner_randomGenClr;
  document.body.style.backgroundColor = my_inner_randomGenClr;

});

