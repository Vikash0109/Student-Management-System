import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentManager from "../components/StudentManager";
import TaskManager from "../components/TaskManager";
import { getStudents } from "../services/studentService";
import { getTasks } from "../services/taskService";

function DashboardPage() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: "", text: "" });
  const completedTasks = tasks.filter((task) => task.status === "completed").length;
  const pendingTasks = tasks.length - completedTasks;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const refreshData = async () => {
    setLoading(true);
    try {
      const [studentData, taskData] = await Promise.all([getStudents(), getTasks()]);
      setStudents(studentData);
      setTasks(taskData);
    } catch (error) {
      if (error.response?.status === 401) {
        handleLogout();
      } else {
        setMessage({ type: "error", text: "Failed to load dashboard data" });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  return (
    <div className="dashboard-page">
      <div className="dashboard-glow dashboard-glow-a" aria-hidden="true" />
      <div className="dashboard-glow dashboard-glow-b" aria-hidden="true" />
      <header className="topbar">
        <div className="topbar-title">
          <p className="eyebrow">Overview</p>
          <h2>Admin Dashboard</h2>
          <p className="muted">Manage students, classes, and assignments in one place</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <section className="stats-grid">
        <article className="stat-card">
          <p>Total Students</p>
          <h3>{students.length}</h3>
        </article>
        <article className="stat-card">
          <p>Total Tasks</p>
          <h3>{tasks.length}</h3>
        </article>
        <article className="stat-card">
          <p>Pending Tasks</p>
          <h3>{pendingTasks}</h3>
        </article>
        <article className="stat-card">
          <p>Completed Tasks</p>
          <h3>{completedTasks}</h3>
        </article>
      </section>

      {message.text && <div className={`alert ${message.type}`}>{message.text}</div>}

      {loading ? (
        <div className="loading">Loading dashboard...</div>
      ) : (
        <div className="grid-two">
          <StudentManager
            students={students}
            onChanged={refreshData}
            notify={setMessage}
          />
          <TaskManager
            tasks={tasks}
            students={students}
            onChanged={refreshData}
            notify={setMessage}
          />
        </div>
      )}
    </div>
  );
}

export default DashboardPage;
