// file no - 11 - xhr.html


// XHR requests

console.log("xhr START!");

// const my_URL = "https://jsonplaceholder.typicode.com/posts";

// // Step 1: Create XHR object
// const xhr = new XMLHttpRequest();
// // console.log(xhr); // data object of XHR


// console.log(xhr);
// console.log(xhr.readyState); // 0


// // Step 2: Configure it (method, URL, async) , methods - GET, POST, PUT, PATCH, DELETE
// xhr.open("GET", my_URL, true);


// console.log(xhr);
// console.log(xhr.readyState); // 1


// // Step 3: Set up a callback
// xhr.onreadystatechange = function() {

//   console.log(xhr);
//   console.log(xhr.readyState);

// };


// // Step 4: Send the request
// xhr.send();
 




/*

🔸 What is XHR in AJAX?
✅ XHR stands for XMLHttpRequest
It's a built-in JavaScript object that allows web pages to make asynchronous HTTP requests to servers without reloading the entire page.

💡 What is AJAX?
AJAX = Asynchronous JavaScript and XML
But today we mostly use JSON instead of XML.

Key Idea: AJAX lets your page fetch or send data to a server in the background, without refreshing the whole page.

🔧 Creating and Using XHR
🔹 Basic Steps:
Create an XMLHttpRequest object

Set up the request using .open()

Define a callback using .onreadystatechange

Send the request using .send()


🧠 Understanding .readyState Values

Value	Meaning:

0	UNSENT – XHR created but not opened yet
1	OPENED – open() has been called
2	HEADERS_RECEIVED – Server responded with headers
3	LOADING – Loading response (in progress)
4	DONE – Request finished and response is ready


✅ Most Common XHR status Codes

Status Code	Meaning	Description:

200	OK	The request succeeded. You get a valid response.
201	Created	A new resource was successfully created (usually after a POST).
400	Bad Request	The request had invalid syntax or data.
401	Unauthorized	You are not authorized (e.g., missing token).
403	Forbidden	Server understood the request but refuses to authorize it.
404	Not Found	The URL/resource doesn’t exist on the server.
500	Internal Server Error	A generic server error occurred.
503	Service Unavailable	Server is overloaded or down temporarily.

https://www.w3schools.com/Xml/ajax_intro.asp

*/






// // const URL = "https://jsonplaceholder.typicode.com/postss";
// const URL = "https://jsonplaceholder.typicode.com/posts";

// // Step 1: Create XHR object
// const xhr = new XMLHttpRequest();
// console.log(xhr);

// // Step 2: Configure it open (method, URL, async)
// xhr.open("GET", URL, true); // xhr.open("Method", "URL", [async]);

// // Step 3: Set up a callback
// xhr.onreadystatechange = function() {

//   // console.log(xhr.readyState);

//   if( xhr.readyState === 4 && xhr.status === 200 ) {
//     const my_response = xhr.responseText;
//     console.log(my_response);
//     console.log(typeof my_response); // json data is always in a string format
    
//     const data = JSON.parse(my_response);
//     console.log(data);
//   }

// };

// // Step 4: Send the request
// xhr.send();









const URL = "https://jsonplaceholder.typicode.com/posts";
const myJSONDiv = document.querySelector("#demo-JSON-data"); 
let my_HTML = "";

// xhr obejct create
const xhr = new XMLHttpRequest();

// xhr.open("Method", "URL", async)
xhr.open("GET", URL, true);

// This will run only after the readyState = 4 (DONE)
xhr.onload = function() {

  const data = JSON.parse(this.responseText); 
  console.log(data);

  if (data.length > 0) {

  data.forEach(function(element) {
    my_HTML += `<div class="main-box" data-userId="${element.userId}">
                  <p class="my-id"> ${element.id} </p>
                  <div class="inside-data">
                    <p class="title"> ${element.title} </p> 
                    <p class="body"> ${element.body} </p> 
                  </div>
                </div>`;
  }); 

  myJSONDiv.innerHTML = my_HTML;

  }

  else {

    return console.log(new Error("Some Error has occured!!!"));

  }

};

xhr.send();
