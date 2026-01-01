// "this" context as per the arrow function

const user1 = {
  firstName: "harshit",
  age: 30,
  about: function() {
    console.log(this);
    console.log(this.firstName, this.age);
  },
  aboutArrow: () => {
    console.log(this);
    console.log(this.firstName, this.age);
  }
}

user1.about(); // here "this" context refers to the user1 object

console.log("\n");

user1.aboutArrow(); // But in arrow function here 
// "this" context refers to one level above, in this case it is global window object
