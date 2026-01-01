// file no - 31


// Events
// Event object



/*

PointerEvent {isTrusted: true, pointerId: 1, width: 1, height: 1, pressure: 0, …}

whenever we add an event listener to an element and 
that event is triggered then the browser automatically 
gives the callback function() to the Js Engine to execute along with
some extra info about the event in the form of ( event Object ) --- [ function(event) {} ]
This tells us what kind of event is there, this event object has a lot of properties through which we can
use to manipulate our attached element, properties like event.target, event.currentTarget, etc.

*/

const my_btns = document.querySelectorAll(".my-buttnss");
console.log(my_btns);

// now we can loop through the NodeList and add event listeners to it.

my_btns.forEach(function(element, index){

  element.addEventListener("click", function(event) {

    console.log(event); // event object ---- PointerEvent {isTrusted: true, pointerId: 1, width: 1, height: 1, pressure: 0, …}
    // This tells us what kind of event is there, 
    // this event object has a lot of properties through which we can
    // use to manipulate our attached element, 
    // properties like event.target, event.currentTarget, etc.

    console.log(event.target.textContent);

  });

});

/*

jab bhi mai
kisi bhi element pe event listener add hoga
js Engine --— line by line execute karta hai
browser ———— js Engine + extra features
browser ————— js Engine + WebApi

jab browser ko pata chala ki user ne event perform kia example -click event
jo hum listen kar rahe hai
browser ---- 2
1.) callback function hai vo js Engine ko dedeta hain
2.) callback function ke sath vo jo event hua hai uski information bhi dedeta hain i.e event Object

*/
