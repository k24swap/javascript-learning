// Explaining "this" context in different cases
// like
// const myFunc = user1.about; 
// myFunc();
// OR
// user1.about();
// OR
// const myBindFunc = user1.about.bind(user1);
// myBindFunc();



const user1 = {
  firstName: "harshit",
  age: 8,
  about: function () {
    console.log(this.firstName, this.age); 
  }
}

// don't do this mistake
// userl. about();

console.log(user1.about);
console.log("\n");
user1.about(); // here "this" context refers to the object itself.

console.log("\n");
console.log("\n");

const myFunc = user1.about; // myFunc contains full function but without any "this" context
myFunc(); // here "this" context refers to the global window object. ( undefined )

console.log("\n");
// here the full function is called and it does not know from where to
// get its vakue from but when its called  
// it runs without any value as a function() so "this" here means undefined.
// In this case this is empty so it is refering to the global object window
// that is why we are getting result as undefined 
console.log(myFunc);

// So to make this work we need to bind this function to something(object) to get the data

const myBindFunc = user1.about.bind(user1); // means bind this function to user1 object
console.log("\n");
myBindFunc(); // here "this" context refers to the object - user1.


const myBindFuncEmpty = user1.about.bind(); // means bind this function nothing
console.log("\n");
myBindFuncEmpty(); // here "this" context refers to the global window object. ( undefined )
