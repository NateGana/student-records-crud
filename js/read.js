// John Isidore S. Granada: Read feature
// Displays and searches student records.

let students = [];      // latest list returned by api/read.php
let latestRequest = 0;  // used to ignore out-of-date responses while typing

const tableBody = document.querySelector('#student-table tbody');
const searchInput = document.getElementById('search');

// Replace the table body with one full-width message row.
function showMessage(text) {
    tableBody.replaceChildren();
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 4;
    cell.textContent = text;
    row.appendChild(cell);
    tableBody.appendChild(row);
}

// Build a <td> with plain text (textContent, never innerHTML).
function makeCell(text) {
    const cell = document.createElement('td');
    cell.textContent = text;
    return cell;
}

// Update the "Total Students" and "Available Courses" counters.
function updateCounters(list) {
    const totalStudents = document.getElementById('total-students');
    const totalCourses = document.getElementById('total-courses');
    if (!totalStudents || !totalCourses) return;

    const uniqueCourses = new Set(
        list.map(function (s) { return String(s.course).trim().toUpperCase(); })
    );
    totalStudents.textContent = list.length;
    totalCourses.textContent = uniqueCourses.size;
}

// Load students from the server and draw the table.
// Other members can call renderTable() after create/update/delete;
// with no argument it keeps whatever is currently in the search box.
async function renderTable(search) {
    if (search === undefined) search = searchInput.value;
    search = String(search).trim();

    // Show a loading message the first time, while the list is still empty.
    if (students.length === 0) showMessage('Loading...');
    const requestId = ++latestRequest;
    const endpoint = search ? 'read.php?search=' + encodeURIComponent(search) : 'read.php';
    const result = await apiRequest(endpoint, 'GET');

    // A newer search was started while waiting, so drop this old response.
    if (requestId !== latestRequest) return;

    if (!result.success) {
        students = [];
        showMessage(result.message || 'Could not load student records.');
        return;
    }

    students = result.data;

    // Counters show the full list, so only update them when not searching.
    if (!search) updateCounters(students);

    tableBody.replaceChildren();

    if (students.length === 0) {
        showMessage(search ? 'No matching records found' : 'No records yet');
        return;
    }

    students.forEach(function (student) {
        const row = document.createElement('tr');
        row.appendChild(makeCell(student.name));
        row.appendChild(makeCell(student.course));
        row.appendChild(makeCell(student.year_level));

        const actions = document.createElement('td');

        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'edit-btn';
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', function () { startEdit(student.id); });

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', function () { deleteStudent(student.id); });

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);
        row.appendChild(actions);
        tableBody.appendChild(row);
    });
}

// Search as the user types (short delay so we don't call the server on every key).
let searchTimer;
searchInput.addEventListener('input', function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () { renderTable(searchInput.value); }, 250);
});

// Show all records when the page loads.
renderTable();