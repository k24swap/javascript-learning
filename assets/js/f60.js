// sorting in arrays


// primitive way using loop - bubble sort

// const array = [1, 20, 6, 49, 8, 3, 69, 2];
// // debugger;
// for (let i = 0; i < array.length-1; i++) {
//   for (let j = 0; j < array.length-1-i; j++) {
//     if (array[j] > array[j + 1]) {
//       // Swap elements if they are in the wrong order
//       const temp = array[j];
//       array[j] = array[j + 1];
//       array[j + 1] = temp;
//     }
//   }
// }

// console.log(array);
// // Output: [1, 2, 3, 6, 8, 20, 49, 69]



// ASCII Table
// Dec  = Decimal Value
// Char = Character

// '5' has the int value 53
// if we write '5'-'0' it evaluates to 53-48, or the int 5
// if we write char c = 'B'+32; then c stores 'b'


// Dec  Char                           Dec  Char     Dec  Char     Dec  Char
// ---------                           ---------     ---------     ----------
//   0  NUL (null)                      32  SPACE     64  @         96  `
//   1  SOH (start of heading)          33  !         65  A         97  a
//   2  STX (start of text)             34  "         66  B         98  b
//   3  ETX (end of text)               35  #         67  C         99  c
//   4  EOT (end of transmission)       36  $         68  D        100  d
//   5  ENQ (enquiry)                   37  %         69  E        101  e
//   6  ACK (acknowledge)               38  &         70  F        102  f
//   7  BEL (bell)                      39  '         71  G        103  g
//   8  BS  (backspace)                 40  (         72  H        104  h
//   9  TAB (horizontal tab)            41  )         73  I        105  i
//  10  LF  (NL line feed, new line)    42  *         74  J        106  j
//  11  VT  (vertical tab)              43  +         75  K        107  k
//  12  FF  (NP form feed, new page)    44  ,         76  L        108  l
//  13  CR  (carriage return)           45  -         77  M        109  m
//  14  SO  (shift out)                 46  .         78  N        110  n
//  15  SI  (shift in)                  47  /         79  O        111  o
//  16  DLE (data link escape)          48  0         80  P        112  p
//  17  DC1 (device control 1)          49  1         81  Q        113  q
//  18  DC2 (device control 2)          50  2         82  R        114  r
//  19  DC3 (device control 3)          51  3         83  S        115  s
//  20  DC4 (device control 4)          52  4         84  T        116  t
//  21  NAK (negative acknowledge)      53  5         85  U        117  u
//  22  SYN (synchronous idle)          54  6         86  V        118  v
//  23  ETB (end of trans. block)       55  7         87  W        119  w
//  24  CAN (cancel)                    56  8         88  X        120  x
//  25  EM  (end of medium)             57  9         89  Y        121  y
//  26  SUB (substitute)                58  :         90  Z        122  z
//  27  ESC (escape)                    59  ;         91  [        123  {
//  28  FS  (file separator)            60  <         92  \        124  |
//  29  GS  (group separator)           61  =         93  ]        125  }
//  30  RS  (record separator)          62  >         94  ^        126  ~
//  31  US  (unit separator)            63  ?         95  _        127  DEL


const numbers = [5,9,1200,400,3000];

numbers.sort();
// this sort() method will mutate or change the original array

// expected result - [5,9,400,1200,3000]

// js is converting each number to string and then sorting it
// ["5", "9", "1210", "410", "3000"]
// [ 53,  57,     49,    52,    51] in ASCII Code Value

// js takes ASCII value of only 1st digit only and determines its position
// after sorting based on ASCII value

console.log(numbers); // [1200, 3000, 400, 5, 9]



// now in case of text values it works fine

const userName = ["abc", "abcd", "ABC", "harshit", "swapnil", "mona"];

userName.sort();
console.log(userName);



// Numeric Sort

// By default, the sort() function sorts values as strings.
// This works well for strings ("Apple" comes before "Banana").
// If numbers are sorted as strings, "25" is bigger than "100", 
// because "2" is bigger than "1".
// Because of this, the sort() method will produce incorrect result 
// when sorting numbers.
// You can fix this by providing a compare function:

const array = [40, 1, 5, 200, 10];
console.log(array);
// array.sort();
// console.log(array); // Output: [1, 10, 200, 40, 5] (properly sorted)
// array.sort(function(a,b) {
// return a-b;
// });

// // using arrow function

// array.sort((a,b)=> { 
//   return a-b; 
// });
// // printing in asc order
// console.log(array); // Output: [1, 5, 10, 40, 200] (properly sorted)

// now in desc order
array.sort( (a,b) => { return b-a; });
console.log(array); // Output: [200, 40, 10, 5, 1] (properly sorted desc order)


// now real world example for sorting 

// const product = [
//   {productId: 1, productName: "Mobile", productPrice: 10000},
//   {productId: 2, productName: "Laptop", productPrice: 30000},
//   {productId: 3, productName: "TV", productPrice: 20000}
// ];

// const myPriceArray = [];

// console.log("The product original price");
// for ( let i in product ) {
//   myPriceArray[i] = product[i]["productPrice"];
//   console.log(product[i]["productPrice"]);
// }

// console.log(myPriceArray);

// // now I want to print the prices in asc order from [ low to high filter ]

// console.log("The product price after filter sorting [ low to high ]");

// myPriceArray.sort(function(a,b) {
//   return a-b;
// });

// for ( let i in myPriceArray ) {
//   console.log(myPriceArray[i]);
// }

// // now I want to print the prices in desc order from [ high to low filter ]

// console.log("The product price after filter sorting [ high to low ]");

// myPriceArray.sort((a,b) => {
//   return b-a;
// });

// for( let j in myPriceArray ) {
//   console.log(myPriceArray[j]);
// }








// const products = [
//   {productId: 1, productName: "Mobile", productPrice: 300}, // a
//   {productId: 2, productName: "Laptop", productPrice: 3000}, // b
//   {productId: 3, productName: "EarPods", productPrice: 200},
//   {productId: 4, productName: "TV", productPrice: 8000},
//   {productId: 5, productName: "watch", productPrice: 500}
// ];

// console.log(products);
// // original array of objects
// // 0 : {productId: 1, productName: 'Mobile', productPrice: 300}
// // 1 : {productId: 2, productName: 'Laptop', productPrice: 3000}
// // 2 : {productId: 3, productName: 'EarPods', productPrice: 200}
// // 3 : {productId: 4, productName: 'TV', productPrice: 8000}
// // 4 : {productId: 5, productName: 'watch', productPrice: 500}


// console.log("Sorting in a real world like example in an array of objects");        
     
// products.sort((a,b) => {
//   return a.productPrice-b.productPrice;
// });

// console.log(products);  
// // original array of objects
// // 0 : {productId: 3, productName: 'EarPods', productPrice: 200}
// // 1 : {productId: 1, productName: 'Mobile', productPrice: 300}
// // 2 : {productId: 5, productName: 'watch', productPrice: 500}
// // 3 : {productId: 2, productName: 'Laptop', productPrice: 3000}
// // 4 : {productId: 4, productName: 'TV', productPrice: 8000}     

// // by doing this we are able to sort but the original array itself  
// // is getting changed so we don't want to change the original array itself.
// // we want to make a clone and then do the required changes in it









const products = [
  {productId: 1, productName: "Mobile", productPrice: 300}, // a
  {productId: 2, productName: "Laptop", productPrice: 3000}, // b
  {productId: 3, productName: "EarPods", productPrice: 200},
  {productId: 4, productName: "TV", productPrice: 8000},
  {productId: 5, productName: "watch", productPrice: 500}
];

console.log(products);

// whatever you want to do with an array,
// first make a clone, do that thing to a clone or copy of that array
// since arrays are mutable in javascript

console.log("Sorting in a real world like example in an array of objects [low to high]");       

// const cloneProduct = [...product];
// const cloneProduct = product.slice(0);
     
// const cloneProduct = [...products];
// console.log(cloneProduct);

// cloneProduct.sort(function(a,b) {
//   return a.productPrice-b.productPrice;
// });
// console.log(cloneProduct);        

// sorting low to high
const cloneL2HProduct = products.slice(0).sort(function(a,b){
  return a.productPrice-b.productPrice;
});

// const cloneL2HProduct = products.map(function(currentValue){
//   return currentValue;
// });
// OR
// const cloneL2HProduct = products.slice(0); // easiest way to clone array
// cloneL2HProduct.pop();
// console.log(cloneL2HProduct);

// cloneL2HProduct.sort(function(a,b){
//   return a.productPrice-b.productPrice;
// });

console.log(cloneL2HProduct);        

console.log("Sorting in a real world like example in an array of objects [high to low]");       

// sorting high to low
const cloneH2LProduct = products.slice(0).sort(function(a,b){
  return b.productPrice-a.productPrice;
});

console.log(cloneH2LProduct);













// In JavaScript, the slice() method is used to extract a section of an 
// array and returns a new array containing the extracted elements. 
// It takes two parameters: the starting index and the ending index(optional). 
// The slice() method does not modify the original array; 
// it only returns a shallow copy of a portion of the array.

// Here's the basic syntax:

// array.slice(startIndex, endIndex);

// startIndex: The zero-based index at which to begin extraction. 
// If negative, it indicates an offset from the end of the sequence. 
// If omitted, the default is 0.

// endIndex (optional): The zero-based index before which to end extraction.
// slice() extracts up to but not including endIndex. 
// If negative, it indicates an offset from the end of the sequence. 
// If omitted, slice extracts through the end of the sequence (arr.length).

// const fruits = ['apple', 'banana', 'cherry', 'date', 'elderberry'];

// // Extracts from index 1 to index 3 (excluding index 3)
// const slicedFruits = fruits.slice(1, 3);
// console.log("\n"+slicedFruits); // Output: ['banana', 'cherry']

// // Extracts from index 2 to the end of the array
// const slicedFruits2 = fruits.slice(2);
// console.log(slicedFruits2); // Output: ['cherry', 'date', 'elderberry']

// // Negative indexes can be used to count from the end of the array
// const slicedFruits3 = fruits.slice(-2);
// console.log(slicedFruits3); // Output: ['date', 'elderberry']

// // Negative indexes can also be used for the starting index
// const slicedFruits4 = fruits.slice(-4, -1);
// console.log(slicedFruits4); // Output: ['banana', 'cherry', 'date']





// In JavaScript, the splice() method is used to change the contents 
// of an array by removing or replacing existing elements 
// and/or adding new elements in place. 
// It directly modifies the original array. 
// The splice() method returns an array containing 
// the removed elements, or an empty array if no elements were removed.

// Here's the basic syntax:

// array.splice(startIndex, deleteCount, item1, item2, ...);

// startIndex: The index at which to start changing the array. 
// If greater than the length of the array, 
// actual starting index will be set to the length of the array. 
// If negative, it will begin that many elements from the end of the array. 
// If negative and absolute value is greater than the length of the array, 
// startIndex will be set to 0.

// deleteCount: An integer indicating the number of old array elements to 
// remove. If deleteCount is 0, no elements are removed. 
// If deleteCount is omitted or larger than array.length - startIndex, 
// all elements from startIndex to the end of the array will be deleted.

// item1, item2, ...: The elements to add to the array, 
// beginning at the startIndex. 
// If you don't specify any elements to add, 
// splice will only remove elements.

// const fruitsNew = ['apple', 'banana', 'cherry', 'date', 'elderberry'];

// // Remove 1 element at index 2
// const removedElements = fruitsNew.splice(2, 1);
// console.log("\n\n"+removedElements); // Output: ['cherry']
// console.log(fruitsNew); // Output: ['apple', 'banana', 'date', 'elderberry']

// // Remove 2 elements starting from index 1 and insert 'grape', 'kiwi' in their place
// const removedElements2 = fruitsNew.splice(1, 2, 'grape', 'kiwi');
// console.log(removedElements2); // Output: ['banana', 'date']
// console.log(fruitsNew); // Output: ['apple', 'grape', 'kiwi', 'elderberry']

// // Remove all elements starting from index 1
// const removedElements3 = fruitsNew.splice(1);
// console.log(removedElements3); // Output: ['grape', 'kiwi', 'elderberry']
// console.log(fruitsNew); // Output: ['apple']


arr = [10, 20, 30, 40, 50, 60];
console.log(arr);
arr.pop();
const newArr = arr.map(function(value) {
  return value;
});
console.log(newArr);
newArr.splice(0,2);
console.log(newArr);
newArr.splice(-1,0,90,80);
console.log(newArr);

