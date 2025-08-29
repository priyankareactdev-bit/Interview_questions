// Find the number of occurences of minimum value in the list

const arr = [1, 2, 3, 1, 1];
const min=Math.min(...arr);

const minarray=arr.filter((e)=>e===min);
console.log(minarray);
