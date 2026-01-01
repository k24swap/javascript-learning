// file no - 28


// Events
// Introduction to events
// click



// There are 3 ways to implement this in Js



// 1) using onclick="" directly on the HTML element that you want to target

// <button class="btn btn-headline" onclick="console.log('You clicked me!')">Learn More</button>



// 2) using btn.onclick property of a btn element in js

const btn = document.querySelector(".btn-headline");
console.dir(btn);

// btn.onclick = function () {
//   console.log("You clicked me with btn.onclick!");
// }


// 3) using addEventListner() - prefer this to use

// function clickMe() {
//   console.log(" You have clicked me through clickMe()");
// }

// btn.addEventListener("click", clickMe);

// OR

btn.addEventListener("click", function () {
  console.log(" You have clicked me through clickMe()");
});

// OR

// btn.addEventListener("click", () => {
//   console.log(" You have clicked me through clickMe()");
// });











/* real life example of click event */



// 1) Using onclick="" directly on elements 


// function addTableRow() {

//   let names = ["Jhon Doe", "Swap", "Harshit", "Mona", "Amit"];

//   function randomName() {
//     return names[Math.floor(Math.random() * names.length)];
//   }
  
//   let name = randomName();
//   // let age = Math.floor(Math.random() * 41); // * end range [ 0-40 ]
//   let age = Math.floor(Math.random() * (40 - 20 + 1)) + 20; // (max - min + 1) + start range [ 20-40 ]

//   let my_tbody = document.querySelector("#my_todo_table");

//   // // Without elementNode - 
//   // // Directly using HTML string to be appended (elem.insertAdjacentHTML(where, HTML))  

//   // let my_newRow = "";

//   // my_newRow = '<tr>'+
//   //           '<td>' + name + '</td>'+
//   //           '<td>' + age + '</td>'+
//   //           '<td> <button type="button" class="my_row_delete_btn" onclick="removeTableRow();"> Delete </button> </td>+
//   //            </tr>';

//   // my_tbody.insertAdjacentHTML("beforeend", my_newRow);
//   // /*
//   // elem.insertAdjacentHTML(where, HTML) is a JavaScript method that 
//   // inserts an HTML string at a specified position relative to an existing element. 
//   // It parses the given HTML string and inserts it as actual elements in the DOM, 
//   // without replacing the existing content.
  
//   // insertAdjacentHTML() is a powerful and efficient way to insert new HTML into the DOM 
//   // without altering existing content. It's especially useful when you need to 
//   // add elements dynamically while keeping event listeners intact. 
//   // */



//   // using append() we need to create an element node first that will be appended

//   let my_newRow = document.createElement("tr");
//   my_newRow.className = "hello";

//   my_newRow.innerHTML = '<td>' + name + '</td>'+
//                         '<td>' + age + '</td>'+
//                         '<td> <button type="button" class="my_row_delete_btn" onclick="removeTableRow(this);"> Delete </button> </td>';
//   my_tbody.append(my_newRow);

// }

// function removeTableRow(deleteBtn) {

//   // deleteBtn.setAttribute("data-check", "clicked");
//   // return console.log("You Clicked on delete button !");

//   deleteBtn.closest("tr").remove();

// }




// 2) Using addEventListener("event", () => {})
  
  
// const addRowBtn = document.querySelector("#my_todo_add_table_btn");
// const my_tbody = document.querySelector("#my_todo_table");

// console.log(addRowBtn);

// addRowBtn.addEventListener("click", function() {

//   const names = ["Amit", "Mona", "jhon doe", "harshit", "swap"];

//   function getRandomName() {
//     return names[Math.floor(Math.random() * names.length)];
//   }

//   let name = getRandomName();
//   let age = Math.floor(Math.random() * (40 - 20 + 1) + 20);

//   let my_row_tr = document.createElement("tr");
//   my_row_tr.className = "hello-addEL";

//   my_row_tr.innerHTML = `<td> ${name} </td> <td> ${age} </td> <td> <button type="button" class="my_row_delete_btn"> Delete </td>`;
  

//   my_tbody.append(my_row_tr);

//   let deleteBtn = document.querySelectorAll(".my_row_delete_btn");
//   console.log(deleteBtn);
//   deleteBtn[deleteBtn.length - 1].addEventListener("click", function() {
//     this.closest("tr").remove();
//   });

// });





// 3) Using addEventListener() - Event Delegation 


const addRowBtn = document.querySelector("#my_todo_add_table_btn");
const my_tbody = document.querySelector("#my_todo_table");

console.log(addRowBtn);

addRowBtn.addEventListener("click", function() {

  const names = ["Amit", "Mona", "jhon doe", "harshit", "swap"];

  function getRandomName() {
    return names[Math.floor(Math.random() * names.length)];
  }

  let name = getRandomName();
  let age = Math.floor(Math.random() * (40 - 20 + 1) + 20);

  let my_row_tr = document.createElement("tr");
  my_row_tr.className = "hello-addEL";

  my_row_tr.innerHTML = `<td> ${name} </td> <td> ${age} </td> <td> <button type="button" class="my_row_delete_btn"> Delete </td>`;
  
  my_tbody.append(my_row_tr);

});

// event delegation

my_tbody.addEventListener("click", function(event) {

  console.log(event.target); // this acts as a element and is similar as document.querySelector()
  console.log(event.target.textContent);
  console.log(event.target.innerHTML);
  console.log(event.target.className);
  console.log(event.target.tagName);
  console.log(event.target.parentElement);

  if( event.target.classList.contains("my_row_delete_btn") ) {
    event.target.closest("tr").remove();
  }

});
