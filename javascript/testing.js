// 1. Variables and data types
// Create variables for your name, age, and student status. Print their data types using typeof.

let name = "John Doe";
let age = 22;
let isStudent = true;

console.log(`Name: ${name}, Type: ${typeof name}`);
console.log(`Age: ${age}, Type: ${typeof age}`);
console.log(`Is Student: ${isStudent}, Type: ${typeof isStudent}`);


// 2. Functions
function scoreGrade(score) {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else {
        return "Failed";
    }
}
console.log(scoreGrade(85)); // Example usage

//3. 
// Even numbers first
for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        console.log(`Even Number: ${i}`);
    }
}

// Odd numbers afterward
for (let i = 1; i <= 100; i++) {
    if (i % 2 !== 0) {
        console.log(`Odd Number: ${i}`);
    }
}

// 4. 
let i = 10;
while ( i <= 1) {
    console.log(i);
    i--;
}
