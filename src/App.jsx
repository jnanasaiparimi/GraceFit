import "./App.css";
import React, { useState } from "react";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import AddProduct from "./components/AddProduct";
import Product from "./components/Product";
import UpdateProduct from "./components/UpdateProduct";
import Login from "./components/Login";
import Register from "./components/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./components/Profile";
import MyOrders from "./components/MyOrders";
import Favorites from "./components/Favorites";
import LandingPage from "./components/LandingPage"; // Correct import

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./Context/Context";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App() {
  const [user, setUser] = React.useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const setUserAndStore = (userData) => {
    if (userData) {
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
    } else {
      localStorage.removeItem("user");
      setUser(null);
    }
  };

  const isAuthenticated = !!user;

  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light-theme"
  );

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  const resetCategory = () => {
    setSelectedCategory("");
  };

  const addToCart = (product) => {
    const existingProduct = cart.find((item) => item.id === product.id);
    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  return (
    <AppProvider value={{ user, setUserAndStore }}>
      <BrowserRouter>
        {isAuthenticated && (
          <Navbar
            onSelectCategory={handleCategorySelect}
            onHomeClick={resetCategory}
            user={user}
            setUserAndStore={setUserAndStore}
            cartCount={cart.reduce((acc, curr) => acc + curr.quantity, 0)}
            theme={theme}
          />
        )}

        <Routes>
          {/* Landing page as first page */}
          <Route path="/" element={<LandingPage />} />

          {/* Protected Home */}
          <Route
            path="/home"
            element={
              isAuthenticated ? (
                <Home
                  addToCart={addToCart}
                  selectedCategory={selectedCategory}
                  user={user}
                  theme={theme}
                />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/favorites"
            element={
              isAuthenticated ? (
                <Favorites user={user} theme={theme} addToCart={addToCart} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/home" />
              ) : (
                <Login onLoginSuccess={setUserAndStore} />
              )
            }
          />

          <Route
            path="/register"
            element={
              isAuthenticated ? (
                <Navigate to="/home" />
              ) : (
                <Register onRegisterSuccess={setUserAndStore} />
              )
            }
          />

          <Route
            path="/add_product"
            element={
              <ProtectedRoute allowedRoles={["ROLE_ADMIN"]} user={user}>
                <AddProduct />
              </ProtectedRoute>
            }
          />

          <Route
            path="/product/update/:id"
            element={
              <ProtectedRoute allowedRoles={["ROLE_ADMIN"]} user={user}>
                <UpdateProduct />
              </ProtectedRoute>
            }
          />

          <Route path="/product" element={<Product />} />
          <Route path="/product/:id" element={<Product />} />

          <Route
            path="/profile"
            element={
              isAuthenticated ? <Profile user={user} /> : <Navigate to="/login" />
            }
          />

          <Route
            path="/my-orders"
            element={isAuthenticated ? <MyOrders /> : <Navigate to="/login" />}
          />

          <Route
            path="/cart"
            element={isAuthenticated ? <Cart user={user} /> : <Navigate to="/login" />}
          />

          {/* Redirect unknown routes to landing */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
