function emptyingarray(arr){
    //return arr.length=0;
    return arr.splice(0,arr.length)
}

let arr=[1,2,3];
let emptyarray=emptyingarray(arr);
console.log(arr);