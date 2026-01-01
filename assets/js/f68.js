// Maps Object

// map is an iterable

// store data in ordered fashion

// store data in a key-value pair (like object)

// duplicate keys are not allowed like objects

// different between maps and objects

// objects can only have string or symbol as key

// in Maps you can use anything as key like array, number, string, object, function




// normal object
const itemsObj = {
  name: 'Alice',          // First 'name'
  age: 30,
  city: 'Wonderland',
  name: 'Bob',            // Overwrites the first 'name', dulpicacy is allowed
  profession: 'Software Engineer'
};

console.log(itemsObj);
console.log("\n");

const person = new Map(); // empty map created
console.log(person); // Map(0) {size: 0}
console.log("\n");

// const person1 = new Map(itemsObj);
// // new Map() expects an iterable of key-value pairs 
// // (e.g., an array of arrays), not an object.
// console.log(person1); // so this throws an Uncaught TypeError: Object is not iterable
// console.log("\n");

/* To achieve the same thing we need to use Object.entries() method
Object.entries(itemsObj): This method converts an object into an array of [key, value] pairs,
which can then be used to initialize a Map. */

const howEntriesWork = Object.entries(itemsObj); // converting our object into an array of [key-value pair]
console.log(howEntriesWork); // (4) [Array(2), Array(2), Array(2), Array(2)]

console.log("\n");

const person1 = new Map(Object.entries(itemsObj)); // new map created with itemObj
console.log(person1); // Map(4) {'name' => 'Bob', 'age' => 30, 'city' => 'Wonderland', 'profession' => 'Software Engineer'}



// Now to access values of keys from our map 
// we use map.get() method.

console.log("\n");
console.log(`use of map.get() method`);
const nameVal = person1.get("name")
console.log(nameVal);

console.log(person1.get("name")); // Bob
console.log(person1.get("age")); // 30
console.log(person1.get("city")); // Wonderland
console.log(person1.get("profession")); // Software Engineer



// If we need we can set new values also to our map()
// To add new values we use map.set() method.

console.log("\n");
console.log(`use of map.set() method`);
person1.set("department","IT");
console.log(person1); // Map(5) {'name' => 'Bob', 'age' => 30, 'city' => 'Wonderland', 'profession' => 'Software Engineer', 'department' => 'IT'}
console.log(person1.get("department")); // IT
console.log("\n\n");

// destructuring to access data of object directly without any in-build method
console.log("destructuring to access data of object directly without any in-build method:");
for( let myKey of person1 ) {
  console.log(myKey); // data is in key:value pair form
  // so we can destructure it to access the key or value part as per our need.  
  console.log(typeof myKey, Array.isArray(myKey));
}
console.log("data is in key:value pair form so we can destructure it to access the key or value part as per our need: ");
for( let [key, value] of person1 ) {
  console.log( key, value );
}


console.log("\n\n");

// Now if we want to print all the essential info of the map() then
// we can use 
// map.keys(); - Returns an iterator over the keys of the Map.
// map.values(); - Returns an iterator over the values of the Map.
// map.entries(); - Returns an iterator over the [key, value] pairs in the Map.

console.log("Use of map.entries()");
console.log(person1.entries()); // map iterator
console.log("\n");
for( let myEntry of person1.entries() ) {
  console.log(myEntry);
}

console.log("\n\n");


console.log("Use of map.keys()");
console.log(person1.keys()); // map iterator
console.log("\n");
for( let key of person1.keys() ) {
  console.log(key, typeof key);
}

console.log("\n\n");

console.log("Use of map.values()");
console.log(person1.values()); // map iterator
console.log("\n");
for( let val of person1.values() ) {
  console.log(val, typeof val);
}


console.log("\n\n");

console.log("Now Since we can store anything in map() as key or value, let us put object as a key and as a value and see how to access data in it:");

const person11 = {
  id: 1,
  name: "harshita"
};

const person12 = {
  id: 2,
  name: "swapnil"
}

const extraInfo = new Map(); // empty map created
console.log(extraInfo); // Map(0) {size: 0}

extraInfo.set(person11, { age: 25, gender: "female" }); // {} : {} - key:value
extraInfo.set(person12, { age: 29, gender: "male" });   // {} : {} - key:value
console.log(extraInfo);

console.log("\n\n");

console.log(extraInfo.get("person11")); // undefined - bcz "person11" is not a key present in our code but an object 

console.log("\n\n");
console.log(`Now we want to know what is the gender of person with id 1 & id 2`);

console.log("The person with id:" + person11.id + " has gender: " + extraInfo.get(person11).gender);
console.log(`The person with id:${person12.id} has gender:${extraInfo.get(person12).gender}`);
