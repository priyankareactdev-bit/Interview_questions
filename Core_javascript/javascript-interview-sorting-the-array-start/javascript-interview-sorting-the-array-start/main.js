// Sort the array of numbers
// Sort array of objects by author's lastname

const books = [
  { name: "Harry Potter", author: "Joanne Rowling" },
  { name: "Warcross", author: "Marie Lu" },
  { name: "The Hunger Games", author: "Suzanne Collins" },
];


// const arr=[5,6,7,1,2,3,8,9,6];

// const sorting=arr.sort((a,b)=>a<b? -1:1);
// console.log(arr);

books.sort((book1,book2)=>{
  let author1=book1.author.split(" ")[1];
  let author2=book2.author.split(" ")[1];
  return author1<author2?-1:1;
});

console.log(books);