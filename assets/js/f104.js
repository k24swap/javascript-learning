// file no - 12


// DOM Tutorial
// select element using query selector

const my_mainheading = document.querySelector("#main-heading");
console.log(my_mainheading);
console.dir(my_mainheading); 

const my_header = document.querySelector(".header");
console.log(my_header);

/*
The `querySelector()` method in JavaScript is used to select the **first element** in 
the DOM that matches a specified CSS selector.

### **Syntax:**
document.querySelector(selector);

### **Parameters:**
- `selector`: A CSS selector string (e.g., `.class`, `#id`, `tagname`) used to match an element.

### **Returns:**
- The first matching element if found.  
- `null` if no matching element is found.

### **Examples:**

1. **Select by ID:**
   ```javascript
   const header = document.querySelector('#main-header');
   ```
   *Selects the element with `id="main-header"`.*

2. **Select by Class:**
   ```javascript
   const button = document.querySelector('.submit-btn');
   ```
   *Selects the first element with the class `submit-btn`.*

3. **Select by Tag:**
   ```javascript
   const paragraph = document.querySelector('p');
   ```
   *Selects the first `<p>` element.*

4. **Select Nested Elements:**
   ```javascript
   const navLink = document.querySelector('nav ul li a');
   ```
   *Selects the first `<a>` inside a `<li>` inside a `<ul>` inside a `<nav>`.*

### **Comparison with `querySelectorAll()`**
- `querySelector()` → Returns the **first** matching element.  
- `querySelectorAll()` → Returns **all** matching elements as a NodeList.

Example:
```javascript
const allButtons = document.querySelectorAll('.submit-btn');
```
 
*/

const my_list = document.querySelector(".nav-item");
console.log(my_list);
// querySelector()` → Returns the **first** matching element.  

const my_all_list = document.querySelectorAll(".nav-item");
console.log(my_all_list);

// querySelectorAll()` → Returns **all** matching elements as a NodeList.
// NodeList(3) [li.nav-item, li.nav-item, li.nav-item]

// now if I want to access NodeList 3rd item then I can do this
console.log(my_all_list[2]);
