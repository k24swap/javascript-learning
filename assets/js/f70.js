// optional chaining 

// const user = {
//   firstName: "harshit",
//   address: { houseNumber: "51" }
// };

// console.log(user);
// console.log("\n");
// console.log(user.firstName);
// console.log("\n");
// console.log(user.address);
// console.log("\n");
// console.log(user.address.houseNumber);

// now if our address is not found then this code returns error

const user = {
  firstName: "harshit",
  // address: { houseNumber: "51" }
}

console.log(user.firstName);
console.log("\n");
console.log(user.address);
console.log("\n");
// console.log(user.address.houseNumber); // cannot read peoperty houseNumber of undefined
console.log("user.address.houseNumber [ error - cannot read peoperty houseNumber of undefined ] " + "\n\n");

console.log("To prevent error in our code, we use optional chaining ");
console.log(`Optional chaining in JavaScript (?.) is a feature that 
allows you to safely access deeply nested properties of an object 
without having to manually check if each reference in the chain is valid. 
If any reference in the chain is null or undefined, 
the entire expression will short-circuit and return undefined without throwing an error.`);

// suppose we are getting this data from an API and this data is delayed or is
// conditional based then we don't want error in our code if this houseNumber property 
// is not found.
// so we can use optional chaining to prevent errors in our code.
console.log("\n");
console.log(user?.address?.houseNumber); 
console.log(`This time it does not return an error, it just shows undefined, so it first finds the output of [user.address - which is undefined then it does not check any further and this nested chain is short-circuited and stops at undefined thus preventing error happening in our code. ]  `);

