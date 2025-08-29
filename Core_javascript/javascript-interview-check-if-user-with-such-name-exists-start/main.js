// Check that user with such name exists in array of objects

const users = [
  {
    id: 1,
    name: "Jack",
    isActive: true,
  },
  {
    id: 2,
    name: "John",
    isActive: true,
  },
  {
    id: 3,
    name: "Mike",
    isActive: false,
  },
];


// let isnameexist=false;

// const userchecking=(name,users)=>{
//     for(let i=0;i<users.length;i++){
//         if(users[i].name.toLowerCase()===name.toLowerCase()){
//            isnameexist=true; 
//         }
//     }
//         return isnameexist;
//     }
    
//     console.log(userchecking("priyanka",users));
	
	
	
	
// 	const isnameexist=(name,users)=>
// users.some((user)=>user.name.toLowerCase()=== name.toLowerCase());
//console.log(isnameexist("Mike",users));


// const isnameexist=(name,users)=>{
//   const user=users.find((user)=>user.name.toLowerCase()===name.toLowerCase());
//   return Boolean(user);
//   }

//   console.log(isnameexist("Mike",users));


const isnameexist=(name,users)=>{
  const Index=users.findIndex((user)=>user.name.toLowerCase()===name.toLowerCase());
  return Index>=0;
  }
  
  console.log(isnameexist("john",users));