// TODO: Member 5 - Delete feature (deleteStudent)
// Member 5: Delete feature
async function deleteStudent(id) {
  if (!confirm("Delete this student?")) return;

  try {
    const result = await apiRequest("delete.php", "DELETE", { id });

    if (!result.success) {
      alert(result.message || "Could not delete the student.");
      return;
    }

    renderTable();
  } catch (error) {
    alert("Something went wrong. Please try again.");
  }
}