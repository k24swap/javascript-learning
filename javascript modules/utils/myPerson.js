
class Person {
  constructor(fName, lName, age) {
    this.fName = fName;
    this.lName = lName;
    this.age = age;
  }

  info() {
    console.log(`Hi my name is ${this.fName} ${this.lName} and my age is ${this.age}`);
  }

}

class Product {
  constructor(name, price) {
    let myName = name;
    let myPrice = price;
    this.name = myName;
    this.price = myPrice;
  }

  details() {
    return `Product Name: ${this.name}, Price: ${this.price}`;
  }
}

const greet = () => {
  console.log("Hello!");
};

export {Person, Product};
export default greet;
