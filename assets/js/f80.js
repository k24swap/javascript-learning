// what is __proto__ or [[prototype]]     ( prototype chaining in objects )

const obj1 = {
  firstName: "Ankit",
  lastName: "kumar"
};

console.log(obj1);
console.log(obj1.firstName);
console.log(obj1.lastName);

// const obj2 = {};

// console.log(obj2);
// obj2.firstName = "Swap";
// console.log(obj2.firstName);
// console.log(obj2.lastName);

console.log("\n\n");

/* Now if I want to access the properties and methods of obj1 from obj2, 
how to do it */


// const obj2 = {};
// there is one more way to create an empty object.
const obj2 = Object.create(obj1);

console.log(obj2); // created a new empty object

obj2.firstName = "Swap";
console.log(obj2);

console.log(obj2.firstName); 

// this does not exist in obj2 so Js will now
// look inside obj1 for this property and find its value.
console.log(obj2.lastName);

// This value is stored 
// inside an extra space know as __proto__ or [[prototype]] in Objects
/*
[[Prototype]] : Object
firstName : "Ankit"
lastName : "kumar"
*/

// __proto__ or [[prototype]] both are same in objects
console.log(obj2.__proto__);

console.log("\n\n");
console.log("\n\n");







// Now using this concept we can enhace the efficiency of our code with this
// we can access the data inside another object directly with the help of
// Object.create() in Js
// Now there is no need to write a ref of methods inside my userMethods Object 
// again and again inside my userCreate()


const userMethods = {
  about: function() {
    return "The User: " + this.firstname + " age is " + this.age + "yrs";
  },
  isUser18: function () {
    return "Is user[" + this.firstname + "] above 18yrs: " + (this.age >= 18);
  },
  sing: function() {
    return "The User: " + this.firstname + " is singing.";
  }
}


function createUser(myFirstName, myLastname, myEmail, myAge, myAddress) {

  const user = Object.create(userMethods);

  user.firstname = myFirstName;
  user.lastName = myLastname;
  user.email = myEmail;
  user.age = myAge;
  user.address = myAddress;

  return user;

}

const user1 = createUser("Mona", "kumar", "mk@gmail.com", "3", "my address34621"); 
console.log(user1);
console.log(user1.about());
console.log(user1.isUser18());
console.log(user1.sing());
console.log("\n");
const user2 = createUser("harshit", "kumar", "hr@gmail.com", "29");
console.log(user2);
console.log(user2.about());
console.log(user2.isUser18());
console.log(user2.sing());
console.log("\n");