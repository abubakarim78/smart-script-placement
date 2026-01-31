// EXPLANATION (a) - What happens in non-strict mode:

// The code still runs perfectly even though the variables x and y are undefined. 
//  This indicates that in a non-strict mode the x and y which are undefined variables are treated as Global variables 
//  that permits the code to run without any error. This is not an adviced method way of writing 
//  or declaring variables and functions because it can cause conflicts in variables naming and also make it difficult
//  to detect conflicts in naming of variables. 


// // "use strict";

// x = 10;
// console.log(x);

// function test() {
//   y = 20;
// }
// test();
// console.log(y);


"use strict";

x = 10;
console.log(x);

function test() {
  y = 20;
}
test();
console.log(y);


// EXPLANATION (b) - What happens in strict mode:

// Output is given as 'x is not defined' which is a reference Error as seen from the console indicating 
// there is an error in variable declaration in the js code. 
// The code doesn't run and an error is thrown immediately pointing to the problem. This is a good method 
// to programmers and it makes it easy for developers to catch bugs easily and resolve them.

// EXPLANATION (c) - Why modern developers prefer strict mode:
// 1. Catches Mistakes Easily: Prevents accidental global variables
// 2. Safer and Reliable Code: Makes it impossible to accidentally create or delete global variables
// 3. Clean Code: Forces developers to properly declare variables
// 4. Prevents Silent or Unseen Errors: Many mistakes that silently fail in normal mode throw errors in strict mode
// 5. Easy to Debug: Easier to find and fix bugs during development