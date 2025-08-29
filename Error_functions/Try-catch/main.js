// try{
//     const invalidJson='{"name":"john","age":}';
//     const parsedData=JSON.parse(invalidJson);
//     console.log(parsedData);
// }
// catch(error){
//     console.log('an error occured',error.message);
// }

// console.log('program continues');



//throw statement



// function divide(a, b) {
//     if (b === 0) {
//       throw new Error("Division by zero is not allowed");
//     }
//     return a / b;
//   }
  
//   console.log(divide(1,2));



//Generating a SyntaxError:

// try {
//     eval('x+++');
//   } catch (error) {
//     if (error instanceof SyntaxError) {
//       console.error("Generated SyntaxError:", error.message);
//     } else {
//       console.error("An unexpected error occurred:", error.message);
//     }
//   }
  



//Generating a ReferenceError:


// try {
//     someUndefinedVariable;
//   } catch (error) {
//     if (error instanceof ReferenceError) {
//       console.error("Generated ReferenceError:", error.message);
//     } else {
//       console.error("An unexpected error occurred:", error.message);
//     }
//   }



// Access the name and message properties
// try {
//     // Code that may throw an exception
//     const result = 10 / 0;
//   } catch (error) {
//     // Access the name and message properties
//     console.error("Error Name:", error.name);
//     console.error("Error Message:", error.message);
//   }


//Here's the basic structure of a try...finally statement:



// try {
//     // Code that may throw an exception
//   } finally {
//     // Code that always runs, regardless of exceptions or their handling
//   }
  
  

  