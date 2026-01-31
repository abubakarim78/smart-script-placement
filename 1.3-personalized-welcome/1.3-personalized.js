"use strict";

// 1.3 - Personalized Welcome System


/**
 * Welcomes a user with a personalized message based on their membership status
 * @param {string} name - The user's name (defaults to "Guest")
 * @param {boolean} isMember - Whether the user is a member
 */
function welcomeUser(name = "Guest", isMember) {
    // Using conditional logic to determine the appropriate message
    if (isMember === true) {
        console.log(`Welcome back, VIP ${name}!`);
    } else if (isMember === false) {
        console.log(`Hello and welcome, ${name}!`);
    } else {
        // Handle case where isMember is not provided or is undefined
        console.log(`Hello, ${name}!`);
    }
}

// TESTING - Showing all possible outputs


console.log("=== Test 1: Member with custom name ===");
welcomeUser("Alice", true);
// Output: Welcome back, VIP Alice!

console.log("\n=== Test 2: Non-member with custom name ===");
welcomeUser("Bob", false);
// Output: Hello and welcome, Bob!

console.log("\n=== Test 3: Member with default name (Guest) ===");
welcomeUser(undefined, true);
// Output: Welcome back, VIP Guest!

console.log("\n=== Test 4: Default name, non-member ===");
welcomeUser(undefined, false);
// Output: Hello and welcome, Guest!

console.log("\n=== Test 5: Only name provided (no membership status) ===");
welcomeUser("Charlie");
// Output: Hello, Charlie!

console.log("\n=== Test 6: No parameters at all ===");
welcomeUser();
// Output: Hello, Guest!

console.log("\n=== Test 7: Member with empty string name ===");
welcomeUser("", true);
// Output: Welcome back, VIP !

console.log("\n=== Test 8: Multiple word name ===");
welcomeUser("Dr. Sarah Johnson", true);
// Output: Welcome back, VIP Dr. Sarah Johnson!

// ============================================
// EXPLANATION OF KEY CONCEPTS:
// ============================================

/*
1. DEFAULT PARAMETERS:
   - name = "Guest" means if no name is provided (or undefined), it defaults to "Guest"

2. BOOLEAN CONDITIONALS:
   - We check isMember === true and isMember === false explicitly
   - This is more precise than just checking if (isMember) 
   - Handles the case where isMember might be undefined

3. TEMPLATE LITERALS:
   - Using backticks (`) allows us to embed variables with ${variable}
   - Much cleaner than "Welcome back, VIP " + name + "!"

4. PARAMETER ORDER:
   - Parameters with defaults should generally come last
   - But here name has a default and comes first, which is fine for this use case
*/