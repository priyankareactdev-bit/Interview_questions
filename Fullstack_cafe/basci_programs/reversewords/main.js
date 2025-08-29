//Given a string, reverse each word in a sentence.

function reversestring(string){
    
    const words=string.split(' ');
    const reversewords=words.map(word=>word.split('').reverse().join(''));
    
    const reversedtrings=reversewords.join(' ');
    return reversedtrings;
}

let inputstring="Hello, world";

console.log(reversestring(inputstring));
