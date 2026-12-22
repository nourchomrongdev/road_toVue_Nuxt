const fruits = ["Apple", "Banana", "Orange"];

const [first, second, third] = fruits;

console.log(first);
console.log(second);
console.log(third);

const students = [
    {
        id: 1,
        name: "John",
        age: 20,
        major: "IT",
        score: 85
    },
    {
        id: 2,
        name: "David",
        age: 22,
        major: "Computer Science",
        score: 95
    },
    {
        id: 3,
        name: "Peter",
        age: 21,
        major: "Software Engineering",
        score: 65
    }
];

// 1. Display all students
console.log("=== All Students ===");

students.forEach(student => {
    console.log(`${student.id}. ${student.name} - ${student.score}`);
});

// 2. Find a student
const selectedStudent = students.find(student => student.id === 2);

console.log("\n=== Selected Student ===");
console.log(selectedStudent);

// 3. Filter students who passed
const passedStudents = students.filter(student => student.score >= 70);

console.log("\n=== Passed Students ===");
console.log(passedStudents);

// 4. Get all student names
const studentNames = students.map(student => student.name);

console.log("\n=== Student Names ===");
console.log(studentNames);

// 5. Add a new student
students.push({
    id: 4,
    name: "user",
    age: 22,
    major: "IT",
    score: 90
});

// 6. Destructuring
const { name, age, major } = selectedStudent;

console.log(`\nStudent: ${name}, Age: ${age}, Major: ${major}`);

// 7. Spread operator
const updatedStudent = {
    ...selectedStudent,
    score: 98
};

console.log("\n=== Updated Student ===");
console.log(updatedStudent);
