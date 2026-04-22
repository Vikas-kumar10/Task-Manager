import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem("token");

  const config = {
    headers: {
      Authorization: token
    }
  };

  //  Fetch Tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/tasks",
        config
      );
      setTasks(res.data);
    } catch (err) {
      alert(err.response?.data?.msg || "Error fetching tasks");
    }
  };

  useEffect(() => {
    if (!token) {
      window.location.href = "/";
    } else {
      fetchTasks();
    }
  }, []);

  //  Create Task
  const handleAdd = async () => {
    if (!title) return alert("Enter task title");

    try {
      await axios.post(
        "http://localhost:5000/api/tasks",
        { title },
        config
      );
      setTitle("");
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.msg || "Error adding task");
    }
  };

  //  Update Task
  const handleUpdate = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/tasks/${id}`,
        { title },
        config
      );
      setEditId(null);
      setTitle("");
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.msg || "Error updating task");
    }
  };

  //  Delete Task
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/tasks/${id}`,
        config
      );
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.msg || "Only admin can delete");
    }
  };

  // 🔓 Logout
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Add / Update */}
      <div className="bg-white p-4 rounded-xl shadow mb-6 flex gap-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task..."
          className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {editId ? (
          <button
            onClick={() => handleUpdate(editId)}
            className="bg-yellow-500 text-white px-4 rounded-lg hover:bg-yellow-600"
          >
            Update
          </button>
        ) : (
          <button
            onClick={handleAdd}
            className="bg-blue-500 text-white px-4 rounded-lg hover:bg-blue-600"
          >
            Add
          </button>
        )}
      </div>

      {/* Tasks Grid */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4">

        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks found</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold mb-2">
                {task.title}
              </h3>

              <div className="flex justify-between mt-4">
                
                {/* Edit */}
                <button
                  onClick={() => {
                    setEditId(task._id);
                    setTitle(task.title);
                  }}
                  className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
                >
                  Edit
                </button>

                {/* Delete */}
                <button
                  onClick={() => handleDelete(task._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>

              </div>
            </div>
          ))
        )}

      </div>
    </div>
  );
}