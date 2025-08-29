// Iterates over object properties and values

// const obj = { a: 1, b: 2, c: 3 };
// for(const key in obj){
//     console.log(key,obj[key])
// }

// Iterates over array values
// const arr=[1,2,3,4];
// for(const key of arr){
//     console.log('array elements are',key)
// }


//slice method 

// const array = [1, 2, 3, 4, 5,6,7];
// const indexToRemove = 2;
// const newArray = [...array.slice(0, indexToRemove), ...array.slice(0,indexToRemove + 1)];
// console.log(newArray); // [1, 2, 4, 5]


const numbers = [1, 2];

// Destructuring with default values
const [firstNumber = 0, secondNumber = 0, thirdNumber = 0] = numbers;

console.log(firstNumber);  // 1 (value from the array)
console.log(secondNumber); // 2 (value from the array)
console.log(thirdNumber);  // 0 (default value)
