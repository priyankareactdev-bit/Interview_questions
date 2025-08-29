// Write a function which checks if string is a palindrome
const ispalindrome=(str)=>{
    return str===str.split('').reverse().join('');
}

console.log(ispalindrome("faf"));