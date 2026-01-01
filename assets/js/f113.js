// file no - 21


// DOM Tutorial
// add new elements to the page.

// using innerHTML to add new elements to the page.



const my_todoList = document.querySelector(".todo-list");
console.dir(my_todoList);
console.log(my_todoList);
/*
<ul class="todo-list">
  <li> Todo 1 </li>
</ul> 
*/

console.log(my_todoList.innerHTML); // .innerHTML returns the HTML content inside the element
/*

  <li> Todo 1 </li>

*/

console.log(my_todoList.textContent); // .textContent returns all text within the element, including whitespace and hidden text.
/*

      Todo 1
     
*/

console.log(my_todoList.innerText); // .innerText returns only the visible text, without extra whitespace.
/*
Todo 1
*/


// this will remove the old code and overwrite this over it.

// my_todoList.innerHTML = "<li> Todo NEW </li>" + 
//                         "<li> Todo NPM </li>"; 

/*
<ul class="todo-list">
  <li> Todo NEW </li>
  <li> Todo NPM </li>
</ul> 
*/

// now I want the old <li> data along with the new one then I need to do like below

my_todoList.innerHTML += "<li> Todo NEW </li>"; 
my_todoList.innerHTML += "<li> Todo NPM </li>"; 

/*
<ul class="todo-list">
  <li> Todo 1 </li> // old
  <li> Todo NEW </li> // new
  <li> Todo NPM </li> // new
</ul> 
*/

/*
This is time consuming - performance issues

when I add Todo New, the browser had to re-render the old Todo 1 then it adds todo New.
Similary
When I add Todo NPM, the browser again re-renders the old Todo 1 then old Todo NEW and finally adds todo NPM.

This is time consuming hence performance issues.
*/
