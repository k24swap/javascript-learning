// function createUser(myFirstName, myLastname, myEmail, myAge, myAddress) {

//   const user = {};

//   user.firstname = myFirstName;
//   user.lastName = myLastname;
//   user.email = myEmail;
//   user.age = myAge;
//   user.address = myAddress;
//   user.about = function() {
//     return "The User: " + this.firstname + " age is " + this.age + "yrs";
//   };
//   user.isUser18 = function () {
//     return "Is user[" + this.firstname + "] above 18yrs: " + (this.age >= 18);
//   };

//   return user;

// }

// const user1 = createUser("harshit", "kumar", "hr@gmail.com", "29");
// console.log(user1);
// console.log(user1.about());
// console.log(user1.isUser18());
// console.log("\n");
// const user2 = createUser("Mona", "kumar", "mk@gmail.com", "3", "my address2");
// console.log(user2);
// console.log(user2.about());
// console.log(user2.isUser18());
// console.log("\n");

console.log(`Now there is a problem in this code whenever I create a new user 
  like user1 it create's a new object along with new about() and isUser18() methods, 
  the same happens when I create user2 a new object is created along with the new methods
  in the storage memory, similarly if I create 1000 user's then 1000 new methods will be
  created in my storage memory and this will slow down my performance and speed.`);
  
console.log("\n");

console.log(`To solve this problem we will put our methods( aboout & isUser18 ) 
inside a new object and then use its reference in out createUser() function `);




const userMethods = {
  about: function() {
    return "The User: " + this.firstname + " age is " + this.age + "yrs";
  },
  isUser18: function () {
    return "Is user[" + this.firstname + "] above 18yrs: " + (this.age >= 18);
  }
}


function createUser(myFirstName, myLastname, myEmail, myAge, myAddress) {

  const user = {};

  user.firstname = myFirstName;
  user.lastName = myLastname;
  user.email = myEmail;
  user.age = myAge;
  user.address = myAddress;
  // user.about = function() {
  //   return "The User: " + this.firstname + " age is " + this.age + "yrs";
  // };
  // user.isUser18 = function () {
  //   return "Is user[" + this.firstname + "] above 18yrs: " + (this.age >= 18);
  // };
  user.about = userMethods.about; // methods reference is used here instead of the full method
  user.isUser18 = userMethods.isUser18; // methods reference is used here instead of the full method

  return user;

}

const user1 = createUser("harshit", "kumar", "hr@gmail.com", "29");
console.log(user1);
console.log(user1.about());
console.log(user1.isUser18());
console.log("\n");
const user2 = createUser("Mona", "kumar", "mk@gmail.com", "3", "my address2");
console.log(user2);
console.log(user2.about());
console.log(user2.isUser18());
console.log("\n");
