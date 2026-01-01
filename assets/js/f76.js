// Short syntax for methods inside objects
// how to define a method directly inside an object

const user1 = {
  firstName: "harshit",
  age: 30,
  about: function() {
    console.log(this.firstName, this["age"]);
  }
}

user1.about();

// OR both are the same

const user2 = {
  firstName: "harshit",
  age: 30,
  about () { // we have created a method inside an object
    console.log(this.firstName, this.age);
  }
}

user2.about();
