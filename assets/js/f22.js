
// for loop statements difference between let & var

// for(var i=0; i<=9; i++) {
//   console.log(i);
// }

// console.log(i);

// Here is a differnce between let and var,in the above example 
// we are declaring the value of i with var i=0
// so it was available outside the for loop and that is why the final 
// console.log--> gave 10 as an answer

// now let's try with let i=0

for(let i=0; i<=9; i++) {
  console.log("let: " + i);
}

console.log(i);

// since let is block scoped therefore the value of let i=0;
// i.e value if i was not available outside the for loop
// so the final console.log gave an uncaught reference error: i is not defined
