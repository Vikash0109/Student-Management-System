import { useMemo, useState } from "react";
import {
  addStudent,
  deleteStudent,
  updateStudent,
} from "../services/studentService";

function StudentManager({ students, onChanged, notify }) {
  const [form, setForm] = useState({ name: "", className: "" });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const filteredStudents = useMemo(() => {
    if (!search.trim()) return students;
    const q = search.toLowerCase();
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(q) || s.className.toLowerCase().includes(q)
    );
  }, [students, search]);

  const resetForm = () => {
    setForm({ name: "", className: "" });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingId) {
        await updateStudent(editingId, form);
        notify({ type: "success", text: "Student updated" });
      } else {
        await addStudent(form);
        notify({ type: "success", text: "Student added" });
      }
      resetForm();
      await onChanged();
    } catch (error) {
      notify({
        type: "error",
        text: error.response?.data?.message || "Student action failed",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (student) => {
    setEditingId(student._id);
    setForm({ name: student.name, className: student.className });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;

    setLoading(true);
    try {
      await deleteStudent(id);
      notify({ type: "success", text: "Student deleted" });
      await onChanged();
    } catch (error) {
      notify({
        type: "error",
        text: error.response?.data?.message || "Delete failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card">
      <div className="section-head">
        <h3>Student Management</h3>
        <p className="muted">Register, update, and quickly find students</p>
      </div>
      <form onSubmit={handleSubmit} className="form-grid">
        <label>Name</label>
        <input
          value={form.name}
          onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          required
        />

        <label>Class</label>
        <input
          value={form.className}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, className: e.target.value }))
          }
          required
        />

        <div className="row-gap">
          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : editingId ? "Update Student" : "Add Student"}
          </button>
          {editingId && (
            <button type="button" className="ghost" onClick={resetForm}>
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <input
        className="search"
        placeholder="Search by name or class"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Class</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.className}</td>
                <td className="actions">
                  <button
                    type="button"
                    className="small"
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="small danger"
                    onClick={() => handleDelete(student._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="3" className="empty">
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default StudentManager;
