
// Working with Modules in Js

// const firstName = "Harshit";
// const age = 25;

// console.log(firstName, age);

// what we want is to break the code in modules and import the code so that
// we only work in 1 file but can easily import the code from multiple files

/*

Yup! You're working with **ES6 modules** (aka ECMAScript 2015 modules), 
which are the modern standard for JavaScript modularization. 
Let’s break down how you can work with them like a pro.

---

## ✅ ES6 Module Syntax: Quick Guide

### 📦 1. **Named Exports**

Export **multiple things** by name:

```js
// utils.js
export const name = "Swap";
export const age = 33;

export function greet() {
  console.log("Hello from ES6 modules!");
}
```

Then import them by name:

```js
// app.js
import { name, age, greet } from './utils.js';

console.log(name, age);  // Swap 33
greet();  // Hello from ES6 modules!
```

---

### 📦 2. **Default Export**

Export a **single value or object** as the default:

```js
// person.js
const person = {
  name: "John",
  age: 25
};

export default person;
```

Then import **without curly braces**:

```js
// app.js
import person from './person.js';

console.log(person.name);  // John
```

---

### 🤝 3. **Default + Named Exports Together**

```js
// data.js
export const city = "Bangalore";
export function sayHi() {
  console.log("Hi!");
}

const defaultThing = "I'm default";
export default defaultThing;
```

```js
// app.js
import defaultThing, { city, sayHi } from './data.js';

console.log(defaultThing); // I'm default
console.log(city);         // Bangalore
sayHi();                   // Hi!
```

---

### 🛠 4. Import All as an Object

```js
// math.js
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
```

```js
// app.js
import * as math from './math.js';

console.log(math.add(2, 3));       // 5
console.log(math.subtract(5, 2));  // 3
```

---

### ⚠️ Important Reminders

- Use `.js` extension in browser module imports (`./utils.js`, not just `./utils`)
- Must be served over HTTP(S) or a local server (not `file://`)
- Always use `type="module"` in HTML:

```html
<script type="module" src="app.js"></script>
```

---

*/



import { firstName as myFName } from "./utils/fname.js";
import { age } from "./utils/age.js";
import greet, { Person, Product } from "./utils/myPerson.js";

console.log(myFName, age);


const user = new Person("Harshit", "V", 25);
console.log(user);
console.log(user.fName);
console.log(user.lName);  
console.log(user.age);
console.log(`\n`);
user.info();


console.log(`\n`);

const myProd = new Product("Mobile", 15000);
console.log(myProd);
console.log(myProd.details());

console.log(`\n`);

greet();

