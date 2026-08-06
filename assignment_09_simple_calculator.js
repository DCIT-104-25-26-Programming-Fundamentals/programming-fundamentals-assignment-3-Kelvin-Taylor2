// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 9
// =============================================================================
//
// TASK: Console-Based Simple Calculator
//
// Build a calculator program that runs in the console and performs basic
// arithmetic operations based on the user's input.
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_09_simple_calculator.js
//
// -----------------------------------------------------------------------------
// OPERATIONS YOUR CALCULATOR MUST SUPPORT
// -----------------------------------------------------------------------------
//
//   1. Addition          ( + )    e.g.  10 + 3  =  13
//   2. Subtraction       ( - )    e.g.  10 - 3  =  7
//   3. Multiplication    ( * )    e.g.  10 * 3  =  30
//   4. Division          ( / )    e.g.  10 / 3  =  3.33
//   5. Modulus           ( % )    e.g.  10 % 3  =  1  (remainder)
//   6. Exponentiation    ( ** )   e.g.  2 ** 8  =  256
//   7. Quit
//
// -----------------------------------------------------------------------------
// HOW THE MENU SHOULD LOOK
// -----------------------------------------------------------------------------
//
//   ============================
//        SIMPLE CALCULATOR
//   ============================
//   1. Addition
//   2. Subtraction
//   3. Multiplication
//   4. Division
//   5. Modulus
//   6. Exponentiation
//   7. Quit
//   Select an operation (1-7):
//
// -----------------------------------------------------------------------------
// EXPECTED INTERACTION EXAMPLE
// -----------------------------------------------------------------------------
//
//   Select an operation (1-7): 4
//   Enter first number : 10
//   Enter second number: 3
//   Result: 10 / 3 = 3.33
//
//   Select an operation (1-7): 4
//   Enter first number : 5
//   Enter second number: 0
//   Error: Cannot divide by zero.
//
//   Select an operation (1-7): 7
//   Goodbye!
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Each arithmetic operation MUST be written as its own function.
// - Use a loop so the calculator keeps running until the user selects Quit.
// - Division by zero must be caught and handled with a clear error message
//   (do NOT let the program crash).
// - Display results to 2 decimal places using .toFixed(2).
// - Handle invalid menu choices gracefully.
//

// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

// -----------------------------------------------------------------------------
// Arithmetic operation functions
// - Each operation is written as its own function, as required.
// -----------------------------------------------------------------------------

// 1. Addition ( + )
function add(a, b) {
    return a + b;
}

// 2. Subtraction ( - )
function subtract(a, b) {
    return a - b;
}

// 3. Multiplication ( * )
function multiply(a, b) {
    return a * b;
}

// 4. Division ( / )
// - Returns null if b is zero, so the caller can show a clear error message.
function divide(a, b) {
    if (b === 0) {
        return null;
    }
    return a / b;
}

// 5. Modulus ( % ) — remainder
function modulus(a, b) {
    return a % b;
}

// 6. Exponentiation ( ** )
function exponent(a, b) {
    return a ** b;
}

// -----------------------------------------------------------------------------
// Get a number from the user (handles decimals too)
// -----------------------------------------------------------------------------
function getNumber(prompt) {
    return readlineSync.questionFloat(prompt);
}

// -----------------------------------------------------------------------------
// Display the menu and return the user's choice
// -----------------------------------------------------------------------------
function showMenu() {
    console.log('============================');
    console.log('     SIMPLE CALCULATOR');
    console.log('============================');
    console.log('1. Addition');
    console.log('2. Subtraction');
    console.log('3. Multiplication');
    console.log('4. Division');
    console.log('5. Modulus');
    console.log('6. Exponentiation');
    console.log('7. Quit');
    return readlineSync.questionInt('Select an operation (1-7): ');
}

// -----------------------------------------------------------------------------
// Perform the selected operation
// - Reads the two numbers, runs the matching function, and prints the result.
// -----------------------------------------------------------------------------
function performOperation(choice) {
    const a = getNumber('Enter first number : ');
    const b = getNumber('Enter second number: ');

    let result;
    let symbol;

    switch (choice) {
        case 1:
            result = add(a, b);
            symbol = '+';
            break;
        case 2:
            result = subtract(a, b);
            symbol = '-';
            break;
        case 3:
            result = multiply(a, b);
            symbol = '*';
            break;
        case 4:
            result = divide(a, b);
            symbol = '/';
            break;
        case 5:
            result = modulus(a, b);
            symbol = '%';
            break;
        case 6:
            result = exponent(a, b);
            symbol = '**';
            break;
    }

    // Handle the division-by-zero case for operation 4.
    if (choice === 4 && result === null) {
        console.log('Error: Cannot divide by zero.');
        return;
    }

    console.log('Result: ' + a + ' ' + symbol + ' ' + b + ' = ' + result.toFixed(2));
}

// -----------------------------------------------------------------------------
// main — runs the menu loop until the user chooses to quit
// -----------------------------------------------------------------------------
function main() {
    let choice = 0;

    do {
        choice = showMenu();

        switch (choice) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
            case 6:
                performOperation(choice);
                break;
            case 7:
                console.log('Goodbye!');
                break;
            default:
                console.log('Error: Invalid choice. Please enter a number between 1 and 7.');
        }

        console.log(''); // blank line for readability between menu iterations

    } while (choice !== 7);
}

// Run the program
main();
