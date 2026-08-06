// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 6
// =============================================================================
//
// TASK: Multiplication Table Generator
//
// Write a JavaScript program that generates multiplication tables using loops
// and functions.
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_06_multiplication_table.js
//
// -----------------------------------------------------------------------------
// PART A — Single Table
// -----------------------------------------------------------------------------
// - Ask the user to enter a number.
// - Print the multiplication table for that number from 1 to 12.
//
// Expected output (if user enters 5):
//
//   Multiplication Table for 5:
//   5  x  1  =  5
//   5  x  2  =  10
//   5  x  3  =  15
//   ...
//   5  x  12 =  60
//
// -----------------------------------------------------------------------------
// PART B — Bonus: Tables from 1 to N
// -----------------------------------------------------------------------------
// - Ask the user to enter a number N.
// - Print the full multiplication table for every number from 1 to N.
// - Add a separator line (e.g. "---") between each table.
//
// Expected output (if user enters 3):
//
//   Multiplication Table for 1:
//   1  x  1  =  1
//   ...
//   1  x  12 =  12
//   ---------------------------
//   Multiplication Table for 2:
//   2  x  1  =  2
//   ...
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - N must be a positive integer. If the user enters an invalid value,
//   print an error message and stop.
// - Each part must be in its own function (see scaffold below).
// - Complete Part A before attempting Part B.

//
// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

// -----------------------------------------------------------------------------
// PART A — Single Table
// -----------------------------------------------------------------------------
// - Asks the user to enter a number.
// - Validates that the number is a positive integer.
// - Prints the multiplication table for that number from 1 to 12.
// -----------------------------------------------------------------------------
function printSingleTable() {
    console.log('\n======== PART A: Single Table ========');

    const num = readlineSync.questionInt('Enter a number: ');

    // Validate: the number must be a positive integer
    if (num <= 0) {
        console.log('Error: The number must be a positive integer.');
        return; // Stop this part
    }

    console.log('Multiplication Table for ' + num + ':');
    for (let i = 1; i <= 12; i++) {
        console.log(num + '  x  ' + i + '  =  ' + (num * i));
    }
}

// -----------------------------------------------------------------------------
// PART B — Bonus: Tables from 1 to N
// -----------------------------------------------------------------------------
// - Asks the user to enter a number N.
// - Validates that N is a positive integer.
// - Prints the full multiplication table for every number from 1 to N,
//   with a separator line between each table.
// -----------------------------------------------------------------------------
function printTablesUpToN() {
    console.log('\n======== PART B: Tables from 1 to N ========');

    const n = readlineSync.questionInt('Enter a number N: ');

    // Validate: N must be a positive integer
    if (n <= 0) {
        console.log('Error: N must be a positive integer.');
        return; // Stop this part
    }

    // Loop over each multiplier value from 1 up to N
    for (let table = 1; table <= n; table++) {
        console.log('Multiplication Table for ' + table + ':');
        for (let i = 1; i <= 12; i++) {
            console.log(table + '  x  ' + i + '  =  ' + (table * i));
        }
        // Separator line between tables (but not after the last one)
        if (table < n) {
            console.log('-----------------------------');
        }
    }
}

// -----------------------------------------------------------------------------
// main — runs both parts
// -----------------------------------------------------------------------------
function main() {
    console.log('================================================');
    console.log('        MULTIPLICATION TABLE GENERATOR');
    console.log('================================================');

    printSingleTable();
    printTablesUpToN();

    console.log('\n================================================');
    console.log('        Program finished. Goodbye!');
    console.log('================================================');
}

// Run the program
main();
