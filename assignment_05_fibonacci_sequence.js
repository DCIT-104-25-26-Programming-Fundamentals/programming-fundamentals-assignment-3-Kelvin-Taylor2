// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 5
// =============================================================================
//
// TASK: Fibonacci Sequence Generator
//
// The Fibonacci sequence is a series of numbers where each number is the sum
// of the two numbers before it:
//
//   0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ...
//
// Write a JavaScript program with TWO parts, each implemented as a function.
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_05_fibonacci_sequence.js
//
// -----------------------------------------------------------------------------
// PART A — Print the First N Terms
// -----------------------------------------------------------------------------
// - Ask the user how many terms (N) to display.
// - Print the first N numbers of the Fibonacci sequence on one line.
//
// Example:
//   How many terms? 7
//   Fibonacci sequence: 0 1 1 2 3 5 8
//
// -----------------------------------------------------------------------------
// PART B — Check if a Number Belongs to the Sequence
// -----------------------------------------------------------------------------
// - Ask the user to enter a number.
// - Determine whether that number is a Fibonacci number.
// - Print an appropriate message.
//
// Example:
//   Enter a number to check: 13
//   13 is a Fibonacci number.
//
//   Enter a number to check: 20
//   20 is NOT a Fibonacci number.
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Use a loop (not recursion) to generate the sequence in both parts.
// - N must be a positive integer. If it is not, print an error message.
// - Each part must be implemented in its own function (see scaffold below).
//

// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

// -----------------------------------------------------------------------------
// PART A — Print the First N Terms of the Fibonacci Sequence
// -----------------------------------------------------------------------------
// - Asks the user how many terms (N) to display.
// - Validates that N is a positive integer.
// - Generates and prints the first N Fibonacci numbers on one line.
// -----------------------------------------------------------------------------
function printFibonacciSequence() {
    console.log('\n======== PART A: Print the First N Terms ========');

    const n = readlineSync.questionInt('How many terms? ');

    // Validate N: it must be a positive integer
    if (n <= 0) {
        console.log('Error: The number of terms must be a positive integer.');
        return; // Stop this part (no sequence to print)
    }

    let result = 'Fibonacci sequence: ';

    let first = 0;  // First Fibonacci number
    let second = 1; // Second Fibonacci number

    // Generate the first N terms using a loop (NOT recursion)
    for (let i = 0; i < n; i++) {
        if (i === 0) {
            result += first; // Term 1: 0
        } else if (i === 1) {
            result += ' ' + second; // Term 2: 1
        } else {
            const next = first + second; // Next term = sum of the two before it
            result += ' ' + next;
            first = second; // Shift: first moves to second
            second = next;  // Shift: second moves to next
        }
    }
    console.log(result);
}

// -----------------------------------------------------------------------------
// PART B — Check if a Number Belongs to the Fibonacci Sequence
// -----------------------------------------------------------------------------
// - Asks the user to enter a number.
// - Uses a loop to generate Fibonacci numbers until the value is reached
//   or exceeded, then reports whether the number is in the sequence.
// -----------------------------------------------------------------------------
function checkFibonacciNumber() {
    console.log('\n======== PART B: Check a Number ========');

    const num = readlineSync.questionInt('Enter a number to check: ');

    // Handle negative input: Fibonacci numbers are never negative
    if (num < 0) {
        console.log(num + ' is NOT a Fibonacci number.');
        return;
    }

    // Generate Fibonacci numbers iteratively until we pass num.
    // We track each generated value to see if it matches num.
    let first = 0;
    let second = 1;
    let isFibonacci = false;

    // Loop while the current term is still <= num (no need to go further)
    while (first <= num) {
        if (first === num) {
            isFibonacci = true; // Found it in the sequence
            break;
        }
        const next = first + second;
        first = second;
        second = next;
    }

    // Print the appropriate message
    if (isFibonacci) {
        console.log(num + ' is a Fibonacci number.');
    } else {
        console.log(num + ' is NOT a Fibonacci number.');
    }
}

// -----------------------------------------------------------------------------
// main — runs both parts
// -----------------------------------------------------------------------------
function main() {
    console.log('================================================');
    console.log('        FIBONACCI SEQUENCE GENERATOR');
    console.log('================================================');

    printFibonacciSequence();
    checkFibonacciNumber();

    console.log('\n================================================');
    console.log('        Program finished. Goodbye!');
    console.log('================================================');
}

// Run the program
main();


