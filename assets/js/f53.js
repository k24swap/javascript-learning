// function - parameter destructing

// object
// react

const person = {
  firstName: "harshit",
  gender: "male"
};

// function printDetails(myObj) {
//   let objName = myObj.firstName;
//   let objGender = myObj["gender"];
//   console.log(objName);
//   console.log(objGender);
// }

// printDetails(person);



// now we can do the same thing with object destructuring
// In this case we know that the input for the func parameter is an object 
// so we can directly destructure it

function printDetails({firstName: nameFP, gender: genderFP, age: ageFP}) {
  console.log(nameFP);
  console.log(genderFP);
  console.log(ageFP);
}

printDetails(person);