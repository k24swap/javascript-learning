// file no - 36


// Events
// Create Project using event delegation


console.log("Event Delegation Project Entered!");

const my_form_todo = document.querySelector(".form-todo");
const my_event_input_btn = document.querySelector("#event_input_btn");
const add_my_todo_btn = document.querySelector("#my_todo_add_table_btn");

const my_todo_list_for_event_project = document.querySelector("#todo-list-for-event-project");


my_form_todo.addEventListener("submit", function(event){

  event.preventDefault();
  
  let inputData = my_event_input_btn.value;
  let dynamicHtml = "";

  if(inputData) {

  let myProjectTodoLi = document.createElement("li");
  myProjectTodoLi.classList.add("new-dynamo-li");
  dynamicHtml += `<span class="new-dynamo-li-span">${inputData}</span> 
                  <a class="li-btns-box">
                    <button type="button" class="done-btn"> Done </button>
                    <button type="button" class="remove-btn"> Remove </button>
                  </a>`;
  myProjectTodoLi.innerHTML = dynamicHtml;
  my_todo_list_for_event_project.append(myProjectTodoLi);

  }

  else {
    alert("Input is empty! Please enter some data");
  }

  my_event_input_btn.value = "";

}); 


// add_my_todo_btn.addEventListener("click", function(){
  
//   let inputData = my_event_input_btn.value;
//   let dynamicHtml = "";

//   if(inputData) {

//   let myProjectTodoLi = document.createElement("li");
//   myProjectTodoLi.classList.add("new-dynamo-li");
//   dynamicHtml += `<span class="new-dynamo-li-span">${inputData}</span> 
//                   <a class="li-btns-box">
//                     <button type="button" class="done-btn"> Done </button>
//                     <button type="button" class="remove-btn"> Remove </button>
//                   </a>`;
//   myProjectTodoLi.innerHTML = dynamicHtml;
//   my_todo_list_for_event_project.append(myProjectTodoLi);

//   }

//   else {
//     alert("Input is empty! Please enter some data");
//   }

//   my_event_input_btn.value = "";

// });


my_todo_list_for_event_project.addEventListener("click", function(event){

  if(event.target.classList.contains("done-btn")) {
    // event.target.parentNode.previousElementSibling.classList.add("task-done-clicked");
    event.target.closest(".new-dynamo-li").querySelector(".new-dynamo-li-span").classList.add("task-done-clicked");
  }

  if(event.target.classList.contains("remove-btn")) {
    event.target.closest(".new-dynamo-li").remove();
  }
  
});

