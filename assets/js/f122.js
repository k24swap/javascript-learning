// file no - 30


// Events
// Add events on multiple elements





// event delegation way

// const my_new_btns = document.querySelector(".my-buttons");
// // console.log(my_new_btns);

// my_new_btns.addEventListener("click", function(event) {

//   if(event.target.classList.contains("my-buttnss")) {
//     console.log(event.target.textContent);
//   }

// });






// using for loop with querySelectorAll()

const all_btns = document.querySelectorAll(".my-buttnss");
console.log(all_btns); 



// for of loop

// for( let butn of all_btns ) {
  
//   // butn.addEventListener("click", function() {

//   //   console.log(this.textContent);

//   // });

//   butn.addEventListener("click", (event) => {

//     // console.log(this.textContent); // undefined

//     // so here to get the element bntn we will use event.currentTarget
//     console.log(event.currentTarget.textContent);

//   });

// }



// using forEach() loop 

all_btns.forEach(function(currentElement, index) {

  currentElement.addEventListener("click", function(event) {

    console.log(event.currentTarget.textContent);

  });

});
