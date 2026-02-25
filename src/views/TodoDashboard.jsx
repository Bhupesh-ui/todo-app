import { useState, useEffect } from "react";

export default function TodoDashboard() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  // Load todos from backend
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/todos");
      const data = await res.json();
      setTodos(data);
    } catch (error) {
      console.error("Failed to fetch todos:", error);
    }
  };

  const handleAdd = async () => {
    if (!input.trim()) return;
    try {
      await fetch("http://localhost:5000/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });
      setInput("");
      fetchTodos();
    } catch (error) {
      console.error("Failed to add todo:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/todos/${id}`, { method: "DELETE" });
      fetchTodos();
    } catch (error) {
      console.error("Failed to delete todo:", error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div className="container-fluid">
      <h1 className="h3 mb-4 text-gray-800">My Todo List</h1>

      <div className="card shadow mb-4">
        <div className="card-header py-3">
          <h6 className="m-0 font-weight-bold text-primary">Todos</h6>
        </div>
        <div className="card-body">
          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Add new todo..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <button className="btn btn-primary" onClick={handleAdd}>
              Add
            </button>
          </div>

          {todos.length === 0 ? (
            <p className="text-center text-muted">No todos yet. Add your first one!</p>
          ) : (
            <ul className="list-group">
              {todos.map((todo) => (
                <li
                  key={todo._id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  {todo.text}
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(todo._id)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
