import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import gracefitLogo from "../assets/logo.png"; // Update path if needed

const Navbar = ({
  onSelectCategory,
  onSearch,
  user,
  setUserAndStore,
  cartCount = 0,
  onHomeClick, // Optional callback to reset category/filter on home click
}) => {
  const navigate = useNavigate();

  // Retrieve stored theme or default to light
  const getInitialTheme = () => localStorage.getItem("theme") || "light-theme";

  const [selectedCategory, setSelectedCategory] = useState("");
  const [theme, setTheme] = useState(getInitialTheme());
  const [input, setInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [noResults, setNoResults] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Fetch all products initially for search dropdown
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/products");
        setSearchResults(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // Handle search input changes with API call for matching products
  const handleChange = async (value) => {
    setInput(value);
    if (value.length >= 1) {
      setShowSearchResults(true);
      try {
        const response = await axios.get(
          `http://localhost:8080/api/products/search?keyword=${encodeURIComponent(value)}`
        );
        setSearchResults(response.data);
        setNoResults(response.data.length === 0);
      } catch (error) {
        console.error("Error searching:", error);
        setNoResults(true);
        setSearchResults([]);
      }
    } else {
      setShowSearchResults(false);
      setSearchResults([]);
      setNoResults(false);
    }
  };

  // When category is selected from dropdown
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    if (onSelectCategory) onSelectCategory(category);
  };

  // Toggle dark/light theme and persist choice
  const toggleTheme = () => {
    const newTheme = theme === "dark-theme" ? "light-theme" : "dark-theme";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  // Apply theme class to body element
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  // Logout user and redirect to landing page
  const logout = () => {
    setUserAndStore(null); // Clear user state + localStorage
    navigate("/");
  };

  const categories = [
    "Mens",
    "Womens",
    "Kids",
    "Home",
    "Watchs",
    "Shoes",
    "Accessories",
  ];

  return (
    <header>
      <nav className="navbar navbar-expand-lg fixed-top">
        <div className="container-fluid">
          <Link
            className="navbar-brand d-flex align-items-center"
            to="/home"
            onClick={() => {
              if (onHomeClick) onHomeClick();
            }}
            style={{ textDecoration: "none" }}
          >
            <img
              src={gracefitLogo}
              alt="GraceFit Logo"
              style={{
                height: "100px", // Adjust height if needed
                marginRight: "10px",
                filter: theme === "dark-theme" ? "invert(1)" : "none",
              }}
            />
            {/* Optional text beside logo */}
            {/* <span style={{ fontWeight: "bold", color: theme === "dark-theme" ? "#fff" : "#222" }}>GraceFit</span> */}
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link
                  className="nav-link active"
                  to="/home"
                  onClick={() => {
                    if (onHomeClick) onHomeClick();
                  }}
                >
                  Home
                </Link>
              </li>

              {/* Show Add Product only for Admin */}
              {user?.role === "ROLE_ADMIN" && (
                <li className="nav-item">
                  <Link className="nav-link" to="/add_product">
                    Add Product
                  </Link>
                </li>
              )}

              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="/#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Categories
                </a>

                <ul className="dropdown-menu">
                  {categories.map((category) => (
                    <li key={category}>
                      <button
                        className="dropdown-item"
                        onClick={() => handleCategorySelect(category)}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </li>

              {/* My Orders link for all logged-in users */}
              {user && (
                <li className="nav-item">
                  <Link className="nav-link" to="/my-orders">
                    My Orders
                  </Link>
                </li>
              )}
            </ul>

            {/* Theme toggle button */}
            <button
              className="theme-btn btn btn-outline-secondary"
              onClick={toggleTheme}
              style={{ marginRight: "10px" }}
              aria-label="Toggle theme"
            >
              {theme === "dark-theme" ? (
                <i className="bi bi-moon-fill"></i>
              ) : (
                <i className="bi bi-sun-fill"></i>
              )}
            </button>

            {/* Add to Cart button in Navbar */}
            <button
              className="btn btn-primary position-relative"
              style={{ marginRight: "20px" }}
              onClick={() => navigate("/cart")}
              aria-label="Go to Cart"
            >
              <i className="bi bi-cart"></i> Cart
              {cartCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-5px",
                    right: "-10px",
                    background: "red",
                    color: "white",
                    borderRadius: "50%",
                    padding: "2px 6px",
                    fontSize: "0.8rem",
                  }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Search input and Profile button */}
            <div
              className="d-flex align-items-center position-relative me-3"
              style={{ gap: "10px" }}
            >
              {/* Wishlist button */}
              <button
                className="btn btn-outline-danger"
                onClick={() => navigate("/favorites")}
                style={{
                  marginLeft: "10px",
                  padding: "4px 12px",
                  borderRadius: "6px",
                  fontWeight: "500",
                  fontSize: "0.95rem",
                }}
                aria-label="Go to Wishlist"
              >
                ❤️ Wishlist
              </button>

              <input
                className="form-control"
                type="search"
                placeholder="Search"
                value={input}
                onChange={(e) => handleChange(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => {
                  setTimeout(() => setSearchFocused(false), 200);
                  setTimeout(() => setShowSearchResults(false), 200);
                }}
                style={{ width: "250px" }}
                aria-label="Search products"
              />

              <button
                onClick={() => navigate("/profile")}
                style={{
                  color: "inherit",
                  backgroundColor: "transparent",
                  border: "none",
                  boxShadow: "none",
                  outline: "none",
                  padding: 0,
                  fontWeight: "normal",
                  cursor: "pointer",
                  fontSize: "1rem",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px", // small gap between icon and text
                }}
                onMouseDown={(e) => e.preventDefault()}
                aria-label="Go to Profile"
              >
                <i className="bi bi-person-circle" style={{ fontSize: "1.3rem" }}></i>
                My Profile
              </button>

              {/* Search results dropdown */}
              {showSearchResults && (
                <ul
                  className="list-group position-absolute"
                  style={{ top: "40px", width: "300px", zIndex: 1000 }}
                >
                  {searchResults.length > 0 ? (
                    searchResults.map((result) => (
                      <li key={result.id} className="list-group-item">
                        <Link
                          to={`/product/${result.id}`}
                          className="search-result-link"
                          onClick={() => setShowSearchResults(false)}
                        >
                          <span>{result.name}</span>
                        </Link>
                      </li>
                    ))
                  ) : (
                    noResults && (
                      <p className="no-results-message text-center my-2">
                        No Product with such Name
                      </p>
                    )
                  )}
                </ul>
              )}
            </div>

            <ul className="navbar-nav ms-3">
              {!user ? (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/login">
                      Login
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/register">
                      Register
                    </Link>
                  </li>
                </>
              ) : (
                <li className="nav-item">
                  <button
                    className="btn btn-link nav-link"
                    onClick={logout}
                    style={{ display: "flex", alignItems: "center", gap: "5px" }}
                    aria-label="Logout"
                  >
                    <i className="bi bi-box-arrow-right" style={{ fontSize: "1.2rem" }}></i>
                    Logout ({user.username})
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
