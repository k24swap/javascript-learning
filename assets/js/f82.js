/* const userMethods = {
  about: function() {
    return "The User: " + this.firstname + " age is " + this.age + "yrs";
  },
  isUser18: function () {
    return "Is user[" + this.firstname + "] above 18yrs: " + (this.age >= 18);
  },
  sing: function() {
    return "The User: " + this.firstname + " is singing.";
  }
} */

/* Instead of using a seperate new object to store methods we are now using
the function's prototype to store our data - methods in it. */

function createUser(myFirstName, myLastname, myEmail, myAge, myAddress) {

  const user = Object.create(createUser.prototype);

  user.firstname = myFirstName;
  user.lastName = myLastname;
  user.email = myEmail;
  user.age = myAge;
  user.address = myAddress;

  return user;

}

createUser.prototype.about = function() {
  return "The User: " + this.firstname + " age is " + this.age + "yrs";
}
createUser.prototype.isUser18 = function () {
  return "Is user[" + this.firstname + "] above 18yrs: " + (this.age >= 18);
}
createUser.prototype.sing = function() {
  return "The User: " + this.firstname + " is singing.";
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