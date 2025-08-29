// Design a function which returns a fibonacci sequence value
// The Fibonacci sequence is the integer sequence where the first two terms are 0 and 1. After that, the next term is 
//defined as the sum of the previous two terms. Hence, the nth term is the sum of (n-1)th term and (n-2)th term.
// 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144;


// function fibonacci(number) {
//     let n1 = 0;
//     let n2 = 1;
  
//     if (number === 0) {
//       return n1;
//     } else if (number === 1) {
//       return n2;
//     } else {
//       for (let i = 2; i <= number; i++) {
//         let n3 = n1 + n2;
//         n1 = n2;
//         n2 = n3;
//       }
//       return n2;
//     }
//   }
  
//   console.log(fibonacci(10)); // Output: 55

const fibonacci = (n) => {
    if (n < 2) {
        return n;
    } else {
        return fibonacci(n - 2) + fibonacci(n - 1);
    }
}

console.log(fibonacci(10));
