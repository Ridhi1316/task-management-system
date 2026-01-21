import { useEffect, useState } from "react";
import api from "../api/axios";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);


  const fetchTasks = async (url = "tasks/") => {
    const res = await api.get(url);

    let newTasks = [];

    if (Array.isArray(res.data)) {
      newTasks = res.data;
      setNextPage(null);
      setPrevPage(null);
    } else {
      newTasks = res.data.results || [];
      setNextPage(res.data.next);
      setPrevPage(res.data.previous);
    }

    const uniqueTasks = Array.from(
      new Map(newTasks.map(task => [task.id, task])).values()
    );

    setTasks(uniqueTasks);
  };


  useEffect(() => {
    fetchTasks();
  }, []);

  // CREATE or UPDATE
  const handleSubmit = async (taskData) => {
    if (editingTask) {
      await api.put(`tasks/${editingTask.id}/`, taskData);
      setEditingTask(null);
    } else {
      await api.post("tasks/", taskData);
    }
    fetchTasks();
  };

  // DELETE
  const handleDelete = async (id) => {
    await api.delete(`tasks/${id}/`);
    fetchTasks();
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <h1>Your Tasks</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Task Form */}
      <TaskForm
        onSubmit={handleSubmit}
        existingTask={editingTask}
      />

      {/* Task List */}
      <TaskList
        tasks={tasks}
        onDelete={handleDelete}
        onEdit={setEditingTask}
      />

      {/* Pagination Buttons */}
      <div className="pagination">
        {prevPage && (
          <button onClick={() => fetchTasks(prevPage)}>
            Previous
          </button>
        )}

        {nextPage && (
          <button onClick={() => fetchTasks(nextPage)}>
            Next
          </button>
        )}
      </div>

    </div>
  );
};

export default Dashboard;
