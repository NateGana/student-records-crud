const addBtn = document.getElementById('add-btn');
const studentForm = document.getElementById('student-form');
const cancelBtn = document.getElementById('cancel-btn');
const saveBtn = document.getElementById('save-btn');

addBtn.addEventListener('click', () => {
    studentForm.hidden = false;

    // Reset form for adding
    studentForm.reset();

    document.getElementById('student-id').value = '';

    saveBtn.textContent = 'Add Student';
    cancelBtn.hidden = false;
});

cancelBtn.addEventListener('click', () => {
    studentForm.hidden = true;
    studentForm.reset();

    cancelBtn.hidden = true;
});