const studentForm = document.getElementById("student-form");
const studentInfo = document.getElementById("student-info");

   const studentId = document.getElementById("student-id").value;
    const studentName = document.getElementById("student-name").value;
    const studentAge = document.getElementById("student-age").value;
    const studentMajor = document.getElementById("student-major").value;
    const studentScore = document.getElementById("student-score").value;


studentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const studentId = document.getElementById("student-id").value;
    const studentName = document.getElementById("student-name").value;
    const studentAge = document.getElementById("student-age").value;
    const studentMajor = document.getElementById("student-major").value;
    const studentScore = document.getElementById("student-score").value;

    // Display student information
    document.getElementById("student-id-display").textContent = `ID: ${studentId}`;
    document.getElementById("student-name-display").textContent = `Name: ${studentName}`;
    document.getElementById("student-age-display").textContent = `Age: ${studentAge}`;
    document.getElementById("student-major-display").textContent = `Major: ${studentMajor}`;
    document.getElementById("student-score-display").textContent = `Score: ${studentScore}`;

    resetForm();
});

function resetForm() {
    studentForm.reset();
    document.getElementById("student-id-display").textContent = "";
    document.getElementById("student-name-display").textContent = "";
    document.getElementById("student-age-display").textContent = "";
    document.getElementById("student-major-display").textContent = "";
    document.getElementById("student-score-display").textContent = "";
}
