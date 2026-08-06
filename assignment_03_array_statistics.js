// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 3
// =============================================================================
//
// TASK: Array Statistics Calculator
//
// Write a JavaScript program that reads a collection of numbers from the user
// and computes key statistical values using separate functions.
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_03_array_statistics.js
//
// -----------------------------------------------------------------------------
// EXPECTED INPUT / OUTPUT EXAMPLE
// -----------------------------------------------------------------------------
//
//   How many numbers? 5
//   Enter number 1: 4
//   Enter number 2: 7
//   Enter number 3: 2
//   Enter number 4: 9
//   Enter number 5: 1
//
//   Results:
//   Sum:     23
//   Average: 4.6
//   Maximum: 9
//   Minimum: 1
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - You MUST implement each calculation in its own function (see scaffold).
// - You may NOT use JavaScript's built-in array methods like reduce(),
//   Math.max(), or Math.min(). Implement the logic yourself using loops.
// - N must be a positive integer. If the user enters 0 or a negative number,
//   print an error message and stop.
//
// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

// Import the readline-sync library for reading user input
const readline = require('readline-sync');

/**
 * Calculates the sum of all numbers in the array.
 * @param {number[]} numbers - The array of numbers.
 * @returns {number} The sum of the numbers.
 */
function sum(numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }
    return total;
}

/**
 * Calculates the average of the numbers in the array.
 * @param {number[]} numbers - The array of numbers.
 * @returns {number} The average of the numbers.
 */
function average(numbers) {
    return sum(numbers) / numbers.length;
}

/**
 * Finds the maximum value in the array.
 * @param {number[]} numbers - The array of numbers.
 * @returns {number} The largest number in the array.
 */
function maximum(numbers) {
    let max = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }
    return max;
}

/**
 * Finds the minimum value in the array.
 * @param {number[]} numbers - The array of numbers.
 * @returns {number} The smallest number in the array.
 */
function minimum(numbers) {
    let min = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] < min) {
            min = numbers[i];
        }
    }
    return min;
}

/**
 * Main program: reads numbers from the user and prints the statistics.
 */
function main() {
    // Ask how many numbers the user wants to enter
    const count = readline.questionInt('How many numbers? ');

    // Validate that N is a positive integer
    if (count <= 0) {
        console.log('Error: N must be a positive integer.');
        return;
    }

    // Collect the numbers into an array
    const numbers = [];
    for (let i = 0; i < count; i++) {
        const value = readline.questionFloat('Enter number ' + (i + 1) + ': ');
        numbers.push(value);
    }

    // Compute and display the statistics
    console.log('\nResults:');
    console.log('Sum:     ' + sum(numbers));
    console.log('Average: ' + average(numbers));
    console.log('Maximum: ' + maximum(numbers));
    console.log('Minimum: ' + minimum(numbers));
}

// Run the program
main();
