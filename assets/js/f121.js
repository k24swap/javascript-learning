// file no - 29


// Events
// This keyword inside eventListener callback



const my_headline_btn = document.querySelector(".btn-headline");

// console.log(this); // by default refers to the global window object

// console.log(my_headline_btn);



// with normal function decleration & this refers to the element itself to which eventListener is added

// my_headline_btn.addEventListener("click", function(event) {

//   console.log(this);
//   /*
//   <button class="btn btn-headline">
//     <span>Learn More</span>
//   </button> 
//   */

//   console.log(event.target);
//   /*
//   <span>Learn More</span> 
//   */

// });




// with arrow function & here this refers to the global window object always outside its scope.

my_headline_btn.addEventListener("click", (event) => {

console.log(this);
// refers to the global window object - [object Window]

console.log(event.target);
// <span>Learn More</span>


// if you want to get the element btn then we can use this

console.log(event.currentTarget);
// <button class="btn btn-headline"><span>Learn More</span></button>

/*

Use event.currentTarget (Best for Events)
Since event.currentTarget always refers to the element the event listener is attached to, you can use it instead of this.

my_headline_btn.addEventListener("click", event => {
  console.log(event.currentTarget); // Refers to 'my_headline_btn'
  console.log(event.target); // <span>Learn More</span>
});

✅ This is the best solution when dealing with events because it's reliable and does not depend on function binding.

*/

});

/*

Arrow Function

🚫 Cannot use .bind()

 Why doesn't it work?

    Arrow functions do not have their own this; they inherit it from the lexical scope (the surrounding execution context).
    Since this is already set when the arrow function is created, .bind() has no effect.

Use .bind() with regular functions (function declarations & expressions) to set this explicitly.
Do not use .bind() with arrow functions as they already inherit this from their lexical scope.

*/
