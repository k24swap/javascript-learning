// file no - 15


// DOM Tutorial
// getAttribute() and setAttribute() in Js


const link = document.querySelector("li.nav-item a");

console.log(link); // <a href="home">

console.log(link.getAttribute("href")); // #home


link.setAttribute("href", "https://www.google.com"); // <a href="https://www.google.com">

console.log(link.getAttribute("href")); // https://www.google.com


// we can also create new attributes using setAttribute() method in Js
link.setAttribute("data-new", "new attribute created");

console.log(link); // <a href="https://www.google.com" data-new="new attribute created">Home</a>
