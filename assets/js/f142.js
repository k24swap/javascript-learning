// file no - 13 - xhr.html

// Promisifying XHR requests and chaining using then method


console.log("xhr START!");

const URL = "https://jsonplaceholder.typicode.com/posts";
const myJSONDiv2 = document.querySelector("#demo-JSON-data"); 
let my_HTML = ""; 

function sendRequest(method, url) {

  return new Promise((resolve, reject) => {

    const xhr = new XMLHttpRequest();
    xhr.open(method, url, true);
    
    xhr.onload = function() {

      if(xhr.status >= 200 && xhr.status < 300) {
        const myResponseText = xhr.responseText;
        resolve(myResponseText);
      }
      else {
        reject(new Error("Some error has occured!"));
      }

    }

    xhr.onerror = () => {
      console.log(new Error("Network Error Detected!"));
    }

    xhr.send();

  });

}

// const testReq = sendRequest("GET", URL);
// console.log(testReq);

sendRequest("GET", URL)
  .then((result)=>{
    return result; // Promise.resolve(result)
  })
  .then((result) => {
    const data = JSON.parse(result);
    return data;
  })
  .then((data) => {
    if (data.length > 0) {
      data.forEach(function (element) {
        my_HTML += `<div class="main-box" data-userId="${element.userId}">
                      <p class="my-id"> ${element.id} </p>
                      <div class="inside-data">
                        <p class="title"> ${element.title} </p> 
                        <p class="body"> ${element.body} </p> 
                      </div>
                    </div>`;
      });
      myJSONDiv2.innerHTML = my_HTML;
    }
    
    const URL2 = `${URL}/${data[9].id}`;
    return URL2; // Promise.resolve(URL2)
  })
  .then((myURL) => {
    console.log("Data Retrieved Successfully!");
    return myURL;
  })
  .then((myURL) => {
    sendRequest("GET", myURL)
      .then((result) => {
        console.log(JSON.parse(result));
      })
  })
  .catch((error) => {
    console.log(new Error(error));
  });

console.log("xhr END!");
