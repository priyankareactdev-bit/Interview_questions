function duplicatesRemoval(arr) {
    return arr.filter((item, index) => arr.indexOf(item) === index);
}

console.log(duplicatesRemoval([1, 2, 3, 4, 5, 2, 3, 4, 4]));
