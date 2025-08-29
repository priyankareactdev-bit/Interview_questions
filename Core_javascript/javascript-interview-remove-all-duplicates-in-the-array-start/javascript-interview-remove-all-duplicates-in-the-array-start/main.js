// Remove all duplicates in the array
//const uniquearray=[1,2,3,5,6,7,2,3,7,6];
// const unique=new Set(...[uniquearray]);

// console.log(unique);

// const unique=(uniquearray)=>{
//     let result=[];
//     uniquearray.forEach((item)=>{
//         if(!result.includes(item)){
//             result.push(item);
//         }
//     })
//     return result;

//     }

//     console.log(unique(uniquearray));

const uniquearray=[1,2,3,5,6,7,2,3,7,6];
const unique=(arra)=> 
arra.reduce((acc,el)=>(acc.includes(el))?acc: [...acc,el],[]);

console.log(unique(uniquearray));
