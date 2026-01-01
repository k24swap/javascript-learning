// file no - 35


// Events
// event bubbling
// event capturing
// event delegation


const my_grandParent = document.querySelector(".grandparent");
// const my_parent = document.querySelector(".parent");
// const my_child = document.querySelector(".child");

/*

When an event occurs on an element, it can propagate (travel) through the DOM in two phases:

Event Capturing (Trickling Phase) – Top to Bottom

Event Bubbling – Bottom to Top


1. Event Bubbling (Bottom to Top)
The event starts from the targeted element and moves upward through its parent elements.

Example: Clicking on a button inside a <div> will trigger the button’s click event first, 
then its parent <div>, and then the <body>.

<div id="parent">
    <button id="child">Click Me</button>
</div>

<script>
    document.getElementById("parent").addEventListener("click", function () {
        console.log("Parent clicked!");
    });

    document.getElementById("child").addEventListener("click", function () {
        console.log("Child clicked!");
    });
</script>

Output when button is clicked:
Child clicked!
Parent clicked!

(Default behavior is bubbling.)

*/



// event bubbling

// my_child.addEventListener("click", function() {

//   console.log("Event Bubbling --- child!!");

// });

// my_parent.addEventListener("click", function() {

//   console.log("Event Bubbling --- parent!!");

// });

// my_grandParent.addEventListener("click", function() {

//   console.log("Event Bubbling --- grandparent!!");

// });

// document.body.addEventListener("click", function() {

//   console.log("Event Bubbling --- document.body!!");

// });

/*
when we click on the child element its effect is travelled up to the grandparent level.
Output:
Event Bubbling --- child!!
Event Bubbling --- parent!!
Event Bubbling --- grandparent!!
Event Bubbling --- document.body!! 
*/








/*

2. Event Capturing (Top to Bottom)
The event starts from the top-most parent and goes downward to the target element.

To enable capturing, pass true as the third argument in addEventListener().

document.getElementById("parent").addEventListener("click", function () {
    console.log("Parent clicked!");
}, true); // Capturing mode

document.getElementById("child").addEventListener("click", function () {
    console.log("Child clicked!");
}, true); // Capturing mode


Output when button is clicked:

Parent clicked!
Child clicked!

(Events are handled from top to bottom.)


Stopping Propagation
Use event.stopPropagation() to stop the event from bubbling or capturing further.

document.getElementById("child").addEventListener("click", function (event) {
    console.log("Child clicked!");
    event.stopPropagation(); // Stops event bubbling
});

Now, clicking the button will only log:

Child clicked!

The parent will not get triggered.

*/



// Event Capturing

// my_child.addEventListener("click", function() {

//   console.log("Event Capturing ---- child!!!!");

// }, true);

// my_parent.addEventListener("click", function() {

//   console.log("Event Capturing ---- parent!!!!");

// }, true);

// my_grandParent.addEventListener("click", function() {

//   console.log("Event Capturing ---- grandParent!!!!");

// }, true);

// document.body.addEventListener("click", function() {

//   console.log("Event Capturing ---- document.body!!!!");

// }, true);

/*
Output:
Event Capturing ---- document.body!!!!
Event Capturing ---- grandParent!!!!
Event Capturing ---- parent!!!!
Event Capturing ---- child!!!!
Event Bubbling --- child!!
Event Bubbling --- parent!!
Event Bubbling --- grandparent!!
Event Bubbling --- document.body!! 
*/



/*

Real world example of event capturing

Event capturing is less commonly used than bubbling but is useful in specific scenarios.

Preventing Unintended Bubbling Effects
Sometimes, bubbling can trigger multiple unintended events.

Capturing ensures only high-level elements process the event first before it reaches deeper children.

Example: Close a dropdown when clicking anywhere on the document

<div id="dropdown">
    <button>Toggle Dropdown</button>
    <div class="menu">Menu Items</div>
</div>

<script>
    document.addEventListener("click", function () {
        console.log("Closing dropdown (Captured first)");
        document.getElementById("dropdown").classList.remove("open");
    }, true); // Capturing ensures this runs before bubbling elements

    document.getElementById("dropdown").addEventListener("click", function (event) {
        console.log("Dropdown clicked! (This should not close it)");
        event.stopPropagation(); // Prevents bubbling from closing it
    });
</script>

Why Use Capturing?
The document's click event fires before the dropdown's click event.

Prevents cases where clicking inside the dropdown immediately closes it due to bubbling.

*/










// Event Delegation

my_grandParent.addEventListener("click", function(event) {

  console.log(event.target);
  console.log(event.target.textContent);
  return ( event.target.style.backgroundColor = "#e00");

});

