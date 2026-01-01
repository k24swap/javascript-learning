// objects inside arrays
// very useful in real world applications

// const users = [
//       { userID: 1, userName: "harshit", userGender: "male" },
//       { userID: 2, userName: "swapnil", userGender: "male" },
//       { userID: 3, userName: "abhishek", userGender: "male" },
//       { userID: 4, userName: "mona", userGender: "female" }
// ];

// console.log(users);

// // Iteration - using for loop

// for ( var i = 0; i < users.length; i++ ) {
//             console.log(users[i].userID);
//             console.log(users[i].userName);
//             console.log(users[i].userGender);
//       // console.log("The user name:[" + users[i].userName + "] with ID:[" + users[i].userID + "] has gender:[" + users[i].userGender + "]" );
//       console.log("\n");
// }

// Iteration - using for...of loop 

const users = [
      { userID: 1, userName: "harshit", "user Gender": "male" },
      { userID: 2, userName: "swapnil", "user Gender": "male" },
      { userID: 3, userName: "abhishek", "user Gender": "male" },
      { userID: 4, userName: "mona", "user Gender": "female" }
];

console.log(users);

for ( const userInfo of users ) {
      // console.log(userInfo);
      console.log(userInfo.userID);
      console.log(userInfo.userName);
      console.log(userInfo["user Gender"]);
}
