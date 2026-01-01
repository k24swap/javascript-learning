// file no - 34


// Events
// More events like
// keypress event
// mouseover event
// mouseleave event



const my_event_input_btn = document.querySelector("#event_input_btn");

my_event_input_btn.addEventListener("keypress", function(event){

  console.log(event.key);

});

const my_btn_headline = document.querySelector(".btn-headline");

my_btn_headline.addEventListener("mouseover", function(){

  console.log("mouseover event is triggred!");

});

my_btn_headline.addEventListener("mouseleave", function() {

  console.log("mouseleave event is triggred!!!")

});
