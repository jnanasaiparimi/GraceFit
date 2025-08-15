import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Favorites = ({ user, theme, addToCart }) => {
  const [favorites, setFavorites] = useState([]);
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    const storedFavorites = localStorage.getItem("favorites");
    setFavorites(storedFavorites ? JSON.parse(storedFavorites) : []);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/products");
        const productsWithImages = await Promise.all(
          res.data.map(async (product) => {
            try {
              const imageRes = await axios.get(
                `http://localhost:8080/api/product/${product.id}/image`,
                { responseType: "blob", withCredentials: true }
              );
              const imageUrl = URL.createObjectURL(imageRes.data);
              return { ...product, imageUrl };
            } catch (error) {
              return { ...product, imageUrl: "placeholder" };
            }
          })
        );
        setAllProducts(productsWithImages);
      } catch (err) {
        console.error("Error loading products", err);
      }
    };
    fetchProducts();
  }, []);

  const filtered = allProducts.filter((product) =>
    favorites.includes(product.id)
  );

  return (
    <div
      style={{
        paddingTop: "120px", // Increased top padding to prevent cut-off title
        paddingLeft: "30px",
        paddingRight: "30px",
        paddingBottom: "40px",
        minHeight: "100vh",
        backgroundColor: theme === "dark-theme" ? "#111" : "#f9f9f9",
      }}
    >
      <h2
        style={{
          color: theme === "dark-theme" ? "#fff" : "#111",
          marginBottom: "30px",
          marginTop: "10px", // added slight top margin for spacing
          fontWeight: "600",
        }}
      >
        🤍 Your Wishlist Products
      </h2>

      {filtered.length === 0 ? (
        <p style={{ fontSize: "1.1rem", color: "#666" }}>
          You haven’t Wishlist any products yet.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "25px",
          }}
        >
          {filtered.map(
            ({
              id,
              name,
              brand,
              price,
              imageUrl,
              productAvailable,
            }) => (
              <div
                key={id}
                style={{
                  borderRadius: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  backgroundColor: "#fff",
                  overflow: "hidden",
                  transition: "transform 0.2s",
                }}
                className="favorite-card"
              >
                <Link
                  to={`/product/${id}`}
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                    display: "block",
                    padding: "15px",
                  }}
                >
                  <img
                    src={imageUrl}
                    alt={name}
                    style={{
                      width: "100%",
                      height: "180px",
                      objectFit: "contain",
                      backgroundColor: "#f8f8f8",
                      borderRadius: "8px",
                      marginBottom: "10px",
                    }}
                  />
                  <h5 style={{ fontSize: "1.1rem", fontWeight: "bold" }}>
                    {name}
                  </h5>
                  <p
                    style={{
                      fontStyle: "italic",
                      fontSize: "0.9rem",
                      color: "#555",
                    }}
                  >
                    ~ {brand}
                  </p>
                  <p style={{ fontWeight: "600", marginTop: "8px" }}>
                    ₹ {price}
                  </p>
                </Link>
                <button
                  onClick={() =>
                    addToCart({ id, name, brand, price, imageUrl, productAvailable })
                  }
                  disabled={!productAvailable}
                  style={{
                    margin: "10px 15px 15px",
                    backgroundColor: productAvailable ? "#333" : "#aaa",
                    color: "#fff",
                    padding: "10px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: productAvailable ? "pointer" : "not-allowed",
                    width: "calc(100% - 30px)",
                    fontWeight: "600",
                  }}
                >
                  {productAvailable ? "Add to Cart" : "Out of Stock"}
                </button>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default Favorites;
