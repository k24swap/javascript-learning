// file no - 18


// DOM Tutorial
// innerHTML


const myHeadline = document.querySelector(".headline");

console.log(myHeadline.innerHTML);
/*
 <h2 id="main-heading">
        Manage your tasks <span style="display: none">Hello</span>
      </h2>
      <button class="btn btn-headline">Learn More</button> 
*/

// Now I can change the innerHTML of this element directly

myHeadline.innerHTML = "<h2> This is inner HTML Text </h2>";

console.log(myHeadline.innerHTML);

let dynamocode =  "<p class=\"innerdata\"> This is subtext of the heading data </p>" +
                  "<button type=\"button\" style=\"padding: 6px 12px;\"> Testing Button </button>"; 

myHeadline.innerHTML += dynamocode;

console.log(myHeadline.innerHTML);
