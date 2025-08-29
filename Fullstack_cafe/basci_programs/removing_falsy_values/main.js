function removingfalsevalues(arr){
    return arr.filter((item)=>Boolean(item));
}

const originalArray = [false, null, 0, "", undefined, NaN, "Hello", 42];

console.log(removingfalsevalues(originalArray));