
const numbers = [1,2,3];

console.log(numbers);
console.log(Array.prototype);

// if I want to find the prototype of numbers array then I can do this.

console.log("\n");
// console.log(numbers.__proto__);
console.log(Object.getPrototypeOf(numbers));

function hello() {
  return `Hello my name is H`;
}

console.log(hello.prototype); // {}

// you can also add any thing in the prototype if you want

console.log("\n");
// let globalArr = [10];
let globalArr = [
  {key1: 10},
  {key2: 20}
];
hello.prototype = globalArr;
console.log(hello.prototype);
// hello.prototype.push(20);
hello.prototype.push({key3: 30});
console.log(hello.prototype);
