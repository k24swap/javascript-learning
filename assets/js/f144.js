// file no - 15 - xhr.html

// Consume Promises with async and Await


/*

✅ What is async/await?
async and await are syntax sugar over Promises to make asynchronous code look and behave more like synchronous code.

async makes a function return a Promise.

await pauses the function execution until the Promise is resolved or rejected.


🧠 Why use async/await?
Makes code more readable and easier to debug.

Avoids callback hell or too many nested .then() calls.

*/

console.log("xhr START!");

// const URL = "https://jsonplaceholder.typicode.com/posts";

// fetch(URL) 
// .then((response) => {
//     if(!response.ok) {
//         throw new Error("some erroe has occured!");
//       }
//   return response.json();
// })
// .then((data) => {
//   console.log(data);
//   console.log(data[0]);
// })
// .catch((error) => {
//     console.log(error);
//   })
  
  
  



const myJSONDiv = document.querySelector("#demo-JSON-data");
const URL = "https://jsonplaceholder.typicode.com/posts";
let my_HTML = "";

// using async and await

async function getPosts() {

  const response = await fetch(URL);

  if(!response.ok) {
    throw new Error("some error occured!");
  }

  const data = await response.json();
  return data;

}

getPosts()
.then((data) => {
  console.log(data);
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
})






// now using try catch block in async function

// const URL = "https://jsonplaceholder.typicode.com/posts/10ss";

// async function getPost() {

//   try {
//     const response = await fetch(URL);
//     if(!response.ok) {
//       throw new Error("some error has occured!");
//     }
//     const data = await response.json();
//     console.log(data);
//   }
//   catch(error) {
//     console.log(error);
//   }

// }

// getPost();





// now using try catch block in async function ( Fallback Value on Error )

const URLN = "https://jsonplaceholder.typicode.com/posts/10s";
// const URLN = "https://jsonplaceholder.typicode.com/posts/10";

async function newGetPost() {
  try {
    const response = await fetch(URLN);
    if(!response.ok) {
      throw new Error("Some Error Has Occured!");
    }
    return await response.json();
  }
  catch(error) {
    console.log(error);
    return { title: 'HELLO', body: 'foo bar' };
  }
}

newGetPost()
.then((data) => {
  const myJSONData = JSON.stringify(data);
  console.log(`data is: ${myJSONData}`);
})

console.log("xhr END!");
