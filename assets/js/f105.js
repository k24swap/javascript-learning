// file no - 13


// DOM Tutorial
// textContent and innerText




// textContent 

// const mainHeading = document.querySelector("#main-heading");
// console.log(mainHeading);
// // console.dir(mainHeading);

// console.log(mainHeading.textContent);

// mainHeading.textContent = "This is something new!";

// console.log(mainHeading.textContent);





// innerText

const mymainHeading = document.querySelector("#main-heading");

/* textContent will give us all the text inside the element 
even if the inside content is displayed:none, 

give us the content of child element also */
console.log(mymainHeading.textContent);
// Output - Manage your tasks Hello

/* innerText will give us only the text that is visible not the hidden one, 

does not give us the content of child element */
console.log(mymainHeading.innerText);
// Output - Manage your tasks

mymainHeading.innerText = "Changed the heading to a new One!";

console.log(mymainHeading.innerText);

