// Member 4 - Update feature
// Functions (names fixed by the frontend contract): startEdit(id), updateStudent(id, data)
// Depends on: apiRequest (api.js), students + renderTable (read.js), resetForm (create.js)

const updateForm = document.getElementById("student-form");
const updateIdInput = document.getElementById("student-id");
const updateNameInput = document.getElementById("name");
const updateCourseInput = document.getElementById("course");
const updateYearInput = document.getElementById("year");
const updateSaveBtn = document.getElementById("save-btn");
const updateCancelBtn = document.getElementById("cancel-btn");

// Put the form back into "Add" mode (clear id, restore button, hide Cancel).
function exitEditMode() {
  updateForm.reset();
  updateIdInput.value = "";
  updateSaveBtn.textContent = "Add Student";
  updateCancelBtn.hidden = true;
}

// Load a student into the form and switch to "Update" mode.
function startEdit(id) {
  const student = students.find((s) => Number(s.id) === Number(id));
  if (!student) {
    alert("Student not found. Please refresh the page.");
    return;
  }

  // Open the modal first (it clears the form), then fill in the data
  if (typeof openStudentModal === "function") openStudentModal();

  updateIdInput.value = student.id;
  updateNameInput.value = student.name;
  updateCourseInput.value = student.course;
  updateYearInput.value = student.year_level;

  document.getElementById("modal-title").textContent = "Edit Student";
  updateSaveBtn.textContent = "Update Student";
  updateCancelBtn.hidden = false;

  updateNameInput.focus();
}

// Send the changes to the server, then reset the form and reload the table.
async function updateStudent(id, data) {
  const payload = {
    id: Number(id),
    name: String(data.name ?? "").trim(),
    course: String(data.course ?? "").trim(),
    year_level: Number(data.year_level),
  };

  updateSaveBtn.disabled = true; // prevent double submit
  try {
    const result = await apiRequest("update.php", "PUT", payload);

    if (!result.success) {
      alert(result.message || "Update failed.");
      return result;
    }

    if (typeof resetForm === "function") resetForm(); // Member 2's helper
    exitEditMode();
    if (typeof closeStudentModal === "function") closeStudentModal();
    await renderTable();
    return result;
  } catch (error) {
    alert("Could not reach the server. Please try again.");
    console.error(error);
  } finally {
    updateSaveBtn.disabled = false;
  }
}

// Cancel button: leave edit mode without saving.
updateCancelBtn.addEventListener("click", () => {
  if (typeof resetForm === "function") resetForm();
  exitEditMode();
});