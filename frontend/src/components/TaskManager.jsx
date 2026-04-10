import { useState } from "react";
import { addTask, completeTask, deleteTask } from "../services/taskService";

function TaskManager({ tasks, students, onChanged, notify }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    studentId: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    try {
      await addTask(form);
      notify({ type: "success", text: "Task assigned" });
      setForm({ title: "", description: "", studentId: "" });
      await onChanged();
    } catch (error) {
      notify({
        type: "error",
        text: error.response?.data?.message || "Task assignment failed",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (id) => {
    setLoading(true);
    try {
      await completeTask(id);
      notify({ type: "success", text: "Task marked completed" });
      await onChanged();
    } catch (error) {
      notify({
        type: "error",
        text: error.response?.data?.message || "Could not complete task",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    setLoading(true);
    try {
      await deleteTask(id);
      notify({ type: "success", text: "Task deleted" });
      await onChanged();
    } catch (error) {
      notify({
        type: "error",
        text: error.response?.data?.message || "Could not delete task",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card">
      <div className="section-head">
        <h3>Task / Assignment Management</h3>
        <p className="muted">Assign homework and track completion progress</p>
      </div>
      <form onSubmit={handleSubmit} className="form-grid">
        <label>Title</label>
        <input
          value={form.title}
          onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
          required
        />

        <label>Description</label>
        <textarea
          rows="3"
          value={form.description}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, description: e.target.value }))
          }
          required
        />

        <label>Student</label>
        <select
          value={form.studentId}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, studentId: e.target.value }))
          }
          required
        >
          <option value="">Select student</option>
          {students.map((student) => (
            <option key={student._id} value={student._id}>
              {student.name} - {student.className}
            </option>
          ))}
        </select>

        <button type="submit" disabled={loading || students.length === 0}>
          {loading ? "Assigning..." : "Assign Task"}
        </button>
      </form>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Student</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task._id}>
                <td>
                  <div>{task.title}</div>
                  <small>{task.description}</small>
                </td>
                <td>
                  {task.student?.name || "Unknown"} ({task.student?.className || "N/A"})
                </td>
                <td>
                  <span className={`badge ${task.status}`}>{task.status}</span>
                </td>
                <td className="actions">
                  {task.status === "pending" && (
                    <button
                      type="button"
                      className="small"
                      onClick={() => handleComplete(task._id)}
                    >
                      Complete
                    </button>
                  )}
                  <button
                    type="button"
                    className="small danger"
                    onClick={() => handleDelete(task._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {tasks.length === 0 && (
              <tr>
                <td colSpan="4" className="empty">
                  No tasks found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default TaskManager;
