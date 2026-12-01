
const studentModal = document.getElementById('student-modal');
const deleteModal = document.getElementById('delete-modal');

const addBtn = document.getElementById('add-btn');
const closeModalBtn = document.getElementById('close-modal');
const cancelBtn = document.getElementById('cancel-btn');

const form = document.getElementById('student-form');

function openStudentModal() {
    form.reset();
    document.getElementById('student-id').value = '';

    document.getElementById('modal-title').textContent = 'Add Student';
    document.getElementById('modal-description').textContent =
        'Enter student information below.';
    document.getElementById('save-btn').textContent = 'Add Student';

    studentModal.classList.add('active');
}

function closeStudentModal() {
    studentModal.classList.remove('active');
    form.reset();
}

function openDeleteModal() {
    deleteModal.classList.add('active');
}

function closeDeleteModal() {
    deleteModal.classList.remove('active');
}

addBtn.addEventListener('click', openStudentModal);
closeModalBtn.addEventListener('click', closeStudentModal);
cancelBtn.addEventListener('click', closeStudentModal);

document.getElementById('cancel-delete')
    .addEventListener('click', closeDeleteModal);

studentModal.addEventListener('click', (e) => {
    if (e.target === studentModal) closeStudentModal();
});

deleteModal.addEventListener('click', (e) => {
    if (e.target === deleteModal) closeDeleteModal();
});
