import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useNavigate, Outlet, useLocation } from "react-router-dom";

export default function DashboardHome() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

  // ✅ Load user from localStorage and convert profileImage to full URL
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser && storedUser !== "undefined") {
        const parsed = JSON.parse(storedUser);

        // Convert relative path to full URL
        if (parsed.profileImage && !parsed.profileImage.startsWith("http")) {
          parsed.profileImage = `http://localhost:5000${parsed.profileImage}`;
        }

        // Fallback null if missing
        if (!parsed.profileImage) parsed.profileImage = null;

        return parsed;
      }
      return null;
    } catch (err) {
      console.error("Failed to parse user from localStorage:", err);
      return null;
    }
  });

  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] =
    useState(localStorage.getItem("theme") === "dark");

  // Dark Mode
  useEffect(() => {
    if (darkMode) document.body.classList.add("dark");
    else document.body.classList.remove("dark");
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  // Fetch Todos
  useEffect(() => {
    if (!token) {
      navigate("/", { replace: true });
      return;
    }

    const fetchTodos = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/todos", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to fetch todos");

        const data = await res.json();
        setTodos(data);
      } catch (err) {
        console.error(err);
        setTodos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, [token, navigate]);

  // Debug: check user
  useEffect(() => {
    console.log("USER FROM DASHBOARD:", user);
  }, [user]);

  if (loading) return <p className="text-center mt-5">Loading...</p>;

  const totalTasks = todos.length;
  const completedTasks = todos.filter((t) => t.completed).length;
  const remainingTasks = totalTasks - completedTasks;

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <div className="col-md-3 col-12">
          <Sidebar
            darkMode={darkMode}
            toggleDark={() => setDarkMode(!darkMode)}
            handleLogout={logout}
          />
        </div>

        {/* Main Content */}
        <div className="col-md-9 col-12 p-4">
          {/* ✅ Pass user to Navbar */}
          <Navbar user={user} />

          {location.pathname === "/dashboard" ? (
            <div className="row mt-4">
              <div className="col-md-4 col-12 mb-3">
                <div className="card shadow-sm text-center p-4">
                  <h5>Total Tasks</h5>
                  <h2>{totalTasks}</h2>
                </div>
              </div>

              <div className="col-md-4 col-12 mb-3">
                <div className="card shadow-sm text-center p-4">
                  <h5>Remaining Tasks</h5>
                  <h2>{remainingTasks}</h2>
                </div>
              </div>

              <div className="col-md-4 col-12 mb-3">
                <div className="card shadow-sm text-center p-4">
                  <h5>Completed Tasks</h5>
                  <h2>{completedTasks}</h2>
                </div>
              </div>
            </div>
          ) : (
            <Outlet />
          )}
        </div>
      </div>
    </div>
  );
}