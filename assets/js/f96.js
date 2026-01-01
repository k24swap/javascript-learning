// file no - 5


// function execution context

let foo = "foo";
console.log(foo);

function getFullName(firstName, lastname) {
  console.log(arguments);
  console.log(arguments.length);
  console.log(arguments[0]);
  console.log(arguments[1]);
  console.log(`\n`);
  let myVar = "var inside the function!";
  console.log(myVar);
  const fullName = firstName + " " + lastname;
  return fullName;
}

const personName = getFullName("Harshit","Sharma");
console.log(personName);
