import { useState } from "react";

const initialTaskForm = {
  title: "",
  description: "",
  status: "pending",
  dueDate: "",
};

function TaskSection({
  tasks,
  loading,
  taskForm,
  setTaskForm,
  taskError,
  taskSuccess,
  taskSearch,
  setTaskSearch,
  taskStatusFilter,
  setTaskStatusFilter,
  onTaskSubmit,
  onTaskEdit,
  onTaskDelete,
  onTaskCancelEdit,
}) {
  const [expandedId, setExpandedId] = useState(null);

  const editing = Boolean(taskForm.id);

  const formatDate = (value) => {
    if (!value) return "No due date";
    return new Date(value).toLocaleDateString();
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Tasks</h2>
          <p>Add, edit, filter, and track your work.</p>
        </div>
      </div>

      <form className="simple-form" onSubmit={onTaskSubmit}>
        <div className="form-grid">
          <div className="field">
            <label>Title</label>
            <input
              type="text"
              placeholder="Enter task title"
              value={taskForm.title}
              onChange={(event) => setTaskForm({ ...taskForm, title: event.target.value })}
            />
          </div>
          <div className="field">
            <label>Status</label>
            <select
              value={taskForm.status}
              onChange={(event) => setTaskForm({ ...taskForm, status: event.target.value })}
            >
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div className="field">
            <label>Due Date</label>
            <input
              type="date"
              value={taskForm.dueDate}
              onChange={(event) => setTaskForm({ ...taskForm, dueDate: event.target.value })}
            />
          </div>
          <div className="field field-full">
            <label>Description</label>
            <textarea
              rows="3"
              placeholder="Write a short description"
              value={taskForm.description}
              onChange={(event) =>
                setTaskForm({ ...taskForm, description: event.target.value })
              }
            />
          </div>
        </div>

        {taskError ? <p className="message error">{taskError}</p> : null}
        {taskSuccess ? <p className="message success">{taskSuccess}</p> : null}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editing ? "Update Task" : "Add Task"}
          </button>
          {editing ? (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setTaskForm(initialTaskForm);
                onTaskCancelEdit();
              }}
            >
              Cancel
            </button>
          ) : null}
        </div>
      </form>

      <div className="toolbar">
        <div className="field">
          <label>Search</label>
          <input
            type="text"
            placeholder="Search tasks"
            value={taskSearch}
            onChange={(event) => setTaskSearch(event.target.value)}
          />
        </div>
        <div className="field">
          <label>Filter</label>
          <select
            value={taskStatusFilter}
            onChange={(event) => setTaskStatusFilter(event.target.value)}
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {loading ? <p className="empty-state">Loading tasks...</p> : null}
      {!loading && tasks.length === 0 ? (
        <p className="empty-state">No tasks found. Add your first task above.</p>
      ) : null}

      <div className="card-list">
        {tasks.map((task) => {
          const isExpanded = expandedId === task._id;

          return (
            <article key={task._id} className="item-card">
              <div className="item-top">
                <div>
                  <h3>{task.title}</h3>
                  <div className="meta-row">
                    <span className={`status-badge ${task.status}`}>{task.status}</span>
                    <span className="meta-text">{formatDate(task.dueDate)}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setExpandedId(isExpanded ? null : task._id)}
                >
                  {isExpanded ? "Hide" : "View"}
                </button>
              </div>

              {isExpanded ? <p className="card-text">{task.description || "No description."}</p> : null}

              <div className="card-actions">
                <button type="button" className="btn btn-secondary" onClick={() => onTaskEdit(task)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => onTaskDelete(task._id)}
                >
                  Delete
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default TaskSection;
