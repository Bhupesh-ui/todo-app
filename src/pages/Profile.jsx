import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaPen } from "react-icons/fa";

export default function Profile() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [profilePic, setProfilePic] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) {
        navigate("/", { replace: true });
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to fetch profile");

        const data = await res.json();
        setUser(data);
        setName(data.name);
        setEmail(data.email);
        setProfilePic(data.profile_pic ? `http://localhost:5000${data.profile_pic}` : null);
      } catch (err) {
        console.error(err);
        alert("Error fetching profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate, token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePic(URL.createObjectURL(file)); // Preview only
    }
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      if (fileInputRef.current.files[0]) {
        formData.append("profile_pic", fileInputRef.current.files[0]);
      }

      const res = await fetch("http://localhost:5000/api/users/me", {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to update profile");

      const updated = await res.json();
      setUser(updated);
      setProfilePic(updated.profile_pic ? `http://localhost:5000${updated.profile_pic}` : null);
      localStorage.setItem("user", JSON.stringify(updated));

      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    }
  };

  if (loading) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="container mt-5">
      <div
        className="card mx-auto shadow-lg p-4 text-center"
        style={{ maxWidth: "400px", borderRadius: "15px" }}
      >
        <h3 className="mb-4">My Profile</h3>

        {/* Profile Image Section */}
        <div className="mb-4 position-relative d-inline-block">
          <div
            onClick={() => fileInputRef.current.click()}
            style={{
              width: "120px",
              height: "120px",
              margin: "0 auto",
              borderRadius: "50%",
              overflow: "hidden",
              cursor: "pointer",
              border: "3px solid #007bff",
            }}
          >
            <img
              src={profilePic || "https://via.placeholder.com/120"}
              alt="Profile"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>

          <div
            onClick={() => fileInputRef.current.click()}
            style={{
              position: "absolute",
              bottom: "10px",
              right: "110px",
              transform: "translateX(50%)",
              backgroundColor: "#007bff",
              width: "35px",
              height: "35px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              cursor: "pointer",
              border: "2px solid white",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
            }}
          >
            <FaPen size={14} />
          </div>

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleProfilePicChange}
          />
        </div>

        {/* Name */}
        <div className="mb-3 text-start">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Email */}
        <div className="mb-4 text-start">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button className="btn btn-primary w-100 mb-2" onClick={handleSave}>
          Save Changes
        </button>

        <button className="btn btn-outline-danger w-100" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}