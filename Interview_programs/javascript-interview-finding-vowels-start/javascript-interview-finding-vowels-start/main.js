// Write a function which counts vowels in a string
const findvowels=(str)=>{
    const vowels=["a","e","i","o","u"];
    let count=0;
    for(let char of str.toLowerCase()){
        if(vowels.includes(char)){
            count++;
        }
    }
    return count;
}

console.log(findvowels('priyanka'));