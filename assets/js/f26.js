// Introductions to arrays
// reference type
// array indexing
// arrays is the ordered collection of items




var fruits = ["Pomogranade", "Mango", "Pineapple"];

console.log(fruits);
console.log("The length of fruits array is: " + fruits.length);
console.log(typeof(fruits));

var numbers = [0,1,2,4];
console.log(numbers);
console.log("The length of numbers array is: " + numbers.length);
console.log(typeof(numbers));

var mixed = [0, 1.3, "string", null, undefined];
console.log(mixed);
console.log("The length of mixed array is: " + mixed.length);
console.log(typeof(mixed));




// var fruits = ["Apple","Banana","Cherry"];
// console.log(fruits);
// console.log(fruits[0]);
// console.log(fruits[1]);
// console.log(fruits[2]);

// // A mutable value is one that can be changed without creating an entirely new value. 
// //In JavaScript, objects and arrays are mutable by default, 
// //but primitive values are not — once a primitive value is created, it cannot be changed, 
// //although the variable that holds it may be reassigned.

// fruits[1] = "mango";
// console.log(fruits);
// console.log(fruits[0]);
// console.log(fruits[1]);
// console.log(fruits[2]);



// how to check if a variable with typeof - object is an array for sure

// var fruits = ["Apple", "Banana", "Cherry"];
// var obj = {};

// console.log(typeof(fruits));
// console.log(typeof(obj));

// // now you can see that both of them are objects but to find which one is an 
// // array we can use the below code
// console.log(Array.isArray(fruits)); // true - which means its an array
// console.log(Array.isArray(obj)); // false - which means its not an array









// const HTMLDisplayDiv = document.getElementById("display-data-box");

// var HTMLCreatedPara;
// var HTMLCreatedBtn;

// for(var i=0; i < fruits.length; i++ ) {

//   HTMLCreatedPara = document.createElement("p");

//   // HTMLCreatedPara.textContent = fruits[i];
//   HTMLCreatedPara.textContent = i;

//   HTMLCreatedPara.classList.add("custom-element", "here");

//   HTMLCreatedPara.setAttribute("data-custom-index-class","hello-"+i);

//   HTMLDisplayDiv.appendChild(HTMLCreatedPara);
//   // document.getElementById("display-data-box").appendChild(HTMLCreatedPara); 

// }

// HTMLCreatedBtn = document.createElement("button");
// HTMLCreatedBtn.textContent = "dataPrompt";
// HTMLCreatedBtn.setAttribute("onclick","dataPrompt()");
// HTMLDisplayDiv.appendChild(HTMLCreatedBtn);


// var my_case0_counter = 0;
// var my_case1_counter = 0;
// var my_case2_counter = 0;

// function dataPrompt() {

//   var user_input_data;
  
//   user_input_data = prompt("Enter the index value to reveil its data:");

//   if (user_input_data !== null && user_input_data !== "" && !isNaN(user_input_data)) {
      
//     var fruit_cases = parseInt(user_input_data);
    
//     switch(fruit_cases) {
  
//       case 0:
        
//         if (my_case0_counter !== 0) {
//           HTMLCreatedBtn.disabled = true;
//           HTMLCreatedBtn.textContent = 'Button Disabled';
//           HTMLCreatedBtn.style.backgroundColor = '#efefef';

//           // Countdown timer duration in seconds
//           var countdownSeconds = 8;

//           // Update the button text with the countdown
//           var countdownInterval = setInterval(function () {
//             countdownSeconds--;
//             HTMLCreatedBtn.textContent = 'Button Disabled for ' + countdownSeconds + 's - ' + ' since the index value' + fruit_cases + ' is already visible.';

//             // Enable the button when the countdown reaches zero
//             if (countdownSeconds <= 0) {
//               clearInterval(countdownInterval);
//               HTMLCreatedBtn.disabled = false;
//               HTMLCreatedBtn.textContent = 'dataPrompt';
//               HTMLCreatedBtn.style.backgroundColor = ''; // Reset to the original style
//             }
//           }, 1000); // Update every 1000 milliseconds (1 second)
//           // my_case0_counter++;
//           break;
//         }

//         else {
//           // my_case_counter = 0;
//           var selectedPara = document.querySelector("[data-custom-index-class='hello-" + fruit_cases + "']");
//           var existingContent = selectedPara.textContent;
//           var newData = fruits[fruit_cases];
//           var combinedData = existingContent + '-' + newData;

//           selectedPara.innerHTML = combinedData;
//           my_case0_counter++;
//           break;

//         }

//       case 1:
        
//         if (my_case1_counter !== 0) {
//           HTMLCreatedBtn.disabled = true;
//           HTMLCreatedBtn.textContent = 'Button Disabled';
//           HTMLCreatedBtn.style.backgroundColor = '#efefef';

//           // Countdown timer duration in seconds
//           var countdownSeconds = 8;

//           // Update the button text with the countdown
//           var countdownInterval = setInterval(function () {
//             countdownSeconds--;
//             HTMLCreatedBtn.textContent = 'Button Disabled for ' + countdownSeconds + 's - ' + ' since the index value' + fruit_cases + ' is already visible.';

//             // Enable the button when the countdown reaches zero
//             if (countdownSeconds <= 0) {
//               clearInterval(countdownInterval);
//               HTMLCreatedBtn.disabled = false;
//               HTMLCreatedBtn.textContent = 'dataPrompt';
//               HTMLCreatedBtn.style.backgroundColor = ''; // Reset to the original style
//             }
//           }, 1000); // Update every 1000 milliseconds (1 second)
//           // my_case0_counter++;
//           break;
//         }

//         else {
//           // my_case_counter = 0;
//           var selectedPara = document.querySelector("[data-custom-index-class='hello-" + fruit_cases + "']");
//           var existingContent = selectedPara.textContent;
//           var newData = fruits[fruit_cases];
//           var combinedData = existingContent + '-' + newData;

//           selectedPara.innerHTML = combinedData;
//           my_case1_counter++;
//           break;

//         }

//       case 2:
        
//         if (my_case2_counter !== 0) {
//           HTMLCreatedBtn.disabled = true;
//           HTMLCreatedBtn.textContent = 'Button Disabled';
//           HTMLCreatedBtn.style.backgroundColor = '#efefef';

//           // Countdown timer duration in seconds
//           var countdownSeconds = 8;

//           // Update the button text with the countdown
//           var countdownInterval = setInterval(function () {
//             countdownSeconds--;
//             HTMLCreatedBtn.textContent = 'Button Disabled for ' + countdownSeconds + 's - ' + ' since the index value' + fruit_cases + ' is already visible.';

//             // Enable the button when the countdown reaches zero
//             if (countdownSeconds <= 0) {
//               clearInterval(countdownInterval);
//               HTMLCreatedBtn.disabled = false;
//               HTMLCreatedBtn.textContent = 'dataPrompt';
//               HTMLCreatedBtn.style.backgroundColor = ''; // Reset to the original style
//             }
//           }, 1000); // Update every 1000 milliseconds (1 second)
//           // my_case0_counter++;
//           break;
//         }

//         else {
//           // my_case_counter = 0;
//           var selectedPara = document.querySelector("[data-custom-index-class='hello-" + fruit_cases + "']");
//           var existingContent = selectedPara.textContent;
//           var newData = fruits[fruit_cases];
//           var combinedData = existingContent + '-' + newData;

//           selectedPara.innerHTML = combinedData;
//           my_case2_counter++;
//           break;

//         }

//       default:
//         alert('kindly enter only the displayed index values on screen!');
//         break;
  
//     }

//   } 

//   else {
//       alert("Invalid input - Please enter a valid index value.");
//   }
  
// }