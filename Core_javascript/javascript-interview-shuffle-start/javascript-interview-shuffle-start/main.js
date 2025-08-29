// Write a function which implements shuffle
const shuffleitems=(items)=>{
    return items
    .map((item)=>({sort:Math.random(),value: item}))
    .sort((item1,item2)=>item1.sort-item2.sort)
    .map((a)=> a.value);
};

console.log(shuffleitems([1,2,3]));



