
const userMethods = {
  about: function() {
    return "The User: " + this.firstname + " age is " + this.age + "yrs";
  },
  isUser18: function () {
    return "Is user[" + this.firstname + "] above 18yrs: " + (this.age >= 18);
  },
  // now If I want to create a new method then I have to write 
  // it again in createUser() like
  sing: function() {
    return "The User: " + this.firstname + " is singing.";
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
  // now If I want to create a new method then I have to write 
  // it again in createUser() like to use it
  user.mySing = userMethods.sing;

  return user;

}

const user1 = createUser("harshit", "kumar", "hr@gmail.com", "29");
console.log(user1);
console.log(user1.about());
console.log(user1.isUser18());
console.log(user1.mySing());
console.log("\n");
const user2 = createUser("Mona", "kumar", "mk@gmail.com", "3", "my address2");
console.log(user2);
console.log(user2.about());
console.log(user2.isUser18());
console.log(user2.mySing());
console.log("\n");
