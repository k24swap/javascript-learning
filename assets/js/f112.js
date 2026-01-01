// file no - 20


// DOM Tutorial
// classList
/*
classList is a property of HTML elements that returns a DOMTokenList representing the element's classes. 
It allows you to add, remove, toggle, replace, and contains (check class names efficiently).

A DOMTokenList is an array-like object that represents 
a collection of space-separated tokens (such as class names in classList). 
It is commonly used to manipulate and interact with multiple 
attribute values like class, rel, and aria attributes. 

*/


const mySectionTodo = document.querySelector(".section-todo");
console.log(mySectionTodo); // HTML element

console.log(mySectionTodo.classList);
/*
DOMTokenList(2) ['section-todo', 'container', value: 'section-todo container']
0: "section-todo"
1: "container"
length: 2
value: "section-todo container"
*/

console.log(`\n`);


// add() in classList

console.log(`classList.add() method use`);
mySectionTodo.classList.add("bg-dark", "red");
console.log(mySectionTodo.classList);
/*
DOMTokenList(4) ['section-todo', 'container', 'bg-dark', 'red', value: 'section-todo container bg-dark red']
0: "section-todo"
1: "container"
2: "bg-dark"
3: "red"
length: 4
value: "section-todo container bg-dark red" 
*/

console.log(`\n`);



// remove() in classList

console.log(`classList.remove() method use`);
mySectionTodo.classList.remove("red");
console.log(mySectionTodo.classList);
/*
DOMTokenList(4) ['section-todo', 'container', 'bg-dark', value: 'section-todo container bg-dark']
0: "section-todo"
1: "container"
2: "bg-dark"
length: 3
value: "section-todo container bg-dark" 
*/

console.log(`\n`);



// contains() in classList

console.log(`classList.contains() method use`);
const ans = mySectionTodo.classList.contains("bg-dark");
console.log(ans); // true
console.log(mySectionTodo.classList);
/*
DOMTokenList(4) ['section-todo', 'container', 'bg-dark', 'red', value: 'section-todo container bg-dark']
0: "section-todo"
1: "container"
2: "bg-dark"
length: 3
value: "section-todo container bg-dark" 
*/

console.log(`\n`);



// replace("oldClass", "newClass") in classList

console.log(`classList.replace("oldClass", "newClass") method use`);
mySectionTodo.classList.replace("bg-dark", "random-replacement-class");
console.log(mySectionTodo.classList);
/*
DOMTokenList(4) ['section-todo', 'container', 'bg-dark', 'red', value: 'section-todo container random-replacement-class']
0: "section-todo"
1: "container"
2: "random-replacement-class"
length: 3
value: "section-todo container random-replacement-class" 
*/

console.log(`\n`);



// toggle() in classList -  add/remove classes based on their current state.

console.log(`classList.toogle() method use`);
mySectionTodo.classList.toggle("bg-dark");
console.log(mySectionTodo.classList);
/*
DOMTokenList(4) ['section-todo', 'container', 'bg-dark', 'red', value: 'section-todo container random-replacement-class bg-dark']
0: "section-todo"
1: "container"
2: "random-replacement-class"
3: "bg-dark"
length: 4
value: "section-todo container random-replacement-class bg-dark" 
*/

console.log(`\n`);



// value in classList - The value property returns all the class names as a space-separated string.

console.log(`classList.value method use`);
console.log(mySectionTodo.classList.value);
/*
section-todo container random-replacement-class bg-dark
*/

console.log(`\n`);



// length in classList - The length property returns the number of classes on the element.

console.log(`classList.length method use`);
console.log(mySectionTodo.classList.length);
/*
4
*/

console.log(`\n`);

