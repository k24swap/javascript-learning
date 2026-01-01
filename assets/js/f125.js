// file no - 32


// Events
// Practice with events



// when we click on any btn the background color should be yellow and color #ddd

const my_btns = document.querySelectorAll(".my-buttons");

my_btns.forEach(function(currentElement){

  currentElement.addEventListener("click", function(event){

    event.target.style.backgroundColor = "#e00";
    event.target.style.color = "#fff";
    console.log(event.target.textContent);

  });

});
