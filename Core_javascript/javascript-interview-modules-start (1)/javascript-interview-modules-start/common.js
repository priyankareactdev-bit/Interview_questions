 // Define your functions
const getName = (name) => name;
const getSurname = (surname) => surname;

// Export the functions
module.exports = {
  getName,
  getSurname,
  getFullname: (name, surname) => `${getName(name)} ${getSurname(surname)}`,
};
