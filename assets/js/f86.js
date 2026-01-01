// use of classes in Js
// Its the same as constructor function just the synatx is a bit different

class CreateUser {
  constructor(firstName, lastName, Email, Age, Address) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.Email = Email;
    this.Age = Age;
    this.Address = Address;
  }

  about() {
    return `The user: ${this.firstName}-${this.lastName} age is: ${this.Age}`;
  }
  isUser18() {
    return (this.Age >= 18);
  }
  sing() {
    return `LA LA LA !`;
  }
}

// Creating an instance of CreateUser (constructor function)
const user1 = new CreateUser("swap","kumar","swap@gmail.com",29,"Address101");

console.log(user1);
console.log(Object.getPrototypeOf(user1));
// console.log(user1.__proto__);

console.log(user1.about());
console.log(user1.isUser18());
console.log(user1.Address);





// function CreateUser(firstName, lastName, Email, Age, Address) {

//   this.firstName = firstName;
//   this.lastName = lastName;
//   this.Email = Email;
//   this.Age = Age;
//   this.Address = Address;

// }

// CreateUser.prototype.about = function () {
//   return `The user: ${this.firstName}-${this.lastName} age is: ${this.Age}`;
// }
// CreateUser.prototype.isUser18 = function () {
//   return (this.Age >= 18);
// }
// CreateUser.prototype.sing = function () {
//   return `LA LA LA !`;
// }

// const user1 = new CreateUser("swap","kumar","swap@gmail.com",29,"Address101");

// console.log(user1);
// console.log(user1.about());
// console.log(user1.isUser18());
// console.log(user1.sing());
