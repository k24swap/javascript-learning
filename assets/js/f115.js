// file no - 23


// DOM Tutorial
// add new elements to the page.

// using elem.insertAdjacentHTML(where, HTML)
// beforebegin
// afterbegin
// beforeend
// afterend

const items = "<li> new item 1 </li>"+
              "<li> new item 2 </li>";

/* begin
   end
*/

// document.querySelector(".todo-list").insertAdjacentHTML("afterbegin",items); // works as prepend()
/*
Output:

<ul class="todo-list">
  <li> new item 1 </li>
  <li> new item 2 </li>
  <li> Todo 1 </li>
</ul>
*/

// document.querySelector(".todo-list").insertAdjacentHTML("beforeend", items); // works as append()
/*
Output:

<ul class="todo-list">
  <li> Todo 1 </li>
  <li> new item 1 </li>
  <li> new item 2 </li>
</ul>
*/

// document.querySelector(".todo-list").insertAdjacentHTML("beforebegin", items); // works as before()
/*
Output:

<li> new item 1 </li>
<li> new item 2 </li>
<ul class="todo-list">
  <li> Todo 1 </li>
</ul>
*/

document.querySelector(".todo-list").insertAdjacentHTML("afterend", items); // works as after()
/*
Output:

<ul class="todo-list">
  <li> Todo 1 </li>
</ul>
<li> new item 1 </li>
<li> new item 2 </li>
*/

