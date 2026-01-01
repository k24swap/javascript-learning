// file no - 22


// DOM Tutorial
// add new elements to the page.

// using document.createElement()
// append
// prepend
// remove
// before
// after
// replaceChild

/*
Use createElement() → When making a new element dynamically.
Use append() → To add elements at the end inside a parent.
Use prepend() → To add elements at the beginning inside a parent.
Use remove() → To delete an element completely.
Use before() → To insert elements before an existing element.
Use after() → To insert elements after an existing element.
*/

const newElement = document.createElement("ul"); // document.createElement()
newElement.classList.add("custom-ul");
// newElement.id = "hello";
// OR
newElement.setAttribute("id", "hello");

// const my_textNode = document.createTextNode("Teach Students");
// newElement.append(my_textNode);

// newElement.textContent = "Teach Students";
newElement.innerHTML = "<li> NEW ITEM 1 </li>"+
                       "<li> NEW ITEM 2 </li>";

console.log(newElement);



// now we want to apply this directly in some of our HTML element

const my_todoList = document.querySelector(".todo-list");

// my_todoList.append(newElement); // append(A)
/*
Output:

<ul class="todo-list">
  <li> Todo 1 </li>
  <li>Teach Students</li>
</ul>
*/

my_todoList.prepend(newElement); // prepend(A)
/*
Output:

<ul class="todo-list">
  <li>Teach Students</li>
  <li> Todo 1 </li>
</ul>
*/

// const my_todoList_li = document.querySelector(".todo-list li:first-child"); 
// my_todoList_li.remove(); // remove()
/*
Output:

<ul class="todo-list">
  <li> Todo 1 </li>
</ul>
*/

// my_todoList.before(newElement); // before(A)
/*
Output:

<li>Teach Students</li>
<ul class="todo-list">
  <li> Todo 1 </li>
</ul>
*/

// my_todoList.after(newElement); // after(A)
/*
Output:

<ul class="todo-list">
<li> Todo 1 </li>
</ul>
<li>Teach Students</li>
*/
