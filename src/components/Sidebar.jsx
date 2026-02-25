import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaClipboardList,
  FaMoon,
  FaSun,
  FaSignOutAlt,
} from "react-icons/fa";

export default function Sidebar({ darkMode, toggleDark, handleLogout }) {
  return (
    <div
      className={`sidebar d-flex flex-column p-3 ${
        darkMode ? "bg-dark text-light" : "bg-light text-dark"
      }`}
      style={{ minHeight: "100vh" }}
    >
      <h4 className="mb-4">My Dashboard</h4>

      {/* Dark Mode */}
      <button
        className={`btn mb-2 ${darkMode ? "btn-light" : "btn-dark"}`}
        onClick={toggleDark}
      >
        {darkMode ? (
          <>
            <FaSun className="me-2" /> Light
          </>
        ) : (
          <>
            <FaMoon className="me-2" /> Dark
          </>
        )}
      </button>

      {/* Logout */}
      <button className="btn btn-danger mb-3" onClick={handleLogout}>
        <FaSignOutAlt className="me-2" /> Logout
      </button>

      <hr />

      <ul className="nav nav-pills flex-column">
        {/* Dashboard */}
        <li className="nav-item mb-2">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `nav-link d-flex align-items-center ${
                isActive ? "active bg-primary text-white" : ""
              }`
            }
            end
          >
            <FaTachometerAlt className="me-2" />
            Dashboard
          </NavLink>
        </li>

        {/* Tasks */}
        <li className="nav-item mb-2">
          <NavLink
            to="/dashboard/tasks"
            className={({ isActive }) =>
              `nav-link d-flex align-items-center ${
                isActive ? "active bg-primary text-white" : ""
              }`
            }
          >
            <FaClipboardList className="me-2" />
            Todos
          </NavLink>
        </li>
      </ul>
    </div>
  );
}
