import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Tasks() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const storedUser = localStorage.getItem("user");
  const user =
    storedUser && storedUser !== "undefined"
      ? JSON.parse(storedUser)
      : null;

  const [todos, setTodos] = useState([]);
  const [todo, setTodo] = useState("");
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] =
    useState(localStorage.getItem("theme") === "dark");

  // Dark mode
  useEffect(() => {
    if (darkMode) document.body.classList.add("dark");
    else document.body.classList.remove("dark");

    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // Fetch Todos
  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }

    const fetchTodos = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/todos", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();

        if (!res.ok) {
          console.log("Fetch failed");
          return;
        }

        const formatted = data.map((t) => ({
          ...t,
          id: t.id,
          completed: t.completed ?? false,
        }));

        setTodos(formatted);
      } catch (err) {
        console.error("Fetch error:", err);
      }

      setLoading(false);
    };

    fetchTodos();
  }, [token, navigate]);

  // Add Todo
  const addTodo = async () => {
    if (!todo.trim()) return;

    try {
      const res = await fetch("http://localhost:5000/api/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title: todo }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.log("Add failed");
        return;
      }

      setTodos((prev) => [
        {  ...data, id: data.id , completed: data.completed ?? false },
        ...prev,
      ]);

      setTodo("");
    } catch (err) {
      console.error("Add error:", err);
    }
  };

  // ✅ FIXED Toggle Complete
  const toggleComplete = async (id, currentCompleted) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/todos/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ completed: !currentCompleted }),
        }
      );

      const updatedTodo = await res.json();

      if (!res.ok) {
        console.log("Update failed");
        return;
      }

      // Update using backend response (safe way)
      setTodos((prev) =>
        prev.map((t) =>
          t.id === id
            ? { ...updatedTodo, id: updatedTodo._id }
            : t
        )
      );
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/todos/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) {
        console.log("Delete failed");
        return;
      }

      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  if (loading) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-3 col-12">
          <Sidebar
            darkMode={darkMode}
            toggleDark={() => setDarkMode(!darkMode)}
            handleLogout={handleLogout}
          />
        </div>

        <div className="col-md-9 col-12 p-4">
          <Navbar user={user} hideWelcome={true} />

          <div className="card mb-3 shadow-sm p-3">
            <div className="d-flex">
              <input
                type="text"
                className="form-control me-2"
                placeholder="Enter new task..."
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
              />
              <button className="btn btn-primary" onClick={addTodo}>
                Add
              </button>
            </div>
          </div>

          <div className="card shadow-sm">
            <ul className="list-group list-group-flush">
              {todos.length === 0 ? (
                <li className="list-group-item text-center">
                  No tasks yet...
                </li>
              ) : (
                todos.map((t) => (
                  <li
                    key={t.id}
                    className={`list-group-item d-flex justify-content-between align-items-center ${
                      t.completed ? "list-group-item-success" : ""
                    }`}
                  >
                    <div>
                      <input
                        type="checkbox"
                        className="me-2"
                        checked={t.completed}
                        onChange={() =>
                          toggleComplete(t.id, t.completed)
                        }
                      />
                      {t.title}
                    </div>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => deleteTodo(t.id)}
                    >
                      ❌
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}