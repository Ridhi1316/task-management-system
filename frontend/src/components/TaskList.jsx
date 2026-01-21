import React from "react";

const TaskList = ({ tasks, onDelete, onEdit }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="no-tasks">
        <p>No tasks found. Create your first task </p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task.id} className="task-card">
          <h3>{task.title}</h3>

          {task.description && <p>{task.description}</p>}

          <p>
            <b>Status:</b>{" "}
            <span className={`status ${task.status.replace(" ", "-").toLowerCase()}`}>
              {task.status}
            </span>
          </p>

          <p>
            <b>Due:</b> {task.due_date}
          </p>

          <div className="task-actions">
            <button className="edit" onClick={() => onEdit(task)}>
              Edit
            </button>

            <button className="delete" onClick={() => onDelete(task.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
