// spread opertor in arrays

// const arr1 = ["val1", "val2"];
// const arr2 = ["val3", "val4"];

// const newArray = [...arr1, ...arr2, "val5", ..."ABCD"];

// console.log(newArray);

// we can also spread "1234" string values 
// but we cannot spread numbers since they are not iterable

// const newArray = [...123456];

// console.log(newArray);
// this throws an error - 123456 is not iterable



// spread operator in objects

const obj1 = {
      key1: "myvalue1",
      key2: "myvalue2",
};

const obj2 = {
      key3: "myvalue3",
      key4: "myvalue4",
      // now if I again give value to key1 the this would be the final value
      key1: "myNewValue"
      // if we are initializing some value to the same key then the
      // latest value will be the updated final to the key in our code.
};

const newObj = { ...obj1, ...obj2, ..."ABCD", key69: "myvalue69" };

console.log(obj1);
console.log("\n");
console.log(obj2);
console.log("\n");

console.log(newObj);
