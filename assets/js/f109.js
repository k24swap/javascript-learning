// file no - 17


// DOM Tutorial
// Select multiple elements and loop through them
// get multiple elements using getElements by class name
// get multiple elements items using querySelectorAll



// const navItem = document.getElementsByClassName("nav-item"); // array like object
const navItem = document.getElementsByClassName("nav-item"); // array like object

console.log(navItem);
/*
HTMLCollection(3)
0: li.nav-item
1: li.nav-item
2: li.nav-item
length: 3 
*/
console.log(typeof(navItem));
console.log(navItem.length); // 3

// we can access this through loop
// simple for loop
// for of loop
// forEach() loop but for this we need to change our collection to an array




// for( let i=0; i<navItem.length; i++ ) {

//   const anchor = navItem[i].getElementsByTagName("a")[0]; // get the first anchor only

//   if(anchor) {
//     anchor.style.backgroundColor = "#e00";
//     anchor.style.color = "#fff";
//     anchor.style.fontWeight = "600";
//   }

// }




// for( let value of navItem ) {

//   const anchor = value.getElementsByTagName("a")[0];

//   if(anchor) {
//     anchor.style.backgroundColor = "#fff";
//     anchor.style.padding = "5px";
//     anchor.style.color = "#E00";
//     anchor.style.fontWeight = "600";
//   }

// }




// we cannot use forEach() directly here in HTML collection,
// we first need to convert it to an array then use forEach() loop

/*
Array.from() in JavaScript
Array.from() is a built-in JavaScript method that creates a new array instance from an array-like object. 
*/

const arrNavItem = Array.from(navItem); // (3) [li.nav-item, li.nav-item, li.nav-item]

console.log(arrNavItem);
console.log(Array.isArray(arrNavItem));

arrNavItem.forEach(function(item){
  
  const anchor = item.getElementsByTagName("a")[0];

  if(anchor) {
    anchor.style.backgroundColor = "#fff";
    anchor.style.padding = "5px";
    anchor.style.color = "#E00";
    anchor.style.fontWeight = "600";
  }

});

/*
Summary
NodeList: Has .forEach() and can be used directly.
HTMLCollection: Does NOT have .forEach(), but can be converted to an array first.
*/