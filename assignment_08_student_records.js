// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 8
// =============================================================================
//
// TASK: Student Record Management System
//
// Build a console-based program that stores and manages student information.
// Each student is represented as a JavaScript object containing:
//
//   - name   : the student's full name  (string)
//   - id     : a unique student ID number (number, e.g. 20240001)
//   - scores : an array of scores from multiple assessments (e.g. [75, 88, 90])
//
// Example object:
//   { name: "Alice Mensah", id: 20240001, scores: [78, 85, 90] }
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_08_student_records.js
//
// -----------------------------------------------------------------------------
// FEATURES YOUR PROGRAM MUST SUPPORT
// -----------------------------------------------------------------------------
//
//   1. Add a Student
//      - Ask the user to enter the student's name and ID.
//      - Ask how many scores to enter, then collect each score one by one.
//      - Save the student object and confirm it was added.
//
//   2. Display All Students
//      - Print a formatted table showing every student's:
//          Name, ID, individual scores, and their average score.
//      - If no students have been added yet, print a message saying so.
//
//   3. Calculate Average Score for a Specific Student
//      - Ask the user to enter a student ID.
//      - Find the student and print their average score.
//      - If the ID is not found, print an error message.
//
//   4. Quit
//
// -----------------------------------------------------------------------------
// HOW THE MENU SHOULD LOOK
// -----------------------------------------------------------------------------
//
//   ================================
//      STUDENT RECORD SYSTEM MENU
//   ================================
//   1. Add student
//   2. Display all students
//   3. Calculate average score
//   4. Quit
//   Enter your choice (1-4):
//
// -----------------------------------------------------------------------------
// EXPECTED INTERACTION EXAMPLE
// -----------------------------------------------------------------------------
//
//   Enter your choice (1-4): 1
//   Student name: Alice Mensah
//   Student ID: 20240001
//   How many scores? 3
//   Enter score 1: 78
//   Enter score 2: 85
//   Enter score 3: 90
//   Student "Alice Mensah" added successfully.
//
//   Enter your choice (1-4): 3
//   Enter student ID: 20240001
//   Alice Mensah's average score: 84.33
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Store all student records in an array of objects.
// - Average scores must be displayed to 2 decimal places (use .toFixed(2)).
// - Each feature MUST be in its own function (see scaffold below).
// - Handle invalid menu choices and missing student IDs gracefully.
//

// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

// -----------------------------------------------------------------------------
// The array that stores all the student records.
// -----------------------------------------------------------------------------
let students = [];

// -----------------------------------------------------------------------------
// Feature 1 — Add a Student
// - Asks the user to enter the student's name and ID.
// - Asks how many scores to enter, then collects each score one by one.
// - Saves the student object and confirms it was added.
// -----------------------------------------------------------------------------
function addStudent() {
    const name = readlineSync.question('Student name: ');
    const id = readlineSync.questionInt('Student ID: ');

    const numScores = readlineSync.questionInt('How many scores? ');
    const scores = [];
    for (let i = 0; i < numScores; i++) {
        const score = readlineSync.questionInt('Enter score ' + (i + 1) + ': ');
        scores.push(score);
    }

    students.push({ name, id, scores });
    console.log('Student "' + name + '" added successfully.');
}

// -----------------------------------------------------------------------------
// Feature 2 — Display All Students
// - Prints a formatted table showing every student's Name, ID, individual
//   scores, and their average score.
// - If no students have been added yet, prints a message saying so.
// -----------------------------------------------------------------------------
function displayAllStudents() {
    if (students.length === 0) {
        console.log('No students have been added yet.');
        return;
    }

    console.log('Name'.padEnd(20) + 'ID'.padEnd(12) + 'Scores' + '    Average');
    console.log('----------------------------------------------------------------');

    for (let i = 0; i < students.length; i++) {
        const student = students[i];
        const avg = averageScore(student.scores);
        console.log(
            student.name.padEnd(20) +
            student.id.toString().padEnd(12) +
            JSON.stringify(student.scores).padEnd(18) +
            avg.toFixed(2)
        );
    }
}

// -----------------------------------------------------------------------------
// Helper — Calculate the average of a scores array
// - Returns the average as a number (0 if the array is empty).
// -----------------------------------------------------------------------------
function averageScore(scores) {
    if (scores.length === 0) {
        return 0;
    }
    let sum = 0;
    for (let i = 0; i < scores.length; i++) {
        sum += scores[i];
    }
    return sum / scores.length;
}

// -----------------------------------------------------------------------------
// Feature 3 — Calculate Average Score for a Specific Student
// - Asks the user to enter a student ID.
// - Finds the student and prints their average score.
// - If the ID is not found, prints an error message.
// -----------------------------------------------------------------------------
function calculateAverage() {
    const id = readlineSync.questionInt('Enter student ID: ');

    let found = null;
    for (let i = 0; i < students.length; i++) {
        if (students[i].id === id) {
            found = students[i];
            break;
        }
    }

    if (found === null) {
        console.log('Error: No student found with ID ' + id + '.');
        return;
    }

    const avg = averageScore(found.scores);
    console.log(found.name + "'s average score: " + avg.toFixed(2));
}

// -----------------------------------------------------------------------------
// Menu display helper
// - Prints the menu and returns the user's choice.
// -----------------------------------------------------------------------------
function showMenu() {
    console.log('================================');
    console.log('   STUDENT RECORD SYSTEM MENU');
    console.log('================================');
    console.log('1. Add student');
    console.log('2. Display all students');
    console.log('3. Calculate average score');
    console.log('4. Quit');
    return readlineSync.questionInt('Enter your choice (1-4): ');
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
                addStudent();
                break;
            case 2:
                displayAllStudents();
                break;
            case 3:
                calculateAverage();
                break;
            case 4:
                console.log('Goodbye!');
                break;
            default:
                console.log('Error: Invalid choice. Please enter a number between 1 and 4.');
        }

        console.log(''); // blank line for readability between menu iterations

    } while (choice !== 4);
}

// Run the program
main();
