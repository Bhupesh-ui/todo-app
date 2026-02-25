import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setDarkMode(localStorage.getItem("theme") === "dark");
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg("");
    setSuccessMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", formData);
      setSuccessMsg(res.data.msg);
      setFormData({ name: "", email: "", password: "" });
      setTimeout(() => navigate("/"), 1500); // Redirect to login
    } catch (err) {
      setErrorMsg(err.response?.data?.msg || "Something went wrong");
    }
  };

  return (
    <div className={`d-flex justify-content-center align-items-center vh-100 ${darkMode ? "bg-dark text-light" : "bg-light"}`}>
      <div className={`card p-4 shadow-sm ${darkMode ? "bg-secondary text-light" : ""}`} style={{ minWidth: "350px" }}>
        <h2 className="mb-4 text-center">Signup</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
            {errorMsg && <p className="text-danger mt-1">{errorMsg}</p>}
          </div>

          <div className="mb-3">
            <label>Password:</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">Signup</button>
          {successMsg && <p className="text-success mt-2">{successMsg}</p>}
        </form>

        <p className="mt-3 text-center">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
