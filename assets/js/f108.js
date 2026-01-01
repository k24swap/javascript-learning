// file no - 16


// DOM Tutorial
// Select multiple elements and loop through them
// get multiple elements using getElements by class name
// get multiple elements items using querySelectorAll


const navMenu = document.getElementsByClassName("nav-item");

console.log(navMenu); // gives us an array like object

/*
A live collection of elements (updates automatically when the DOM changes).
HTMLCollection(3) [li.nav-item, li.nav-item, li.nav-item]
0: li.nav-item
1: li.nav-item
2: li.nav-item
length: 3
[[Prototype]]: HTMLCollection 
*/

console.log(navMenu[0]);
console.log(navMenu[1]);
console.log(navMenu[2]);






const navMenuNew = document.querySelectorAll(".nav-item");

console.log(navMenuNew); // gives us an array like object

/*
(static NodeList)
NodeList(3) [li.nav-item, li.nav-item, li.nav-item]
0: li.nav-item
1: li.nav-item
2: li.nav-item
length: 3
[[Prototype]]: NodeList
*/

console.log(navMenuNew[0]);
console.log(navMenuNew[1]);
console.log(navMenuNew[2]);


/*

what is the difference between an HTMLCollection & NodeList?

Both `HTMLCollection` and `NodeList` are collections of DOM elements, 
but they have key differences in how they work and are used. Let's break it down.

---

### 🔹 **1. HTMLCollection**
✅ A live collection of elements (updates automatically when the DOM changes).  
✅ Contains **only element nodes** (no text or comment nodes).  
✅ Returned by methods like:
   - `document.getElementsByTagName()`
   - `document.getElementsByClassName()`
   - `document.forms`, `document.images`, etc.  

### **Example: HTMLCollection (Live)**
```html
<ul>
  <li>Item 1</li>
  <li>Item 2</li>
</ul>

<script>
  let items = document.getElementsByTagName("li"); // Returns an HTMLCollection

  console.log(items.length); // Output: 2

  // Add a new <li> dynamically
  let newItem = document.createElement("li");
  newItem.textContent = "Item 3";
  document.querySelector("ul").appendChild(newItem);

  console.log(items.length); // Output: 3 (HTMLCollection updates automatically)
</script>
```
📌 **HTMLCollection updates dynamically** when elements are added or removed.

---

### 🔹 **2. NodeList**
✅ Can be **static or live** (depends on how it's obtained).  
✅ Can contain **element nodes, text nodes, and comment nodes**.  
✅ Returned by methods like:
   - `document.querySelectorAll()` (**static** NodeList)
   - `childNodes` (**live** NodeList)

### **Example: Static NodeList (Does NOT update)**
```html
<ul>
  <li>Item A</li>
  <li>Item B</li>
</ul>

<script>
  let items = document.querySelectorAll("li"); // Returns a NodeList (STATIC)

  console.log(items.length); // Output: 2

  // Add a new <li>
  let newItem = document.createElement("li");
  newItem.textContent = "Item C";
  document.querySelector("ul").appendChild(newItem);

  console.log(items.length); // Output: 2 (NodeList does NOT update)
</script>
```
📌 **`querySelectorAll()` returns a static NodeList**, meaning it does NOT update when new elements are added.

---

### **🔑 Key Differences:**
| Feature          | HTMLCollection  | NodeList  |
|-----------------|----------------|-----------|
| **Live or Static** | Always live | Can be live (`childNodes`) or static (`querySelectorAll()`) |
| **Contains** | Only elements | Can contain elements, text, and comment nodes |
| **Access Methods** | `getElementsByTagName()`, `getElementsByClassName()` | `querySelectorAll()`, `childNodes` |
| **Can use forEach()?** | ❌ No (Convert to array first) | ✅ Yes (if `querySelectorAll()`) |

---

### **💡 Converting to an Array**
Both `HTMLCollection` and `NodeList` (older versions) do not have array methods like `map()`, `filter()`, etc.  
You can convert them to arrays like this:

```javascript
let itemsArray = Array.from(document.getElementsByTagName("li"));
itemsArray.forEach(item => console.log(item.textContent));
```

*/