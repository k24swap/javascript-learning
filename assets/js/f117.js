// file no - 25


// DOM Tutorial
// some old methods to support IE
// appendChild()
// insertBefore()
// replaceChild()
// removeChild()


const my_ul = document.querySelector(".todo-list");

const my_li = document.createElement("li");
my_li.setAttribute("id","test_hello");
my_li.classList.add("hello");
my_li.textContent = "NEW TODO appendChild(A)";

my_ul.appendChild(my_li);

/*

appendChild()

Adds a child element at the end of a parent element.
If the element already exists, it moves it instead of duplicating it.

let parent = document.getElementById("container");
let newChild = document.createElement("p");
newChild.textContent = "This is a new paragraph";
parent.appendChild(newChild);  // Adds the paragraph inside "container" at the end

*/


const my_li2 = document.createElement("li");
my_li2.setAttribute("id", "test_hello2");
my_li2.classList.add("hello2");
my_li2.textContent = "NEW TODO insertBefore(A,B)";

const my_reference_element = document.querySelector(".todo-list li:first-child");

my_ul.insertBefore(my_li2, my_reference_element);

/*

insertBefore()
Inserts a new child before a specified existing child.

Syntax:
parent.insertBefore(newElement, referenceElement);

If referenceElement is null, it works like appendChild().

*/


const my_clone_li2 = my_li2.cloneNode(true);
my_ul.prepend(my_clone_li2);

const my_li3 = document.createElement("li");
my_li3.setAttribute("id", "test_hello3");
my_li3.classList.add("hello3");
my_li3.textContent = "NEW TODO replaceChild(A,B)";

const my_old_element = my_clone_li2;

my_ul.replaceChild(my_li3, my_old_element);

/*

replaceChild()

Replaces an existing child with a new child.

Synatx:

parent.replaceChild(newElement, oldElement);

let parent = document.getElementById("container");
let newChild = document.createElement("p");
newChild.textContent = "Replaced content";
let oldChild = document.getElementById("oldChild");
parent.replaceChild(newChild, oldChild);  // Replaces "oldChild" with "newChild"

*/


const my_li4 = document.createElement("li");
my_li4.setAttribute("id", "test_hello4");
my_li4.classList.add("hello4");
my_li4.textContent = "NEW TODO removeChild(A)";

const my_clone_li3 = my_li3.cloneNode(true);
my_ul.prepend(my_clone_li3);

my_ul.removeChild(my_clone_li3);

/*

removeChild()

Removes a specific child from its parent.
The parent must be known beforehand.
Requires the parent element.
The parent calls removeChild() on the target element.
Works in older browsers.

Syntax:
parent.removeChild(childElement);

let parent = document.getElementById("container");
let childToRemove = document.getElementById("child");
parent.removeChild(childToRemove);  // Removes "child" from "container"

*/

