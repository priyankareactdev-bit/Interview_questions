// Write a function which checks if string is an anagram

// Anagrams are words that have the same characters in the same quantity. This means that two strings are anagrams if we can rearrange one to get the other.
// Here are some examples of words that are anagrams.
// “listen” and “silent”
// “rail safety” and “fairy tales”
// “dormitory” and “dirty room”
// “the eyes” and “they see”

const isanagram=(str1,str2)=>{
    if(str1.length!==str2.length){
        return false;
    }

    const lowerstr1=str1.toLowerCase();
    const lowerstr2=str2.toLowerCase();
    if(lowerstr1 === lowerstr2){
        return false;
    }
    const sortedstr1=lowerstr1.split('').sort().join('');
    const sortedstr2=lowerstr2.split('').sort().join('');

    return sortedstr1=== sortedstr2;s
};

console.log(isanagram("listen","silent"));
