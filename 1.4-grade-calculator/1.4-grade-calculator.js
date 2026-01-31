"use strict";

// ============================================
// 1.4 - Grade Calculator with Feedback
// ============================================

/**
 * Calculates a letter grade and provides feedback based on a numeric score
 * @param {number} score - The numeric score (0-100)
 * @returns {object} An object with grade and comment properties
 */
function getGradeAndComment(score) {
    // Declare variables for the result
    let grade;
    let comment;
    
    // Using else-if ladder to determine grade and comment
    if (score >= 90) {
        grade = "A";
        comment = "Outstanding! Keep it up!";
    } else if (score >= 80) {
        grade = "B";
        comment = "Very good – room to reach A";
    } else if (score >= 70) {
        grade = "C";
        comment = "Good effort – aim higher next time";
    } else if (score >= 60) {
        grade = "D";
        comment = "Passing – but needs improvement";
    } else {
        grade = "F";
        comment = "You need to study more";
    }
    
    // Return an object with both properties
    return {
        grade: grade,
        comment: comment
    };
}

// ============================================
// TESTING WITH VARIOUS SCORES
// ============================================

console.log("=== Grade Calculator Tests ===\n");

// Test 1: Score of 59 (just below passing)
console.log("Test 1: Score = 59");
let result1 = getGradeAndComment(59);
console.log(`Grade: ${result1.grade}, Comment: "${result1.comment}"`);
console.log("Expected: F - You need to study more\n");

// Test 2: Score of 60 (exactly passing)
console.log("Test 2: Score = 60");
let result2 = getGradeAndComment(60);
console.log(`Grade: ${result2.grade}, Comment: "${result2.comment}"`);
console.log("Expected: D - Passing – but needs improvement\n");

// Test 3: Score of 89.9 (just below A)
console.log("Test 3: Score = 89.9");
let result3 = getGradeAndComment(89.9);
console.log(`Grade: ${result3.grade}, Comment: "${result3.comment}"`);
console.log("Expected: B - Very good – room to reach A\n");

// Test 4: Score of 90 (exactly A threshold)
console.log("Test 4: Score = 90");
let result4 = getGradeAndComment(90);
console.log(`Grade: ${result4.grade}, Comment: "${result4.comment}"`);
console.log("Expected: A - Outstanding! Keep it up!\n");

// Test 5: Score of 100 (perfect score)
console.log("Test 5: Score = 100");
let result5 = getGradeAndComment(100);
console.log(`Grade: ${result5.grade}, Comment: "${result5.comment}"`);
console.log("Expected: A - Outstanding! Keep it up!\n");

// Test 6: Score of -5 (invalid/negative score)
console.log("Test 6: Score = -5 (edge case: negative)");
let result6 = getGradeAndComment(-5);
console.log(`Grade: ${result6.grade}, Comment: "${result6.comment}"`);
console.log("Expected: F - You need to study more\n");

// Additional edge case tests
console.log("=== Additional Edge Cases ===\n");

// Test 7: Score of 0
console.log("Test 7: Score = 0");
let result7 = getGradeAndComment(0);
console.log(`Grade: ${result7.grade}, Comment: "${result7.comment}"`);
console.log("Expected: F - You need to study more\n");

// Test 8: Score of 75 (middle of C range)
console.log("Test 8: Score = 75");
let result8 = getGradeAndComment(75);
console.log(`Grade: ${result8.grade}, Comment: "${result8.comment}"`);
console.log("Expected: C - Good effort – aim higher next time\n");

// Test 9: Score of 85 (middle of B range)
console.log("Test 9: Score = 85");
let result9 = getGradeAndComment(85);
console.log(`Grade: ${result9.grade}, Comment: "${result9.comment}"`);
console.log("Expected: B - Very good – room to reach A\n");

// Test 10: Score of 70 (exactly C threshold)
console.log("Test 10: Score = 70");
let result10 = getGradeAndComment(70);
console.log(`Grade: ${result10.grade}, Comment: "${result10.comment}"`);
console.log("Expected: C - Good effort – aim higher next time\n");

// Test 11: Score of 80 (exactly B threshold)
console.log("Test 11: Score = 80");
let result11 = getGradeAndComment(80);
console.log(`Grade: ${result11.grade}, Comment: "${result11.comment}"`);
console.log("Expected: B - Very good – room to reach A\n");

// Test 12: Score over 100 (edge case)
console.log("Test 12: Score = 105 (edge case: over 100)");
let result12 = getGradeAndComment(105);
console.log(`Grade: ${result12.grade}, Comment: "${result12.comment}"`);
console.log("Expected: A - Outstanding! Keep it up!\n");

// ============================================
// SUMMARY TABLE
// ============================================

console.log("=== Summary Table ===");
console.log("Score Range | Grade | Comment");
console.log("------------|-------|--------");
console.log("90-100      | A     | Outstanding! Keep it up!");
console.log("80-89       | B     | Very good – room to reach A");
console.log("70-79       | C     | Good effort – aim higher next time");
console.log("60-69       | D     | Passing – but needs improvement");
console.log("0-59        | F     | You need to study more");

// ============================================
// KEY CONCEPTS DEMONSTRATED:
// ============================================

/*
1. ELSE-IF LADDER:
   - Checks conditions in order from highest to lowest score
   - Once a condition is true, the rest are skipped
   - Order matters! (If we checked >= 60 first, everything would be D or F)

2. RETURN OBJECT:
   - Returns an object with two properties: grade and comment
   - Allows us to return multiple values from a single function
   - Can use shorthand: { grade, comment } instead of { grade: grade, comment: comment }

3. EDGE CASES TESTED:
   - Boundary values (59, 60, 70, 80, 90)
   - Just below boundaries (89.9)
   - Perfect score (100)
   - Invalid inputs (negative numbers, over 100)
   - Minimum value (0)

4. FUNCTION DESIGN:
   - Clear purpose: takes a score, returns grade and feedback
   - Single responsibility: only handles grading logic
   - Predictable: same input always gives same output
*/