// file no - 07 - promise.html


// promises and setTimeout()

// I want to resolve / reject promise after 2 seconds

console.log("promises and setTimeout() START!");

function myPromise() {
  return new Promise((resolve, reject) => {
    let myStatus = 1;
    setTimeout(() => {
      if (myStatus === 1) {
        resolve("Promise Fullfilled!");
      }
      else {
        reject(new Error("Promise Rejected!!!"));
      }
    }, 2000);
  });
}

setTimeout(() => {
  console.log("Hello I am a new seperate timeout!!!");
}, 2000); 

myPromise()
    .then((result) => { console.log(result); })
    .catch((error) => { console.log(error);  });

console.log("promises and setTimeout() END!");

setTimeout(() => {
  console.log("Hello I am a new seperate timeout 22222!!!");
}, 2000); 

/*

Output:

promises and setTimeout() START!
promises and setTimeout() END!
Hello I am a new seperate timeout!!!
Promise Fullfilled!
Hello I am a new seperate timeout 22222!!!



if last setTimeout() delay is 1000s then the output will changes

promises and setTimeout() START!
promises and setTimeout() END!
Hello I am a new seperate timeout 22222!!!
Hello I am a new seperate timeout!!!
Promise Fullfilled!

*/





/* 

The thing to remember is that javaScript is a single threaded language, it means 
that code gets executed line by line.

microtask queue has higher pripority then callback queue.

what this means is that for example when we have 2 tasks in
callabck queue and we have 3 tasks in micro task queue and we are currently in
microtask queue then at this point, first all the tasks in the micro task queue will get
executed 1 by 1 and then we will move to callback queue to exexute the remaining 2 tasks.

If all the tasks in the callback queue are executed before we enter the micro task queue then
we have no problem now we are only left with 3 tasks in micro task queue.

*/ 
