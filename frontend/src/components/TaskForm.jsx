import React, { useState, useEffect } from "react";

const TaskForm = ({ onSubmit, existingTask }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [dueDate, setDueDate] = useState("");

  // sync form when editing
  useEffect(() => {
    if (existingTask) {
      setTitle(existingTask.title);
      setDescription(existingTask.description || "");
      setStatus(existingTask.status);
      setDueDate(existingTask.due_date);
    }
  }, [existingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      title,
      description,
      status,
      due_date: dueDate,
    });

    // reset after create
    if (!existingTask) {
      setTitle("");
      setDescription("");
      setStatus("Pending");
      setDueDate("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        required
      />

      <button type="submit">
        {existingTask ? "Update Task" : "Create Task"}
      </button>
    </form>
  );
};

export default TaskForm;
