// file no - 12 - xhr.html

// Error Handling + XHR requests chaining

/*

Key Points:
xhr.onload: Called when the request completes successfully (even for HTTP errors like 404).

xhr.onerror: Called only for network-level errors (e.g., no internet).

xhr.ontimeout: Called if the request exceeds the specified timeout duration.

xhr.status: Use this to check the HTTP status code (e.g., 200 OK, 404 Not Found).

xhr.statusText: Gives the text message associated with the status code.



Here’s a breakdown of HTTP status codes you can encounter when handling XHR (or any HTTP) requests, grouped by category:

1xx: Informational
100 Continue – Initial part of the request received; client should continue.

101 Switching Protocols – Server is switching protocols (e.g., HTTP to WebSocket).

2xx: Success
200 OK – Request succeeded. Most common success status.

201 Created – Resource created (e.g., after POST).

202 Accepted – Request accepted for processing but not yet completed.

204 No Content – Success, but no data returned.

3xx: Redirection
301 Moved Permanently – Resource moved permanently.

302 Found – Temporary redirect.

304 Not Modified – Cached version is valid; no need to resend data.

4xx: Client Errors
400 Bad Request – Malformed syntax or invalid request.

401 Unauthorized – Authentication required or failed.

403 Forbidden – Server understood but refuses to authorize.

404 Not Found – Resource not found.

405 Method Not Allowed – Method not supported for this resource.

408 Request Timeout – Client didn’t produce a request in time.

429 Too Many Requests – Rate limit exceeded.

5xx: Server Errors
500 Internal Server Error – Generic server error.

501 Not Implemented – Server doesn't support the request method.

502 Bad Gateway – Invalid response from upstream server.

503 Service Unavailable – Server temporarily unavailable.

504 Gateway Timeout – Server didn't receive a timely response from upstream.

*/

console.log("xhr START!");

// Error handling + XHR request Chaining

// const URL = "https://jsonplaceholder.typicode.com/postss";
const URL = "https://jsonplaceholder.typicode.com/posts";
const myJSONDiv = document.querySelector("#demo-JSON-data");
let my_HTML = "";

// xhr obejct create
const xhr = new XMLHttpRequest();
// console.log(xhr);

// xhr.open("Method", "URL", async)
xhr.open("GET", URL, true);

// This will run only after the readyState = 4 (DONE)
xhr.onload = function () {

  if( xhr.status >= 200 && xhr.status < 300 ) {
    
    const data = JSON.parse(this.responseText);
    console.log(data);
    // if (data.length > 0) {
      data.forEach(function (element) {
        my_HTML += `<div class="main-box" data-userId="${element.userId}">
                    <p class="my-id"> ${element.id} </p>
                    <div class="inside-data">
                      <p class="title"> ${element.title} </p> 
                      <p class="body"> ${element.body} </p> 
                    </div>
                  </div>`;
      });
      myJSONDiv.innerHTML = my_HTML;
    // }
    
      // XHR request Chaining
      const xhr2 = new XMLHttpRequest();
      xhr2.open("GET", "https://jsonplaceholder.typicode.com/posts/3", true); // by default its true only
      xhr2.onload = function() {
        if(xhr2.status >=200 && xhr2.status < 300) {
          const data2 = xhr2.responseURL;
          console.log(data2);
        }
        else {
          console.log(new Error("Some error has occured!"));
        }
      };
      xhr2.send();
    
  }
  
  else {
    return console.log(new Error("Some Error has occured!!!"));
  }

};

xhr.onerror = function() {
  console.log(new Error("These is some network error!"));
}

xhr.ontimeout = function() {
  console.log("Request exceeds the specified timeout!");
}

xhr.send();

console.log("xhr END!");
