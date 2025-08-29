// You have 2 functions which return promises. Map data from users and userStatuses to get array of users with id, name, isActive

const users = [
  {
    id: 1,
    name: "Jack",
  },
  {
    id: 2,
    name: "John",
  },
  {
    id: 3,
    name: "Mike",
  },
];
const userStatuses = [
  {
    id: 1,
    isActive: true,
  },
  {
    id: 2,
    isActive: true,
  },
  {
    id: 3,
    isActive: false,
  },
];

const getUsers = () => {
  return new Promise((resolve) => {
    resolve(users);
  });
};

const getUserStatuses = () => {
  return new Promise((resolve) => {
    resolve(userStatuses);
  });
};
//solution 1

// getUsers().then((users)=>{
//   getUserStatuses().then((userstatus)=>{
//     const mappedusers=users.map((user)=>{
//       const isactive=userstatus.find((userstatus)=>userstatus.id===user.id).isActive;
//       return {...user,isactive};
//     })
//     console.log('mappedusers are',mappedusers);
//   })
// })

//solution 2
// Promise.all([getUsers(),getUserStatuses()]).then(([users,userstatus])=>{
//   const mappedusers=users.map((user)=>{
//           const isactive=userstatus.find((userstatus)=>userstatus.id===user.id).isActive;
//           return {...user,isactive};
//         })
//         console.log('mappedusers are',mappedusers);
// });

//solution 3


// const mapsers=(users,userstatus)=>{
//    return users.map((user)=>{
//           const isactive=userstatus.find((userstatus)=>userstatus.id===user.id).isActive;
//           return {...user,isactive};
//         });
// }

// Promise.all([getUsers(),getUserStatuses()]).then(([users,userstatus])=>{
//   const mappedusers=mapsers(users,userstatus);
//   console.log('mappedusers are',mappedusers);
// });

//solution 4

const mapsers=(users,userstatus)=>{
     return users.map((user)=>{
            const isactive=userstatus.find((userstatus)=>userstatus.id===user.id).isActive;
            return {...user,isactive};
          });
  }
  
  Promise.all([getUsers(),getUserStatuses()]).then(([users,userstatus])=>mapsers(users,userstatus)).then((mapdsers)=>{
    console.log('mappedusers are',mapdsers);
  })
   