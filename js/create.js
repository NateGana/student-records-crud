// Member 2 (Mikaela Denisse J. Del Rosario): Create feature
const studentForm = document.getElementById("student-form");

// Clear the form and return it to "Add" mode
function resetForm() {
  studentForm.reset();
  document.getElementById("student-id").value = "";
  document.getElementById("save-btn").textContent = "Add Student";
  document.getElementById("cancel-btn").hidden = true;
}

// Send a new student to the backend
async function addStudent(student) {
  let result;
  try {
    result = await apiRequest("create.php", "POST", student);
  } catch (error) {
    alert("Could not add the student. Please check the server.");
    return;
  }

  if (!result.success) {
    alert(result.message);
    return;
  }

  resetForm();
  renderTable();
}

// Handles both Add and Update, since they share one form
studentForm.addEventListener("submit", (event) => {
  event.preventDefault(); // do not reload the page

  const id = document.getElementById("student-id").value;
  const student = {
    name: document.getElementById("name").value.trim(),
    course: document.getElementById("course").value.trim(),
    year_level: Number(document.getElementById("year").value),
  };

  // Client-side validation (the server checks again)
  if (!student.name || !student.course) {
    alert("Name and course are required.");
    return;
  }
  if (!Number.isInteger(student.year_level) || student.year_level < 1 || student.year_level > 5) {
    alert("Year level must be from 1 to 5.");
    return;
  }

  if (id) {
    updateStudent(Number(id), student); // Member 4's function
  } else {
    addStudent(student);
  }
});