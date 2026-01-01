// call back functions - higher order function

//In JavaScript, a callback function is a function 
//that is passed as an argument to another function 
//and is intended to be executed after some specific task is completed 
//or when a particular event occurs. Callbacks are commonly used in 
//asynchronous operations, such as handling responses from server requests,
//reading files, or executing animations.

// function printHello(val_1) {
//   console.log(val_1);
// }

// function printABC(val_2) {
//   console.log(val_2);
// }

// printHello(); // Result - undefined ( bcz no argument is passed in the func )
// printABC(); // Result - undefined ( bcz no argument is passed in the func )

// printHello("HELLO ALL!!!"); // string value as an argument
// printHello(69); // number value as an argument
// printHello(["AA",28,"BB",71,24]); // array as an argument
// printHello({name: "harshit", age: 30}); // object as an argument

// printABC("ABC ALL!!!"); // string value as an argument
// printABC(99); // number value as an argument
// printABC(["sal",31,"joe",83,19]); // array as an argument
// printABC({name: "harshit", age: 30}); // object as an argument

// so by now we know that we can pass string"",number,array[],object{} as 
// an argument to a function() call but we can also pass
// a function as an arugument to another function ( callback function )

// Now we want to call printABC() after everthing is executed in printHello()
// For doing this we can use callback function

// In JavaScript, a callback function is a function 
// that is passed as an argument to another function 
// and is intended to be executed after some specific task is completed 
// or when a particular event occurs.


// // main function that needs to be executed first before printABC()
// function printHello(val_1) {  // now val_1 variable is a val_1() function
//   console.log("HELLO ALL 1st this has to be executed!!!");
//   // all this are executed for printHello() now we can execute printABC()

//   console.log(val_1); // ƒ printABC(val_2) { console.log(val_2); }
//   val_1("ABC ALL from callback function!");
// }

// // function that needs to be executed after this printHello()
// function printABC(val_2) {
//   console.log(val_2);
// }

// // Now here a new thing has been discovered 
// // that we can pass a function as an arugument in another function call()
// printHello(printABC);




// main function that needs to be executed first before printABC()
// now there is a convention that the name of the paramter has to be 
// callback so from val_1 we will change it to callback
// function printHello(callback) {  // now callback variable is a callback() function
//   console.log("HELLO ALL 1st this has to be executed!!!");
//   // all this are executed for printHello() now we can execute printABC()
  
//   console.log(callback); // ƒ printABC(callback) { console.log(callback); }
//   // Now we can call the printABC() here inside printHello() directly
//   callback(); 
//   callback("ABC function!");
// }

// // function that needs to be executed after this printHello()
// function printABC(val_2) {
//   console.log(val_2);
// }

// // Now here a new thing has been discovered 
// // that we can pass a function as an arugument in another function call()
// printHello(printABC);


// now create a function fetchData() to get data from server and 
// create another function processUserData() to print the data from server

function fetchData(processUserData_callback) {
  // const data = {"name": "harshit", "age": 30};
  // console.log(data); 
  // I want to print this above data with the help of another function
  
  // now we want to directly print the server data here inside this function()
  // processUserData(data);
  
  // now doing the same with setTimeout() method
  const data = {"name": "harshit", "age": 30};
  setTimeout( function() {
    processUserData_callback(data);
  },1000 );

}

// setTimeout(function () {}, 1000);

function processUserData(userData) {
  console.log("Name: " + userData["name"] + " & " + "age: " + userData["age"]);
  console.log("Name: " + userData["name"] + " & " + "age: " + userData["age"]);
  console.log("Name: " + userData["name"] + " & " + "age: " + userData["age"]);
  console.log("Name: " + userData["name"] + " & " + "age: " + userData["age"]);
}

fetchData(processUserData);
// now the argument to this function call is a function so the parameter 
// naming convention for it is callback by default.



// clean code for better understanding

function fetchServerData(processServerData_callback) {
  const serverData = {"name new": "harshitAA", "age new": 31}; // server data

  setTimeout( function() {
    processServerData_callback(serverData);
  },1000 );
}

function processServerData(serverUserData) {
  console.log("\n\n");
  console.log("Name: " + serverUserData["name new"] + " & " + "age: " + serverUserData["age new"]);
  console.log("Name: " + serverUserData["name new"] + " & " + "age: " + serverUserData["age new"]);
}

fetchServerData(processServerData);
