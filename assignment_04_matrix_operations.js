// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 4
// =============================================================================
//
// TASK: Matrix Operations
//
// Write a JavaScript program that performs three operations on matrices
// (2D arrays), each implemented in its own function.
//
// In JavaScript, a matrix is represented as an array of arrays:
//   let matrix = [[1, 2, 3], [4, 5, 6]];   // 2 rows, 3 columns
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_04_matrix_operations.js
//
// -----------------------------------------------------------------------------
// PART A — Transpose a Matrix
// -----------------------------------------------------------------------------
// - Read an M x N matrix from the user.
// - Compute and display its transpose (rows become columns, columns become rows).
//
// Example (2 x 3 input):
//
//   Original Matrix:      Transposed Matrix:
//   1  2  3               1  4
//   4  5  6               2  5
//                         3  6
//
// -----------------------------------------------------------------------------
// PART B — Add Two Matrices
// -----------------------------------------------------------------------------
// - Read two matrices of exactly the same size (M x N).
// - Compute their element-wise sum and display the result.
//
// -----------------------------------------------------------------------------
// PART C — Multiply Two Matrices
// -----------------------------------------------------------------------------
// - Read matrix A of size M x N and matrix B of size N x P.
//   (Number of COLUMNS in A must equal number of ROWS in B.)
// - Compute and display the matrix product A x B (result is M x P).
//
// -----------------------------------------------------------------------------
// EXPECTED INPUT FORMAT
// -----------------------------------------------------------------------------
// When entering a row, the user types all values on one line separated by spaces:
//
//   Enter number of rows: 2
//   Enter number of columns: 3
//   Enter row 1: 1 2 3
//   Enter row 2: 4 5 6
//
// Hint: Use row.split(' ').map(Number) to convert a line of text into an array
// of numbers.
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Use nested loops for all operations (no external libraries).
// - Each operation must be in its own function (see scaffold below).
// - Display each matrix in a neat, aligned grid format.
// - Tip: Complete Part A first, then Parts B and C.
//

// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

/**
 * Reads an M x N matrix from the user one row at a time.
 * @param {number} rows - Number of rows.
 * @param {number} cols - Number of columns.
 * @returns {number[][]} The matrix entered by the user.
 */
function readMatrix(rows, cols) {
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        const line = readlineSync.question('Enter row ' + (i + 1) + ': ');
        const values = line.split(' ').map(Number);
        // Pad/truncate to ensure exactly `cols` values per row
        while (values.length < cols) {
            values.push(0);
        }
        matrix.push(values.slice(0, cols));
    }
    return matrix;
}

/**
 * Displays a matrix in a neat, aligned grid format.
 * @param {number[][]} matrix - The matrix to display.
 */
function printMatrix(matrix) {
    for (let i = 0; i < matrix.length; i++) {
        let rowStr = '';
        for (let j = 0; j < matrix[i].length; j++) {
            rowStr += String(matrix[i][j]).padStart(4) + ' ';
        }
        console.log(rowStr);
    }
}

// -----------------------------------------------------------------------------
// PART A — Transpose a Matrix
// -----------------------------------------------------------------------------

/**
 * Computes the transpose of a matrix (rows become columns, columns become rows).
 * @param {number[][]} matrix - The M x N input matrix.
 * @returns {number[][]} The N x M transposed matrix.
 */
function transpose(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const result = [];
    for (let j = 0; j < cols; j++) {
        result[j] = [];
        for (let i = 0; i < rows; i++) {
            result[j][i] = matrix[i][j];
        }
    }
    return result;
}

// -----------------------------------------------------------------------------
// PART B — Add Two Matrices
// -----------------------------------------------------------------------------

/**
 * Computes the element-wise sum of two matrices of the same size.
 * @param {number[][]} A - First matrix (M x N).
 * @param {number[][]} B - Second matrix (M x N).
 * @returns {number[][]} The resulting M x N matrix.
 */
function addMatrices(A, B) {
    const rows = A.length;
    const cols = A[0].length;
    const result = [];
    for (let i = 0; i < rows; i++) {
        result[i] = [];
        for (let j = 0; j < cols; j++) {
            result[i][j] = A[i][j] + B[i][j];
        }
    }
    return result;
}

// -----------------------------------------------------------------------------
// PART C — Multiply Two Matrices
// -----------------------------------------------------------------------------

/**
 * Computes the matrix product A x B.
 * @param {number[][]} A - Matrix of size M x N.
 * @param {number[][]} B - Matrix of size N x P.
 * @returns {number[][]} The resulting M x P matrix.
 */
function multiplyMatrices(A, B) {
    const rowsA = A.length;
    const colsA = A[0].length; // must equal rowsB
    const colsB = B[0].length;
    const result = [];
    for (let i = 0; i < rowsA; i++) {
        result[i] = [];
        for (let j = 0; j < colsB; j++) {
            let sum = 0;
            for (let k = 0; k < colsA; k++) {
                sum += A[i][k] * B[k][j];
            }
            result[i][j] = sum;
        }
    }
    return result;
}

/**
 * Main program: runs Parts A, B and C of the assignment.
 */
function main() {
    // ------------------------------------------------------------------
    // PART A — Transpose
    // ------------------------------------------------------------------
    console.log('=== PART A: Transpose a Matrix ===');
    const rowsA = readlineSync.questionInt('Enter number of rows: ');
    const colsA = readlineSync.questionInt('Enter number of columns: ');
    const matrixA = readMatrix(rowsA, colsA);

    const transposed = transpose(matrixA);

    console.log('\nOriginal Matrix:');
    printMatrix(matrixA);
    console.log('\nTransposed Matrix:');
    printMatrix(transposed);

    // ------------------------------------------------------------------
    // PART B — Add Two Matrices
    // ------------------------------------------------------------------
    console.log('\n=== PART B: Add Two Matrices ===');
    const rowsB = readlineSync.questionInt('Enter number of rows: ');
    const colsB = readlineSync.questionInt('Enter number of columns: ');
    console.log('Enter the first matrix:');
    const matrix1 = readMatrix(rowsB, colsB);
    console.log('Enter the second matrix:');
    const matrix2 = readMatrix(rowsB, colsB);

    const sumMatrix = addMatrices(matrix1, matrix2);

    console.log('\nMatrix 1:');
    printMatrix(matrix1);
    console.log('\nMatrix 2:');
    printMatrix(matrix2);
    console.log('\nSum Matrix:');
    printMatrix(sumMatrix);

    // ------------------------------------------------------------------
    // PART C — Multiply Two Matrices
    // ------------------------------------------------------------------
    console.log('\n=== PART C: Multiply Two Matrices ===');
    const m = readlineSync.questionInt('Enter number of rows of matrix A: ');
    const n = readlineSync.questionInt('Enter number of columns of matrix A (and rows of matrix B): ');
    const p = readlineSync.questionInt('Enter number of columns of matrix B: ');

    console.log('Enter matrix A:');
    const matrixA2 = readMatrix(m, n);
    console.log('Enter matrix B:');
    const matrixB2 = readMatrix(n, p);

    const productMatrix = multiplyMatrices(matrixA2, matrixB2);

    console.log('\nMatrix A:');
    printMatrix(matrixA2);
    console.log('\nMatrix B:');
    printMatrix(matrixB2);
    console.log('\nProduct Matrix (A x B):');
    printMatrix(productMatrix);
}

// Run the program
main();
