// file no - 14 - xhr.html

// Fetch API - Error Handling, (GET, POST, PUT, PATCH, DELETE)

/*

XHR request's were the old way to make HTTP requests (like GET, POST, etc.) in JavaScript.

The Fetch API is a modern way to make HTTP server requests (like GET, POST, etc.) in JavaScript. 
It replaces older ways like XMLHttpRequest and is promise-based, which makes it much cleaner and easier to read.

*/


// Fetch API

/*
fetch(url, options)
  .then(response => {
    // handle response
  })
  .catch(error => {
    // handle error
  });

*/

console.log("xhr START!");


// const URL = "https://jsonplaceholder.typicode.com/posts";

// // fetch(URL) - by default the GET method is called

// // const whatIsThis = fetch(URL);
// // console.log(whatIsThis); // Promise {<pending>}

// fetch(URL) 
//     .then((response) => {
//       console.log(response);
//       if(response.ok) {
//         return response.json();
//       }
//       else {
//         return new Error("Some error occured!");
//       }
//     })
//     .then((data) => {
//       console.log(data);
//     })
//     .catch((error) => {
//       console.log(new Error(error));
//     });






// const URL = "https://jsonplaceholder.typicode.com/postsss";

// fetch(URL) 
//     .then((response) => {
//       console.log(response);
//       if(response.ok) {
//         return response.json();
//       }
//       else {
//         // This throws the error and immediately rejects the promise, so it jumps to .catch() instead of .then()
//         throw new Error("Some error occured!"); // way to reject the promise in fetch() api
//       }
//     })
//     .then((data) => {
//       console.log(data);
//     })
//     .catch((error) => {
//       console.log(new Error(error));
//     });







// we need to put the data from api into our custom HTML and show on our page


const myJSONDiv = document.querySelector("#demo-JSON-data");
const URL = "https://jsonplaceholder.typicode.com/posts";
let my_HTML = "";

// using GET Method

fetch(URL) // by default GET method is called
  .then((response) => {
    console.log(response);
    if(response.ok) {
      const data = response.json(); // works as JSON.parse(), Converts JSON string to JS object
      return data;
    }
    else {
      throw new Error("Some Error Occured!");
    }
  })
  .then((data) => {
    // console.log(data);
    data.forEach((element) => {
      my_HTML += `<div class="main-box" data-userId="${element.userId}">
                    <p class="my-id"> ${element.id} </p>
                    <div class="inside-data">
                      <p class="title"> ${element.title} </p> 
                      <p class="body"> ${element.body} </p> 
                    </div>
                  </div>`;
    });
    myJSONDiv.innerHTML = my_HTML;
    console.log("Data Successfully Fetched!!!");
  })
  .catch((error) => {
    console.log(error);
  });



// using POST Method

// fetch("URL", {optional object})

fetch(URL, {
  method: 'POST',
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
  body: JSON.stringify({
    title: 'foo',
    body: 'bar',
    userId: 1,
  }),
})
.then((response) => {
  if(response.ok) {
    return response.json();
  }
  else {
    throw new Error("Some error has occured!");
  }
})
.then((data) => {
  console.log(data);
  console.log("POST run successful!!");
})
.catch((error) => {
  console.log(new Error(error));
});



// using PUT Method

fetch(URL+'/100', {
  method: 'PUT',
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
  body: JSON.stringify({
    title: 'foo',
    body: 'NEW bar',
    id: 100,
    userId: 1,
  }),
})
.then((response) =>{
  if(response.ok) {
    const data = response.json();
    return data;
  }
  else {
    throw new Error("Some error has occured!");
  }
})
.then((data) => {
  console.log(data);
  console.log("PUT run successful!!");
})
.catch((error) => {
  console.log(error);
})


// using PATCH Method

fetch(URL+'/99', {
  method: 'PATCH',
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
  body: JSON.stringify({
    title: 'NEW Foo',
  })
})
.then((response) => {
  if(!response.ok) {
    throw new Error("some error has occured!");
  }
  const data = response.json();
  return data;
})
.then((data) => {
  console.log(data);
  console.log("PATCH run successful!!");
}) 
.catch((error) => {
  console.log(error);
})


// using DELETE Method

fetch(URL+'/100', {
  method: 'DELETE'
})
.then((response) => {
  if(!response.ok) {
    throw new Error("some error has occured!");
  }
  console.log("Data Deleted!");
})
.catch((error) =>{
  console.log(error);
})



// Filtering resources

/*

What are Query Parameters?
Query parameters are key-value pairs added to the end of a URL after a ? symbol.

Format: ?key=value

You can chain multiple filters using &

  fetch('https://jsonplaceholder.typicode.com/posts?userId=1')
  .then((response) => response.json())
  .then((json) => console.log(json));

🧠 What this means:
You’re requesting: all posts

But only those where: userId === 1

The API internally filters the data and sends you back a filtered array of posts.


✅ Summary:

Concept	            Example	            Description
Single filter	      ?userId=1	          Filter by one field
Multiple filters	  ?userId=1&id=3	    Filter by multiple fields
Booleans	          ?completed=true	    Filter by boolean flags

Works in fetch()	Yes!	Just use it as part of the URL


jsonplaceholder API

https://jsonplaceholder.typicode.com/posts?userId=1&id=10

output:

[
  {
    "userId": 1,
    "id": 10,
    "title": "optio molestias id quia eum",
    "body": "quo et expedita modi cum officia vel magni\ndoloribus qui repudiandae\nvero nisi sit
    \nquos veniam quod sed accusamus veritatis error"
  }
]

*/


console.log("xhr END!");
