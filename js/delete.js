// TODO: Member 5 - Delete feature (deleteStudent)
// Member 5: Delete feature
async function deleteStudent(id) {
  if (!confirm("Want to Delete this student?")) return;

  try {
    const result = await apiRequest("delete.php", "DELETE", { id });

    if (!result.success) {
      alert(result.message || "Couldn't delete the student.");
      return;
    }

    renderTable();
  } catch (error) {
    alert("Something went wrong. Please try again.");
  }
}