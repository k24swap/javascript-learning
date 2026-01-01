// file no - 24


// DOM Tutorial
// cloneNode(true)

/*

cloneNode() Method in JavaScript
The cloneNode() method is used to create a duplicate (clone) of an HTML element. 
This cloned element is not part of the DOM until you explicitly append it somewhere. 

let clone = element.cloneNode(deep);

element → The original element that you want to clone.
deep (Boolean):

true → Clones the element and all its children.             // Deep Clone (deep = true)
false → Clones only the element itself (without children).  // Shallow Clone (deep = false)

*/
 
const my_ul = document.querySelector(".todo-list");

const my_new_li = document.createElement("li");
my_new_li.textContent = "NEW TODO 1";

my_ul.append(my_new_li);

// now we want to clone the new li element and prepend it simultaneously

const li_clone1 = my_new_li.cloneNode(); // Shallow Clone (deep = false) - Clones only the element itself (without children).
my_ul.prepend(li_clone1);
/*
<li></li> 
*/

const li_clone2 = my_new_li.cloneNode(true); // Deep Clone (deep = true) - Clones the element and all its children.
my_ul.prepend(li_clone2);
/*
<li>NEW TODO 1</li> 
*/
