//How to check if object is array or not.

function isarray(array){
    //let arraycheck=Array.isArray(array)?'object is an array':'object is not an array';
    //return arraycheck;
    return Array.isArray(array);
    
}

const myObject = {
    name: 'John',
    age: 30
  };

console.log(isarray(myObject));//false
console.log(isarray(1,2,3,4));//false
console.log(isarray([1,2,3,4]));//true