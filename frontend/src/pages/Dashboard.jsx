import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import TaskSection from "../components/TaskSection";
import NoteSection from "../components/NoteSection";

const emptyTaskForm = {
  id: "",
  title: "",
  description: "",
  status: "pending",
  dueDate: "",
};

const emptyNoteForm = {
  id: "",
  title: "",
  content: "",
};

function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [taskForm, setTaskForm] = useState(emptyTaskForm);
  const [noteForm, setNoteForm] = useState(emptyNoteForm);
  const [taskSearch, setTaskSearch] = useState("");
  const [noteSearch, setNoteSearch] = useState("");
  const [taskStatusFilter, setTaskStatusFilter] = useState("all");
  const [taskLoading, setTaskLoading] = useState(false);
  const [noteLoading, setNoteLoading] = useState(false);
  const [taskError, setTaskError] = useState("");
  const [noteError, setNoteError] = useState("");
  const [taskSuccess, setTaskSuccess] = useState("");
  const [noteSuccess, setNoteSuccess] = useState("");
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    fetchTasks();
  }, [taskSearch, taskStatusFilter]);

  useEffect(() => {
    fetchNotes();
  }, [noteSearch]);

  const fetchTasks = async () => {
    setTaskLoading(true);
    try {
      const response = await api.get("/tasks", {
        params: {
          search: taskSearch,
          status: taskStatusFilter,
        },
      });
      setTasks(response.data);
    } catch (error) {
      handleUnauthorized(error);
      setTaskError(error.response?.data?.message || "Failed to fetch tasks.");
    } finally {
      setTaskLoading(false);
    }
  };

  const fetchNotes = async () => {
    setNoteLoading(true);
    try {
      const response = await api.get("/notes", {
        params: {
          search: noteSearch,
        },
      });
      setNotes(response.data);
    } catch (error) {
      handleUnauthorized(error);
      setNoteError(error.response?.data?.message || "Failed to fetch notes.");
    } finally {
      setNoteLoading(false);
    }
  };

  const handleUnauthorized = (error) => {
    if (error.response?.status === 401) {
      logout();
      navigate("/login");
    }
  };

  const clearTaskMessages = () => {
    setTaskError("");
    setTaskSuccess("");
  };

  const clearNoteMessages = () => {
    setNoteError("");
    setNoteSuccess("");
  };

  const handleTaskSubmit = async (event) => {
    event.preventDefault();
    clearTaskMessages();

    try {
      if (taskForm.id) {
        await api.put(`/tasks/${taskForm.id}`, taskForm);
        setTaskSuccess("Task updated successfully.");
      } else {
        await api.post("/tasks", taskForm);
        setTaskSuccess("Task created successfully.");
      }

      setTaskForm(emptyTaskForm);
      fetchTasks();
    } catch (error) {
      handleUnauthorized(error);
      setTaskError(error.response?.data?.message || "Failed to save task.");
    }
  };

  const handleTaskEdit = (task) => {
    clearTaskMessages();
    setTaskForm({
      id: task._id,
      title: task.title,
      description: task.description || "",
      status: task.status,
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleTaskDelete = async (id) => {
    clearTaskMessages();

    try {
      await api.delete(`/tasks/${id}`);
      setTaskSuccess("Task deleted successfully.");
      fetchTasks();
    } catch (error) {
      handleUnauthorized(error);
      setTaskError(error.response?.data?.message || "Failed to delete task.");
    }
  };

  const handleNoteSubmit = async (event) => {
    event.preventDefault();
    clearNoteMessages();

    try {
      if (noteForm.id) {
        await api.put(`/notes/${noteForm.id}`, noteForm);
        setNoteSuccess("Note updated successfully.");
      } else {
        await api.post("/notes", noteForm);
        setNoteSuccess("Note created successfully.");
      }

      setNoteForm(emptyNoteForm);
      fetchNotes();
    } catch (error) {
      handleUnauthorized(error);
      setNoteError(error.response?.data?.message || "Failed to save note.");
    }
  };

  const handleNoteEdit = (note) => {
    clearNoteMessages();
    setNoteForm({
      id: note._id,
      title: note.title,
      content: note.content,
    });
  };

  const handleNoteDelete = async (id) => {
    clearNoteMessages();

    try {
      await api.delete(`/notes/${id}`);
      setNoteSuccess("Note deleted successfully.");
      fetchNotes();
    } catch (error) {
      handleUnauthorized(error);
      setNoteError(error.response?.data?.message || "Failed to delete note.");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <header className="topbar">
        <div className="topbar-copy">
          <p className="badge">Productive and simple</p>
          <h1>Hi, {user?.name || "User"}</h1>
          <p className="topbar-text">Manage your tasks and notes from one dashboard.</p>
        </div>
        <div className="topbar-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setDarkMode((current) => !current)}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
          <button type="button" className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-grid">
        <TaskSection
          tasks={tasks}
          loading={taskLoading}
          taskForm={taskForm}
          setTaskForm={setTaskForm}
          taskError={taskError}
          taskSuccess={taskSuccess}
          taskSearch={taskSearch}
          setTaskSearch={setTaskSearch}
          taskStatusFilter={taskStatusFilter}
          setTaskStatusFilter={setTaskStatusFilter}
          onTaskSubmit={handleTaskSubmit}
          onTaskEdit={handleTaskEdit}
          onTaskDelete={handleTaskDelete}
          onTaskCancelEdit={() => setTaskForm(emptyTaskForm)}
        />

        <NoteSection
          notes={notes}
          loading={noteLoading}
          noteForm={noteForm}
          setNoteForm={setNoteForm}
          noteError={noteError}
          noteSuccess={noteSuccess}
          noteSearch={noteSearch}
          setNoteSearch={setNoteSearch}
          onNoteSubmit={handleNoteSubmit}
          onNoteEdit={handleNoteEdit}
          onNoteDelete={handleNoteDelete}
          onNoteCancelEdit={() => setNoteForm(emptyNoteForm)}
        />
      </main>
    </div>
  );
}

export default Dashboard;
