import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ user, hideWelcome }) {
  const navigate = useNavigate();

  const goToProfile = () => {
    navigate("/dashboard/profile");
  };

  const profileImage = user?.profileImage
    ? user.profileImage
    : "https://via.placeholder.com/40";

  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      {!hideWelcome && (
        <>
          <h5 className="mb-0">
            Welcome, {user?.name || "User"} 👋
          </h5>

          <div
            onClick={goToProfile}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              overflow: "hidden",
              cursor: "pointer",
              border: "2px solid #007bff",
            }}
            title="My Profile"
          >
            <img
              src={profileImage}
              alt="Profile"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        </>
      )}
    </div>
  );
}