
import { studentinfo } from './studentdata.js';

const studentRows = document.querySelector('#student-rows');
const studentHeader = document.querySelector('#student-header');

if (!(studentRows instanceof HTMLTableSectionElement)) {
    throw new Error('Student table body was not found.');
}

if (!(studentHeader instanceof HTMLTableSectionElement)) {
    throw new Error('Student table header was not found.');
}

// Get unique subjects dynamically
function getSubjects() {
    return [
        ...new Set(
            studentinfo.flatMap(student =>
                student.subjects.map(subject => subject[0])
            )
        )
    ];
}

// Generate table header
function TableHeader() {
    const headerRow = document.createElement('tr');

    const headers = ['Name', 'Age', ...getSubjects()];

    for (const header of headers) {
        const th = document.createElement('th');

        th.className ='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider';
        th.textContent = header;
        headerRow.append(th);
    }

    return headerRow;
}

// Generate table body
function TableBody() {
    studentRows.innerHTML = '';

    if (studentinfo.length === 0) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');

        cell.colSpan = getSubjects().length + 2;
        cell.className = 'px-6 py-4 text-center text-gray-500';
        cell.textContent = 'No student records found.';

        row.append(cell);
        studentRows.append(row);

        return;
    }

    for (const student of studentinfo) {
        const row = document.createElement('tr');

        row.className = 'bg-white border-b hover:bg-gray-50';

        const name = document.createElement('td');
        name.className = 'px-6 py-4 font-medium text-gray-900';
        name.textContent = student.name;

        const age = document.createElement('td');
        age.className = 'px-6 py-4';
        age.textContent = student.age;

        row.append(name, age);

        // Match scores with dynamic subject headers
        for (const subjectName of getSubjects()) {
            const cell = document.createElement('td');

            cell.className = 'px-6 py-4';

            const subject = student.subjects.find(
                item => item[0] === subjectName
            );

            cell.textContent = subject ? subject[1] : '-';

            row.append(cell);
        }

        studentRows.append(row);
    }
}

//call functions
studentHeader.append(TableHeader());
TableBody();
