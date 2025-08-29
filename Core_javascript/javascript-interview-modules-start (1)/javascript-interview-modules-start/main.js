// Create a es6 module with function getName, getSurname and default export getFullname.
// Create the same with commonJS module
// What is the difference?

// import getFullname,{ getName,getSurname } from "./es6.js";
// console.log(getName('jack'),getSurname('jade'))
// Import the common module
const common = require('./common');

// Destructure the functions
const { getFullname } = common;

// Use the functions
console.log(getFullname('priya', 'pasupuleti'));
