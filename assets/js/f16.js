
// AND , OR operator

// AND (&&) Operator

var age = 18;
// var age = 16;
var voterCard = "YES";
// var voterCard = "NO";
var userName = "Harshit"

console.log("age is:" + age + ", voterCard status: " + voterCard );

if( age >= 18 && voterCard === "YES" ) // Both the conditions should be true 
{
  console.log( "\n" + userName + " is eligible for voting!\n ");
}
else {
  console.log( "\n" + userName + " is (NOT) eligible for voting!\n ");
}

// OR (||) Operator

var temp = 30;
var isRaining = true;
// var isRaining = false;

console.log("\n Temperature is: " + temp + ", Raining status: " + isRaining );

if ( temp > 30 || isRaining ) // one of the conditions should be true
{ 
  console.log("\n Either it's raining OR it's a hot day");
}
else {
  console.log("\n It's a pleasant day.");
}
