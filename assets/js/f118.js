// file no - 26


// DOM Tutorial
// Static List and Live list


// const my_ul = document.querySelector(".todo-list");
// const my_uls = document.querySelectorAll(".todo-list li"); // static NodeList

// const new_li = document.createElement("li");
// new_li.textContent = "TODO 6";

// my_ul.append(new_li);

// console.log(my_uls);

/*
Static NodeList

NodeList(5) [li, li, li, li, li]
0: li
1: li
2: li
3: li
4: li
length: 5
*/


const my_ul_live = document.querySelector(".todo-list");
// const my_uls = document.querySelectorAll(".todo-list li"); // static NodeList
const my_uls_live = my_ul_live.getElementsByTagName("li"); // Live NodeList

const new_li_live = document.createElement("li");
new_li_live.textContent = "TODO 6";

my_ul_live.append(new_li_live);

console.log(my_uls_live);
/*
Live NodeList

HTMLCollection(6) [li, li, li, li, li, li]
0: li
1: li
2: li
3: li
4: li
5: li
length: 6
*/


/*

A NodeList is a collection of nodes (which can be elements, text nodes, or comments). It is returned by methods like:

document.querySelectorAll()
childNodes
getElementsByTagNameNS()
Example:

const nodeList = document.querySelectorAll("p"); // Selects all <p> elements
console.log(nodeList); 

 Can contain all node types (elements, text, comments).
🔹 Can be static or live:

Static: Doesn’t change if the DOM updates (querySelectorAll()).
Live: Updates automatically (childNodes).


An HTMLCollection is a collection of only HTML elements. It is returned by:

document.getElementsByTagName()
document.getElementsByClassName()
document.forms (returns a collection of <form> elements)
Example:

const htmlCollection = document.getElementsByTagName("p"); // Selects all <p> elements
console.log(htmlCollection);


🔹 Only contains HTML elements (no text nodes or comments).
🔹 Always live: Updates automatically if the DOM changes.

Differences between NodeList and HTMLCollection
Feature	NodeList	HTMLCollection
Contains	Nodes (elements, text, comments)	Only HTML elements
Live or Static?	Both (depends on how you get it)	Always live
Can use forEach()?	✅ Yes (if from querySelectorAll())	❌ No (must convert to array first)
Access elements by index?	✅ Yes (nodeList[0])	✅ Yes (htmlCollection[0])



How Does Converting an HTMLCollection to an Array Work?
An HTMLCollection is not a real array, so it doesn’t support array methods like forEach(), map(), etc. However, we can convert it into an array using:

Array.from()
Spread operator [...collection]





Using Array.from() - slow
Array.from() creates a new array from an array-like object.

const elements = document.getElementsByTagName("p"); // HTMLCollection

const arrayElements = Array.from(elements); // ✅ Converts to an array

arrayElements.forEach(el => console.log(el.textContent)); // ✅ Works!


How it works:

Array.from(elements) takes each element from the HTMLCollection and creates a new array.
Now we can use forEach() on it.





Using Spread Operator [...collection] - fast
Another way to convert HTMLCollection to an array is by using the spread operator (...):

const elements = document.getElementsByTagName("p"); // HTMLCollection

const arrayElements = [...elements]; // ✅ Converts to an array

arrayElements.forEach(el => console.log(el.textContent)); // ✅ Works!


How it works:

[...elements] spreads each item inside the HTMLCollection into a new array.
Now it behaves like a normal array.









## **❌ 2️⃣ Cannot Convert Plain Objects Directly**
```js
const obj = { a: 1, b: 2, c: 3 };
const arr = Array.from(obj); // ❌ ERROR: obj is not iterable
```
🚫 **Does not work** because `obj` is not iterable.

---

## **✅ 3️⃣ Converting Plain Objects to Arrays (Using `Object` Methods)**  
If you want to convert an object into an array, use:  

### **Convert Object Values to Array**
```js
const obj = { a: 1, b: 2, c: 3 };
const valuesArray = Object.values(obj);
console.log(valuesArray); // [1, 2, 3]
```

### **Convert Object Keys to Array**
```js
const keysArray = Object.keys(obj);
console.log(keysArray); // ["a", "b", "c"]
```

### **Convert Object Entries to Array of Key-Value Pairs**
```js
const entriesArray = Object.entries(obj);
console.log(entriesArray); // [["a", 1], ["b", 2], ["c", 3]]
```
✔ **Use `Object.entries(obj)` if you want both keys and values.**  

---

### **Final Thoughts**
| Object Type | Works with `Array.from()`? | Alternative |
|------------|-----------------|------------|
| String | ✅ Yes | `Array.from(str)` |
| NodeList | ✅ Yes | `Array.from(nodeList)` |
| Arguments Object | ✅ Yes | `Array.from(arguments)` |
| Plain Object | ❌ No | Use `Object.values()`, `Object.keys()`, or `Object.entries()` |




*/