import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Login = ({ onLoginSuccess }) => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [captcha, setCaptcha] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      navigate("/home", { replace: true });
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // Fake CAPTCHA check
    if (captcha.toLowerCase() !== "gracefit") {
      setError("CAPTCHA failed. Please type 'GraceFit' correctly.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8080/login", formData, {
        withCredentials: true,
      });

      const userData = response.data;
      if (userData && userData.username && userData.role) {
        onLoginSuccess({ ...userData });
        navigate("/home", { replace: true });
      } else {
        setError("Invalid credentials.");
      }
    } catch (err) {
      setError("Login failed: " + (err.response?.data || err.message));
    }
  };

  const theme = {
    background: darkMode ? "#0d1117" : "#f5f5f5",
    card: darkMode ? "#161b22" : "#fff",
    text: darkMode ? "#c9d1d9" : "#111",
    input: darkMode ? "#0d1117" : "#f9f9f9",
    border: darkMode ? "#30363d" : "#ccc",
    highlight: "#e60073",
    primaryBtn: "#238636",
    socialBtn: "#444",
  };

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: theme.background,
      fontFamily: "Segoe UI, sans-serif",
    },
    box: {
      backgroundColor: theme.card,
      padding: "2rem",
      borderRadius: "12px",
      maxWidth: "400px",
      width: "100%",
      boxShadow: "0 0 15px rgba(0,0,0,0.2)",
      color: theme.text,
    },
    toggle: {
      textAlign: "right",
      marginBottom: 10,
      fontSize: "0.85rem",
      cursor: "pointer",
      color: theme.highlight,
    },
    logo: {
      textAlign: "center",
      marginBottom: "1rem",
    },
    input: {
      width: "100%",
      padding: "0.65rem",
      backgroundColor: theme.input,
      color: theme.text,
      border: `1px solid ${theme.border}`,
      borderRadius: "6px",
      marginBottom: "1rem",
    },
    button: {
      width: "100%",
      padding: "0.7rem",
      backgroundColor: theme.primaryBtn,
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "bold",
    },
    error: {
      backgroundColor: "#2f1111",
      color: "#ff7b72",
      padding: "0.5rem",
      borderRadius: "6px",
      marginBottom: "1rem",
      textAlign: "center",
    },
    link: {
      display: "block",
      textAlign: "right",
      fontSize: "0.85rem",
      color: theme.highlight,
      textDecoration: "none",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <div style={styles.toggle} onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </div>
        <div style={styles.logo}>
          <img src={logo} alt="GraceFit Logo" style={{ width: "150px" }} />
        </div>
        <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Login to GraceFit</h2>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleLogin}>
          <input
            type="text"
            name="username"
            placeholder="Username or Email"
            value={formData.username}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="text"
            placeholder="Enter CAPTCHA: GraceFit"
            value={captcha}
            onChange={(e) => setCaptcha(e.target.value)}
            style={styles.input}
            required
          />
          <button style={styles.button} type="submit">
            Sign In
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "1rem" }}>
          New user? <Link to="/register" style={styles.link}>Create an account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
