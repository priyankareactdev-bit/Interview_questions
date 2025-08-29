function integerchecking(number){
    //return Number.isInteger(number)
    return number===Math.floor(number);
}

console.log(integerchecking(8));
console.log(integerchecking(5));         // Output: true
console.log(integerchecking(5.5));       // Output: false
console.log(integerchecking(-5));        // Output: true
console.log(integerchecking(0));         // Output: true
console.log(integerchecking(123456789)); // Output: true