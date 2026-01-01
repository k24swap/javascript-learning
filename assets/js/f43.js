// nested destructuring

const users = [
      { userID: 1, userName: "harshit", "user Gender": "male", myArray: ["AA","BB","CC"] },
      { userID: 2, userName: "swapnil", "user Gender": "male" },
      { userID: 3, userName: "abhishek", "user Gender": "male" },
      { userID: 4, userName: "mona", "user Gender": "female" }
];

console.log(users);
console.log(users[0].userID);
console.log(users[0].userName);
console.log(users[0]["user Gender"]);
console.log(users[0].myArray);
console.log(users[0].myArray[0]);
console.log(users[0].myArray[1]);
console.log(users[0].myArray[2]);
console.log(Array.isArray(users));
console.log("\n\n");

// const [ user1, user2, user3 ] = users;

// console.log(user1);
// console.log(user2);
// console.log(user3);

const [ { userID, userName, ["user Gender"]: user1Gender, myArray }, user2, user3 ] = users;

// console.log(user1);
console.log(userID);
console.log(userName);
console.log(user1Gender);
console.log(myArray);
console.log("\n\n");
console.log(user2);
console.log(user3);
