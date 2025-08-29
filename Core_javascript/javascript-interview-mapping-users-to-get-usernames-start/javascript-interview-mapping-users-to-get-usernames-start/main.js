// 1. Write code to get array of names from given array of users
// 2. Get back only active users
// 3. Sort users by age descending
const users = [
  {
    id: 1,
    name: "Jack",
    isActive: true,
    age: 20,
  },
  {
    id: 2,
    name: "John",
    isActive: true,
    age: 18,
  },
  {
    id: 3,
    name: "Mike",
    isActive: false,
    age: 30,
  },
];

// const names = [];
// for (let i = 0; i < users.length; i++) {
//   names.push(users[i].name);
// }
// console.log(names);

// const names=[];
// users.forEach((user)=>{
//     names.push(user.name);
// });

// console.log(names);

const namingusers=users.map(user=>user.name);

console.log("naming users are:",namingusers);

// const names = [];
// for (let i = 0; i < users.length; i++) {
//     if(users[i].isActive){
//   names.push(users[i].name);
//     }
// }
// console.log(names);

// const name=users.filter(user=>user.isActive).map(user=>user.name);
// console.log(name);

const activeusers=users.filter(user=>user.isActive);
console.log("Active users :",activeusers);

const sortbyage=users.sort(((a,b)=>b.age-a.age));

console.log("sort users by age :",sortbyage);

