// Factory functions & discuss some memory related problems

const user = {
  firstName: "harshit",
  lastName: "Kumar",
  email: "harshit@gmail.com",
  age: 29,
  // age: 9,
  address: "21/3 Founder's Colony",
  about: function () { // method define
    return "The User: " + this.firstName + " age is " + this.age + "yrs";
  },
  isUser18: function () { // method define
    return "Is User["+ this.firstName + "] above 18yrs old: " + (this.age >= 18);
  }
}

console.log(user);
console.log("\n");
console.log(user.about);
console.log("\n");
console.log(user.about());
console.log("\n");
console.log(user.isUser18);
console.log("\n");
console.log(user.isUser18());
console.log("\n");
console.log("\n");

// Now I want to make a new user object

const userNew = {
  firstname: "swap",
  lastName: "k",
  email: "swap@gmail.com",
  age: 16,
  address: "swappy hills 29/7, hill road",
  about: function() {
    return "The User: " + this.firstname + "age is " + this.age + "yrs";
  },
  isUser18: function () {
    return "Is user[" + this.firstname + "] above 18yrs: " + (this.age >= 18);
  }
}

/* Now I want to create multiple users like this so for that 
I can't make every user individualy as above for this we need to 
make a function that will do this */ 

function createUser(myFirstName, myLastname, myEmail, myAge, myAddress) {

  const user = {};

  user.firstname = myFirstName;
  user.lastName = myLastname;
  user.email = myEmail;
  user.age = myAge;
  user.address = myAddress;
  user.about = function() {
    return "The User: " + this.firstname + " age is " + this.age + "yrs";
  };
  user.isUser18 = function () {
    return "Is user[" + this.firstname + "] above 18yrs: " + (this.age >= 18);
  };

  return user;

}

const user1 = createUser("harshit", "kumar", "hr@gmail.com", "29", "my address1");
console.log(user1);
console.log(user1.about());
console.log(user1.isUser18());
console.log("\n");
const user2 = createUser("Mona", "kumar", "mk@gmail.com", "3", "my address2");
console.log(user2);
console.log(user2.about());
console.log(user2.isUser18());
