// $(document).ready(function(){

//   alert("Document is ready");

// });

console.log("Document is now ready to work");

let mytable = document.querySelector("#table_main_panel_tbody");

const contentArr = [
  {fileContent: 'Hello world program', fileTitle: 'Hello world program'},
  {fileContent: 'Declare variable using var', fileTitle: 'Declare variable using var'},
  {fileContent: 'More about variable', fileTitle: 'More about variable'},
  {fileContent: 'Let', fileTitle: 'Let'},
  {fileContent: 'Const', fileTitle: 'Const'},
  {fileContent: 'String Indexing', fileTitle: 'String Indexing'},
  {fileContent: 'Useful string methods', fileTitle: 'Useful string methods'},
  {fileContent: 'data types, typeof operator, convert number to string', fileTitle: 'data types, typeof operator, convert number to string'},
  {fileContent: 'String concatenation', fileTitle: 'String concatenation'},
  {fileContent: 'Template Strings', fileTitle: 'Template Strings'},
  {fileContent: 'Primitive Data Types in Javascript ( string, boolean, number ) Null, undefined, BigInt, typeof', fileTitle: 'Primitive Data Types in Javascript ( string, boolean, number ) Null, undefined, BigInt, typeof'},
  {fileContent: 'Booleans and Comparison Operator', fileTitle: 'Booleans and Comparison Operator'},
  {fileContent: 'Truthy and Falsy Values', fileTitle: 'Truthy and Falsy Values'},
  {fileContent: 'If else statement', fileTitle: 'If else statement'},
  {fileContent: 'Ternary Operator', fileTitle: 'Ternary Operator'},
  {fileContent: '&& || operator', fileTitle: '&& || operator'},
  {fileContent: 'Nested if else', fileTitle: 'Nested if else'},
  {fileContent: 'If elseif else', fileTitle: 'If elseif else'},
  {fileContent: 'Switch statement', fileTitle: 'Switch statement'},
  {fileContent: 'While loop', fileTitle: 'While loop'},
  {fileContent: 'While loop examples', fileTitle: 'While loop examples'},
  {fileContent: 'For loop', fileTitle: 'For loop'},
  {fileContent: 'For loop examples', fileTitle: 'For loop examples'},
  {fileContent: 'Break and continue keyword', fileTitle: 'Break and continue keyword'},
  {fileContent: 'Do while loop', fileTitle: 'Do while loop'},
  {fileContent: 'Intro to arrays', fileTitle: 'Intro to arrays'},
  {fileContent: 'Push pop shift unshift', fileTitle: 'Push pop shift unshift'},
  {fileContent: 'Primitive vs reference data types', fileTitle: 'Primitive vs reference data types'},
  {fileContent: 'Clone array & spread operator', fileTitle: 'Clone array & spread operator'},
  {fileContent: 'For loop', fileTitle: 'For loop'}, // Duplicate
  {fileContent: 'use const for creating arrays', fileTitle: 'use const for creating arrays'},
  {fileContent: 'While loop in array', fileTitle: 'While loop in array'},
  {fileContent: 'For of loop', fileTitle: 'For of loop'},
  {fileContent: 'For in loop', fileTitle: 'For in loop'},
  {fileContent: 'Array destructuring', fileTitle: 'Array destructuring'},
  {fileContent: 'Intro to objects', fileTitle: 'Intro to objects'},
  {fileContent: 'Dot vs Bracket Notation', fileTitle: 'Dot vs Bracket Notation'},
  {fileContent: 'Iterate objects', fileTitle: 'Iterate objects'},
  {fileContent: 'Computed properties', fileTitle: 'Computed properties'},
  {fileContent: 'Spread operator in objects', fileTitle: 'Spread operator in objects'},
  {fileContent: 'Object Destructuring', fileTitle: 'Object Destructuring'},
  {fileContent: 'Objects inside Array', fileTitle: 'Objects inside Array'},
  {fileContent: 'Nested Destructuring', fileTitle: 'Nested Destructuring'},
  {fileContent: 'Function declaration', fileTitle: 'Function declaration'},
  {fileContent: 'Function Expression', fileTitle: 'Function Expression'},
  {fileContent: 'Arrow Functions', fileTitle: 'Arrow Functions'},
  {fileContent: 'Function declarations are hoisted (covered in great detail, later in this course)', fileTitle: 'Function declarations are hoisted'},
  {fileContent: 'Function inside function', fileTitle: 'Function inside function'},
  {fileContent: 'Lexical Scope', fileTitle: 'Lexical Scope'},
  {fileContent: 'Block Scope Vs Function Scope', fileTitle: 'Block Scope Vs Function Scope'},
  {fileContent: 'Default Parameters', fileTitle: 'Default Parameters'},
  {fileContent: 'Rest Parameters', fileTitle: 'Rest Parameters'},
  {fileContent: 'Parameter Destructuring', fileTitle: 'Parameter Destructuring'},
  {fileContent: 'Very brief intro to callback functions (covered in great detail, later in this course)', fileTitle: 'Very brief intro to callback functions'},
  {fileContent: 'Functions returning Functions', fileTitle: 'Functions returning Functions'},
  {fileContent: 'Foreach method', fileTitle: 'Foreach method'},
  {fileContent: 'Map method', fileTitle: 'Map method'},
  {fileContent: 'Filter', fileTitle: 'Filter'},
  {fileContent: 'Reduce', fileTitle: 'Reduce'},
  {fileContent: 'Sort', fileTitle: 'Sort'},
  {fileContent: 'Find', fileTitle: 'Find'},
  {fileContent: 'Every', fileTitle: 'Every'},
  {fileContent: 'Some', fileTitle: 'Some'},
  {fileContent: 'Fill method', fileTitle: 'Fill method'},
  {fileContent: 'Splice method', fileTitle: 'Splice method'},
  {fileContent: 'Iterables', fileTitle: 'Iterables'},
  {fileContent: 'Sets', fileTitle: 'Sets'},
  {fileContent: 'Maps', fileTitle: 'Maps'},
  {fileContent: 'Object.assign', fileTitle: 'Object.assign'},
  {fileContent: 'Optional chaining', fileTitle: 'Optional chaining'},
  {fileContent: 'Methods', fileTitle: 'Methods'},
  {fileContent: 'This keyword, Window object', fileTitle: 'This keyword, Window object'},
  {fileContent: 'Call, apply and bind method', fileTitle: 'Call, apply and bind method'},
  {fileContent: 'Some warnings', fileTitle: 'Some warnings'},
  {fileContent: 'This inside arrow functions', fileTitle: 'This inside arrow functions'},
  {fileContent: 'Short syntax for methods', fileTitle: 'Short syntax for methods'},
  {fileContent: 'Factory functions & discuss some memory related problems', fileTitle: 'Factory functions & discuss some memory related problems'},
  {fileContent: 'First solution to that problem', fileTitle: 'First solution to that problem'},
  {fileContent: 'Why that solution isn’t that great', fileTitle: 'Why that solution isn’t that great'},
  {fileContent: 'What is __proto__, [[prototype]]', fileTitle: 'What is __proto__, [[prototype]]'},
  {fileContent: 'What is prototype', fileTitle: 'What is prototype'},
  {fileContent: 'Use prototype', fileTitle: 'Use prototype'},
  {fileContent: 'New keyword', fileTitle: 'New keyword'},
  {fileContent: 'Constructor function with new keyword', fileTitle: 'Constructor function with new keyword'},
  {fileContent: 'More discussion about proto and prototype', fileTitle: 'More discussion about proto and prototype'},
  {fileContent: 'Class keyword', fileTitle: 'Class keyword'},
  {fileContent: "Use of OOP's concepts in Js" , fileTitle: "Use of OOP's concepts in Js"},
  {fileContent: 'Super keyword', fileTitle: 'Super keyword'},
  {fileContent: 'Polymorphism - Method Overriding in classes in OOPs Js', fileTitle: 'Polymorphism - Method Overriding in classes in OOPs Js'},
  {fileContent: 'Getters and setters', fileTitle: 'Getters and setters'},
  {fileContent: "Static methods and properties", fileTitle: "Static methods and properties"},
  {fileContent: "Global Execution context - This and window in global execution context, var & let", fileTitle: "Global Execution context - This and window in global execution context, var & let"},
  {fileContent: "Hoisting - function decleration", fileTitle: "Hoisting - function decleration"},
  {fileContent: "Hoisting - function expression", fileTitle: "Hoisting - function expression"},
  {fileContent: "Hoisting - using let & const", fileTitle: "Hoisting - using let & const"},
  {fileContent: "Function execution context", fileTitle: "Function execution context"},
  {fileContent: "Scope chain and lexical environment", fileTitle: "Scope chain and lexical environment"},
  {fileContent: "Introduction to closures in Js", fileTitle: "Introduction to closures in Js"},
  {fileContent: "closures in Js - Example 1", fileTitle: "closures in Js - Example 1"},
  {fileContent: "closures in Js - Example 2", fileTitle: "closures in Js - Example 2"},
  {fileContent: "closures in Js - Example 3", fileTitle: "closures in Js - Example 3"},
  {fileContent: "DOM Tutorial - Introduction", fileTitle: "DOM Tutorial - Introduction"},
  {fileContent: "DOM Tutorial - select element by getElementById", fileTitle: "DOM Tutorial - select element by getElementById"},
  {fileContent: "DOM Tutorial - select element using query selector", fileTitle: "DOM Tutorial - select element using query selector"},
  {fileContent: "DOM Tutorial - textContent and innerText", fileTitle: "DOM Tutorial - textContent and innerText"},
  {fileContent: "DOM Tutorial - change the styles of element with style property", fileTitle: "DOM Tutorial - change the styles of element with style property"},
  {fileContent: "DOM Tutorial - getAttribute() and setAttribute() in Js", fileTitle: "DOM Tutorial - getAttribute() and setAttribute() in Js"},
  {fileContent: "DOM Tutorial - get multiple elements using getElementsByClassName(), get multiple elements items using querySelectorAll()", fileTitle: "DOM Tutorial - get multiple elements using getElementsByClassName(), get multiple elements items using querySelectorAll()"},
  {fileContent: "DOM Tutorial - Select multiple elements and loop through them", fileTitle: "DOM Tutorial - Select multiple elements and loop through them"},
  {fileContent: "DOM Tutorial - innerHTML", fileTitle: "DOM Tutorial - innerHTML"},
  {fileContent: "DOM Tutorial - Deeply understand dom tree, root node , element nodes, text nodes", fileTitle: "DOM Tutorial - Deeply understand dom tree, root node , element nodes, text nodes"},
  {fileContent: "DOM Tutorial - classList", fileTitle: "DOM Tutorial - classList"},
  {fileContent: "DOM Tutorial - using innerHTML to add new elements", fileTitle: "DOM Tutorial - using innerHTML to add new elements"},
  {fileContent: "DOM Tutorial - using document.createElement(), append(), prepend(), before(), after(), remove()", fileTitle: "DOM Tutorial - using document.createElement(), append(), prepend(), before(), after(), remove()"},
  {fileContent: "DOM Tutorial - using elem.insertAdjacentHTML(where, HTML)", fileTitle: "DOM Tutorial - using elem.insertAdjacentHTML(where, HTML)"},
  {fileContent: "DOM Tutorial - cloneNode(true)", fileTitle: "DOM Tutorial - cloneNode(true)"},
  {fileContent: "DOM Tutorial - Dom manipulation, some old methods to support IE - appendChild(A), insertBefore(A,B), replaceChild(A,B), removeChild(A)", fileTitle: "DOM Tutorial - Dom manipulation, some old methods to support IE - appendChild(A), insertBefore(A,B), replaceChild(A,B), removeChild(A)"},
  {fileContent: "DOM Tutorial - Static List ( NodeList ) and Live List ( HTMLCollection )", fileTitle: "DOM Tutorial - Static List ( NodeList ) and Live List ( HTMLCollection )"},
  {fileContent: "DOM Tutorial - how to get dimensions of an element [ elem.getBoundingClientRect() ]", fileTitle: "DOM Tutorial - how to get dimensions of an element [ elem.getBoundingClientRect() ]"},
  {fileContent: "Events - Introduction to events(click)", fileTitle: "Events - Introduction to events(click)"},
  {fileContent: "Events - This keyword inside eventListener callback", fileTitle: "Events - This keyword inside eventListener callback"},
  {fileContent: "Events - Add events on multiple elements", fileTitle: "Events - Add events on multiple elements"},
  {fileContent: "Events - Event object", fileTitle: "Events - Event object"},
  {fileContent: "Events - How event listener works", fileTitle: "Events - How event listener works"},
  {fileContent: "Events - Practice with events", fileTitle: "Events - Practice with events"},
  {fileContent: "Events - Create demo project(little-demo.html file)", fileTitle: "Events - Create demo project(little-demo.html file)"},
  {fileContent: "Events - More events like keypress event, mouseover event, mouseleave event", fileTitle: "Events - More events like keypress event, mouseover event, mouseleave event"},
  {fileContent: "Events - event bubbling, event capturing, event delegation", fileTitle: "Events - event bubbling, event capturing, event delegation"},
  {fileContent: "Events - Create Project using event delegation", fileTitle: "Events - Create Project using event delegation"},
  {fileContent: "Async Js - synchronous programming vs asynchronous programming", fileTitle: "Async Js - synchronous programming vs asynchronous programming"},
  {fileContent: "Async Js - SetInterval and create little project with setInterval", fileTitle: "Async Js - SetInterval and create little project with setInterval"},
  {fileContent: "Async Js - Understand callbacks in general", fileTitle: "Async Js - Understand callbacks in general"},
  {fileContent: "Async Js - callback hell & pyramid of DOM", fileTitle: "Async Js - callback hell & pyramid of DOM"},
  {fileContent: "Async Js - Intro to promises", fileTitle: "Async Js - Intro to promises"},
  {fileContent: "Async Js - function returning promise", fileTitle: "Async Js - function returning promise"},
  {fileContent: "Async Js - promises and setTimeout()", fileTitle: "Async Js - promises and setTimeout()"},
  {fileContent: "Async Js - promise.resolve, promise chaining", fileTitle: "Async Js - promise.resolve, promise chaining"},
  {fileContent: "Async Js - pyramid of dom with functions & using promise chaining", fileTitle: "Async Js - pyramid of dom with functions & using promise chaining"},
  {fileContent: "Async Js - Intro to Ajax, HTTP Request", fileTitle: "Async Js - Intro to Ajax, HTTP Request"},
  {fileContent: "Async Js - XHR requests", fileTitle: "Async Js - XHR requests"},
  {fileContent: "Async Js - Error Handling + XHR requests chaining", fileTitle: "Async Js - Error Handling + XHR requests chaining"},
  {fileContent: "Async Js - Promisifying XHR requests and chaining using then method", fileTitle: "Async Js - Promisifying XHR requests and chaining using then method"},
  {fileContent: "Async Js - Fetch API - Error Handling, (GET, POST, PUT, PATCH, DELETE)", fileTitle: "Async Js - Fetch API - Error Handling, (GET, POST, PUT, PATCH, DELETE)"},
  {fileContent: "Async Js - Consume Promises with async and Await", fileTitle: "Async Js - Consume Promises with async and Await"},
];


mytable.innerHTML = ''; // Empty the <tbody>
let my_custmHTML = '';
 
for( let key in contentArr ) {
  // debugger;
  // console.log('The key[' + key + '] value is ' + contentArr[key]); // The key[0] value is [object Object]

  /* When we try to concatenate an object with a string in JavaScript, 
  it automatically converts the object to a string using its toString() method, 
  which results in [object Object]. 
  To properly display the contents of the object, 
  you can use JSON.stringify(), which converts the object to a JSON string format. */
  
  // console.log('The key[' + key + '] value is ' + JSON.stringify(contentArr[key]));
  console.log(`The key[${key}] value is ${JSON.stringify(contentArr[key])}`);

  let myNumKey = parseInt(key);

  my_custmHTML += `<tr>
                        <td><span>${myNumKey+1}</span></td>
                        <td>
                          <a href="assets/js/f${myNumKey+1}.js" title="${contentArr[key].fileTitle}" target="_blank">
                            <span>${contentArr[key].fileContent}</span>
                          </a>
                        </td>
                      </tr>`;   

}

// Update the table once after the loop
mytable.innerHTML = my_custmHTML;

/* code for Js file no 102.js -----START----- */

console.log("I am working for myTag 102.js file!");

const myTag = document.querySelector("#table_main_panel_tbody tr:nth-of-type(n+92) a[title='DOM Tutorial - Introduction']");

/* This will open the page within the same page */
// myTag.setAttribute("onclick","window.location.href='DOM-Tutorial/DOM-index.html'"); 

/* This will open the page in a new window */
myTag.setAttribute("onclick","window.open('DOM-Tutorial/DOM-index.html', '_blank'); return false;");



console.log("I am working for myNewTag 111.js file!");

const myNewTag = document.querySelector("#table_main_panel_tbody tr:nth-of-type(n+92) a[title='DOM Tutorial - Deeply understand dom tree, root node , element nodes, text nodes']");

/* This will open the page in a new window */
myNewTag.setAttribute("onclick","window.open('DOM-Tutorial/DOM-Deep-index.html', '_blank'); return false;");



console.log("I am working for Events 126.js file!");

const myNewEventTag = document.querySelector("#table_main_panel_tbody tr:nth-of-type(n+92) a[title='Events - Create demo project(little-demo.html file)']");

/* This will open the page in a new window */
myNewEventTag.setAttribute("onclick","window.open('DOM-Tutorial/little-demo.html', '_blank'); return false;");



console.log("I am working for Create project using event delegation 129.js file!");

const myNewEventProjectTag = document.querySelector("#table_main_panel_tbody tr:nth-of-type(n+92) a[title='Events - Create Project using event delegation']");

/* This will open the page in a new window */
myNewEventProjectTag.setAttribute("onclick","window.open('DOM-Tutorial/DOM-index.html', '_blank'); return false;");



console.log("I am working for Async Js 130.js file!");

const myAsyncTag = document.querySelector("#table_main_panel_tbody tr:nth-of-type(n+92) a[title='Async Js - synchronous programming vs asynchronous programming']");

myAsyncTag.setAttribute("onclick", "window.open('Asynchronous-JavaScript/async-code.html', '_blank'); return false;");



console.log("I am working for Async Js 131.js file!");

const mysetIntervalTag = document.querySelector("#table_main_panel_tbody tr:nth-of-type(n+92) a[title='Async Js - SetInterval and create little project with setInterval']");

mysetIntervalTag.setAttribute("onclick", "window.open('Asynchronous-JavaScript/setInterval.html', '_blank'); return false;");


/*

Explanation:
window.open('URL', '_blank'):

URL: The URL to open (DOM-Tutorial/DOM-index.html in your case).
'_blank': Specifies that the page should open in a new tab or window.
return false;:

Prevents the default behavior of the <a> tag (href="assets/js/f102.js") from being executed 
when the link is clicked.

target="_blank":

This is no longer necessary when using window.open(), 
but it doesn't harm to keep it if you're also relying on the href.
Now, clicking the link will open the URL specified in window.open() in a new tab or window, 
and the href won't be triggered.

*/

/* code for Js file no 102.js -----END----- */

