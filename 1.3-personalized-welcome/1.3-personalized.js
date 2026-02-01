"use strict";

// 1.3 - Personalized Welcome System


// Function to welcome users with personalized messages
// It takes a name and membership status where name is set with default = "Guest"

function welcomeUser(name = "Guest", isMember) {
    // Using conditional statements or logic to determine the appropriate message
    if (isMember === true) {
        console.log(`Welcome back, VIP ${name}!`);
    // Handle case where isMember is not known or has no membershi status
    } else if (isMember === false) {
        console.log(`Hello and welcome, ${name}!`);
    } else {
        // Handle case where isMember is not provided or is undefined
        console.log(`Hello, ${name}!`);
    }
}

// TESTING - Showing possible outputs

console.log("Test 1: Member with custom name");

// Calling the function with the arguments below
welcomeUser("Alice", true);


console.log("Test 2: Non-member with custom name");

// Calling the function with the arguments below
welcomeUser("Bob", false);


console.log("Test 3: Member with default name (Guest)");

// Calling the function with the arguments below
welcomeUser(undefined, true);


console.log("Test 4: Default name, non-member");

// Calling the function with the arguments below
welcomeUser(undefined, false);


console.log("Test 5: Only name provided (no membership status)");

// Calling the function with the arguments below
welcomeUser("Charlie");


console.log("Test 6: No parameters at all");

// Calling the function with no arguments
welcomeUser();


console.log("Test 7: Member with empty string name");

// Calling the function with the arguments below
welcomeUser("", true);


console.log("Test 8: Multiple word name");

// Calling the function with the arguments below
welcomeUser("Dr. Sarah Johnson", true);


// EXPLANATION OF KEY CONCEPTS:


/*
1. DEFAULT PARAMETERS:
   - name = "Guest" means if no name is provided or undefined, it defaults to "Guest"

2. BOOLEAN CONDITIONALS:
   - We check isMember === true and isMember === false explicitly
   - This is more precise than just checking if (isMember) 
   - Handles the case where isMember might be undefined as well

3. TEMPLATE LITERALS:
   - Using backticks (`) allows us to embed variables with ${variable} method
*/