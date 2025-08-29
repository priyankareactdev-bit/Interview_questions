function flatenedarray(arr){
    return arr.reduce((flatedarray,currentitem)=>{
        if(Array.isArray(currentitem)){
        flatedarray.push(...flatenedarray(currentitem))
        }
        else{
            flatedarray.push(currentitem);
        }
    return flatedarray;},[]);
}

const nestedarray=[1,[2,[3,4],5],6];
const flatarray=flatenedarray(nestedarray);
console.log(flatarray);