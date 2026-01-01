
// while loop statements with time complexity ( constant time & linear time )

// linear time operation - time complexity depends on data size
var num = 10;
var total = 0;
var i = 0;

while ( i <= num ) {
  total = total + i;
  console.log(" Total is: " + total );
  i++;
}

console.log("\n Final Total is: " + total );

// I can do the same thing using a single line formula

// constant time operation - time complexity does not depends on data size
var total = (num*(num+1))/2;
console.log("\n Final Total with formula is: " + total );
