// file no - 11


// DOM Tutorial
// select element by getElementById

console.log(document.getElementById("main-heading"));
/* Output: <h2 id="main-heading">
            Manage your tasks <span style="display: none">Hello</span>
          </h2> 
*/

console.dir(document.getElementById("main-heading"));
/* Output: h2#main-heading ( an object is returned with various data )
*/

console.log(typeof document.getElementById("main-heading"));
/* Output: Object */