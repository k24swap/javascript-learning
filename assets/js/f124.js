// file no - 32


// Events
// How event listener works


console.log("Script Start!!!");


const all_btns = document.querySelectorAll(".my-buttnss");
// console.log(all_btns);

// using forEach() loop

all_btns.forEach((currentElemt) => {
  
  currentElemt.addEventListener("click", (event) => { 
    
    // delay
    let num = 0;
    for(let i=0; i<= 1000000000; i++) {
      num = num + i;
    }

    console.log(event.target.textContent, "Num: " + num);
    
  });
  
});

// delay
let outerVar = 0;
for(let i=0; i<= 1000000000; i++) {
  outerVar = outerVar + i;
}

console.log("outerVar: " + outerVar);

console.log("Script End!!!");

/*

The browser has 2 things 
1) Javascript Engine                     (v8 or spiderMonkey)
2) Web API


All the synchronous code/tasks/operations are taken care by Javascript engine,
All the asynchronous code/tasks/operations are taken care by Web APIs.
Web APIs play a crucial role in how JavaScript handles asynchronous operations

JavaScript runs in a single-threaded environment, meaning it executes code line by line in a call stack. 
However, thanks to the Web APIs, it can handle asynchronous tasks like:
Event listeners (addEventListener), etc.


Flowchart of How Web APIs Handle Events

1️⃣ JavaScript executes `addEventListener`
2️⃣ The Web API stores the event listener in internal event table
3️⃣ JavaScript moves on (executes remaining code)
4️⃣ User clicks a button
5️⃣ Web API sends the event and all its info like event object, callback() to the callback queue or event queue
6️⃣ Event loop constantly checks if the call stack is empty
7️⃣ If empty, the callback function is executed in the call stack one by one.




The JavaScript engine begins executing the code from top to bottom.

querySelectorAll(".my-buttnss") selects all elements with the class .my-buttnss.

It returns a NodeList of buttons.

The forEach loop iterates over each button and attaches a click event listener.

However, no event is triggered yet. 



The browser just registers the event listeners and moves on.

How it register's ?

forEach() Iterates Over Each Button

The loop runs once per button.

During each iteration, currentElemt refers to one button at a time.

addEventListener("click", callbackFunction) Executes

This registers a click event listener for each button.

The browser does not execute the callback function immediately.

It just tells the browser:

"Hey browser, whenever this button is clicked in the future, execute this function."

The function is stored but not called yet.


Where is this stored?

1) JavaScript Registers the Event Listener

  - The addEventListener call itself is synchronous, meaning it executes immediately.

  - However, the function inside does not run yet.

  - Instead, JavaScript tells the Web API (provided by the browser):

    "Hey, store this function and execute it whenever the user clicks this element."

2) The Web API Stores the Listener

  - The browser keeps track of all event listeners in an internal event table.

  - The function is stored but not executed immediately.

3) JavaScript Execution Continues

  - JavaScript doesn’t stop or wait for a click.

  - It keeps executing the rest of the script.

4) User Clicks a Button

  - Now, a click event occurs.

  - The browser checks its event table and finds a registered handler.

5) Web API Pushes the Event to the Event Queue or Callback Queue

  - The Web API does not execute the function directly.

  - Instead, it places the event inside the Callback Queue or event queue.

6) The Event Loop Pushes It to the Call Stack

  - The event loop constantly checks if the call stack is empty.

  - If it's empty, the event loop moves the function from the Callback Queue or event queue to the call stack.

  - JavaScript then executes the function.




Flowchart of How Web APIs Handle Events

1️⃣ JavaScript executes `addEventListener`
2️⃣ The Web API stores the event listener
3️⃣ JavaScript moves on (executes remaining code)
4️⃣ User clicks a button
5️⃣ Web API sends the event and all its info like event object, callback() to the callback queue or event queue
6️⃣ Event loop checks if the call stack is empty
7️⃣ The callback function is executed in the call stack


*/



























// with event delegation

// const main_div = document.querySelector(".my-buttons");
// console.log(main_div);

// main_div.addEventListener("click", function(event){

//   if( event.target.classList.contains("my-buttnss") ) {
    
//     console.log("124");

//     // console.log(main_div.textContent); // here this context refers to main_div so it gives all btn values
//     // both the lines are same
//     console.log(this.textContent); // here this context refers to main_div so it gives all btn values

//     console.log(event.target.textContent);

//   }

// });
