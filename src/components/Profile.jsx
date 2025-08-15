import React, { useState, useEffect } from "react";

const Profile = ({ user }) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "",
    avatar: null,
  });

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username,
        email: user.email,
        role: user.role,
        avatar: null,
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "avatar") {
      setFormData((prev) => ({ ...prev, avatar: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    console.log("Updated Profile:", formData);
    alert("Profile saved (check console). Implement backend save next.");
  };

  const styles = {
    container: {
      height: "100vh",
      background: "linear-gradient(135deg, #e0eafc, #cfdef3)",
      padding: "20px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    card: {
      width: "100%",
      maxWidth: "500px",
      borderRadius: "16px",
      backgroundColor: "#fff",
      padding: "24px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    },
    heading: {
      textAlign: "center",
      marginBottom: "24px",
      fontWeight: "700",
      fontSize: "1.75rem",
      color: "#333",
    },
    label: {
      fontWeight: "600",
      marginBottom: "6px",
      display: "block",
      color: "#444",
    },
    input: {
      width: "100%",
      padding: "10px 12px",
      marginBottom: "16px",
      borderRadius: "6px",
      border: "1px solid #ccc",
      fontSize: "1rem",
      boxSizing: "border-box",
    },
    button: {
      width: "100%",
      padding: "12px",
      fontSize: "1.1rem",
      fontWeight: "600",
      borderRadius: "8px",
      border: "none",
      backgroundColor: "#007bff",
      color: "#fff",
      cursor: "pointer",
      transition: "background-color 0.3s ease",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>User Profile</h2>
        <form onSubmit={handleSave}>
          <label style={styles.label} htmlFor="username">
            Username
          </label>
          <input
            style={styles.input}
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            readOnly
          />

          <label style={styles.label} htmlFor="email">
            Email
          </label>
          <input
            style={styles.input}
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
          />

          <label style={styles.label} htmlFor="role">
            Role
          </label>
          <input
            style={styles.input}
            id="role"
            name="role"
            value={formData.role}
            readOnly
          />

          <label style={styles.label} htmlFor="avatar">
            Avatar
          </label>
          <input
            style={{ ...styles.input, padding: "6px 12px" }}
            id="avatar"
            name="avatar"
            type="file"
            accept="image/*"
            onChange={handleChange}
          />
          <small style={{ color: "#666", display: "block", marginBottom: "16px" }}>
            Image not saved yet
          </small>

          <button
            style={styles.button}
            type="submit"
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#0056b3")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#007bff")}
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
