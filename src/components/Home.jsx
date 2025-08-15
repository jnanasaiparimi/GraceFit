import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import AppContext from "../Context/Context";
import Slider from "react-slick";

const Home = ({ selectedCategory, user, theme, addToCart }) => {
  const { data, isError, refreshData } = useContext(AppContext);
  const [products, setProducts] = useState([]);
  const [latestProducts, setLatestProducts] = useState([]);

  // Initialize favorites from localStorage or empty array
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("favorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save favorites to localStorage on change
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Redirect prompt if user not logged in
  if (!user) {
    return (
      <div className="text-center p-20">
        <h2 className="text-3xl font-bold mb-4">Welcome to Sai Store</h2>
        <p className="mb-6">Please log in or register to continue</p>
        <div className="space-x-4">
          <button
            onClick={() => (window.location.href = "/login")}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Log In
          </button>
          <button
            onClick={() => (window.location.href = "/register")}
            className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
          >
            Register
          </button>
        </div>
      </div>
    );
  }

  // Refresh data on mount
  useEffect(() => {
    refreshData();
  }, []);

  // Fetch product images and create object URLs for display
  useEffect(() => {
    let isMounted = true;
    const objectUrls = [];

    const fetchImagesAndSetProducts = async () => {
      if (!data || data.length === 0) return;

      try {
        const updatedProducts = await Promise.all(
          data.map(async (product) => {
            try {
              const response = await axios.get(
                `http://localhost:8080/api/product/${product.id}/image`,
                { responseType: "blob", withCredentials: true }
              );
              const imageUrl = URL.createObjectURL(response.data);
              objectUrls.push(imageUrl);
              return { ...product, imageUrl };
            } catch (error) {
              console.error(`Error fetching image for product ID ${product.id}:`, error);
              return { ...product, imageUrl: "/placeholder.png" }; // Use your placeholder image path
            }
          })
        );

        if (isMounted) {
          setProducts(updatedProducts);
          setLatestProducts(updatedProducts.slice(-8).reverse());
        }
      } catch (error) {
        console.error("Error fetching product images:", error);
      }
    };

    fetchImagesAndSetProducts();

    return () => {
      isMounted = false;
      // Cleanup object URLs to prevent memory leaks
      objectUrls.forEach(URL.revokeObjectURL);
    };
  }, [data]);

  // Filter products by category if selected
  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  if (isError) {
    return (
      <h2 className="text-center p-72 text-red-600 text-xl">
        Something went wrong. Please try again later.
      </h2>
    );
  }

  // Toggle favorite product for logged-in users
  const toggleFavorite = (productId) => {
    if (!user) {
      alert("Please log in to add favorites.");
      return;
    }
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // React Slick slider settings for latest products
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: true,
  };

  return (
    <>
      {/* Latest Products Section */}
      <section
        style={{
          background: "radial-gradient(circle, #e0f7fa 0%, #80deea 100%)",
          padding: "20px 20px 40px",
          borderRadius: "15px",
          margin: "20px",
        }}
      >
        <h2
          style={{
            marginLeft: "20px",
            // Changed color for 'Latest Products' header
            color: theme === "dark-theme" ? "#fff" : "#0056b3", // Changed color here
            marginBottom: "20px",
            fontWeight: "700",
          }}
        >
          Latest Products
        </h2>

        <Slider {...sliderSettings}>
          {latestProducts.map((product) => {
            const { id, brand, name, price, productAvailable, imageUrl } = product;
            const isFavorite = favorites.includes(id);

            return (
              <div
                key={id}
                className="slider-card"
                style={{
                  padding: "0 8px",
                  position: "relative",
                  height: "280px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Favorite toggle button */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleFavorite(id);
                  }}
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "1.7rem",
                    color: isFavorite ? "red" : "#ccc",
                    zIndex: 10,
                    userSelect: "none",
                  }}
                  aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                  title={isFavorite ? "Remove from favorites" : "Add to favorites"}
                >
                  {isFavorite ? "❤️" : "🤍"}
                </button>

                <div
                  className="slider-inner"
                  style={{
                    display: "flex",
                    width: "100%",
                    height: "100%",
                    borderRadius: "15px",
                    overflow: "hidden",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                    backgroundColor: "#fff",
                  }}
                >
                  <div
                    style={{
                      flex: "1",
                      padding: "10px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Link to={`/product/${id}`} style={{ height: "100%" }}>
                      <img
                        src={imageUrl}
                        alt={name}
                        loading="lazy"
                        style={{
                          maxHeight: "100%",
                          width: "auto",
                          objectFit: "contain",
                        }}
                      />
                    </Link>
                  </div>
                  <div
                    style={{
                      flex: "1",
                      padding: "15px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "flex-start",
                      color: "#333",
                    }}
                  >
                    <h4 style={{ marginBottom: "8px", fontWeight: "600" }}>
                      {name.toUpperCase()}
                    </h4>
                    <p style={{ fontStyle: "italic", marginBottom: "10px" }}>
                      ~ {brand}
                    </p>
                    <p
                      style={{
                        fontWeight: "700",
                        fontSize: "1.1rem",
                        marginBottom: "12px",
                      }}
                    >
                      ₹ {price}
                    </p>
                    <p style={{ marginBottom: "15px" }}>
                      Availability: {productAvailable ? "In Stock" : "Out of Stock"}
                    </p>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (productAvailable) addToCart(product);
                      }}
                      disabled={!productAvailable}
                      style={{
                        padding: "8px 15px",
                        backgroundColor: productAvailable ? "#333" : "#aaa",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        cursor: productAvailable ? "pointer" : "not-allowed",
                        fontWeight: "600",
                        width: "100%",
                      }}
                      aria-disabled={!productAvailable}
                    >
                      {productAvailable ? "Add to Cart" : "Out of Stock"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </Slider>
      </section>

      {/* All Products Grid Section */}
      <section
        style={{
          background: "radial-gradient(circle, #fff3e0 0%, #ffcc80 100%)",
          padding: "20px 20px 40px",
          borderRadius: "15px",
          margin: "20px",
        }}
      >
        <h2
          style={{
            marginLeft: "20px",
            color: theme === "dark-theme" ? "#fff" : "#222",
            marginBottom: "20px",
            fontWeight: "700",
          }}
        >
          All Products
        </h2>

        <div
          className="grid"
          style={{
            marginTop: "0px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "12px",
            padding: "0 20px 40px",
          }}
        >
          {filteredProducts.length === 0 ? (
            <h2
              className="text-center"
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: theme === "dark-theme" ? "#eee" : "#333",
              }}
            >
              No Products Available
            </h2>
          ) : (
            filteredProducts.map((product) => {
              const { id, brand, name, price, productAvailable, imageUrl } = product;
              const isFavorite = favorites.includes(id);

              return (
                <div
                  className="card mb-3"
                  key={id}
                  style={{
                    width: "250px",
                    height: "360px",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                    borderRadius: "10px",
                    overflow: "hidden",
                    backgroundColor: productAvailable ? "#fff" : "#ccc",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                  }}
                >
                  {/* Favorite Button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleFavorite(id);
                    }}
                    style={{
                      background: "transparent",
                      border: "none",
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      fontSize: "1.3rem",
                      color: isFavorite ? "red" : "#ccc",
                      cursor: "pointer",
                      zIndex: 10,
                      userSelect: "none",
                    }}
                    aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                    title={isFavorite ? "Remove from favorites" : "Add to favorites"}
                  >
                    {isFavorite ? "❤️" : "🤍"}
                  </button>

                  <Link
                    to={`/product/${id}`}
                    style={{
                      textDecoration: "none",
                      color: "inherit",
                      flexGrow: 1,
                    }}
                  >
                    <img
                      src={imageUrl}
                      alt={name}
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: "150px",
                        objectFit: "contain",
                        padding: "8px 5px 5px 5px",
                        borderRadius: "10px 10px 0 0",
                        backgroundColor: "#fff",
                      }}
                    />
                    <div
                      className="card-body"
                      style={{
                        flexGrow: 1,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        padding: "10px",
                      }}
                    >
                      <div>
                        <h5 className="card-title" style={{ fontSize: "1.2rem" }}>
                          {name.toUpperCase()}
                        </h5>
                        <i
                          className="card-brand"
                          style={{ fontStyle: "italic", fontSize: "0.8rem" }}
                        >
                          {"~ " + brand}
                        </i>
                      </div>
                      <hr className="hr-line" style={{ margin: "10px 0" }} />
                      <div className="home-cart-price">
                        <h5
                          className="card-text"
                          style={{
                            fontWeight: "600",
                            fontSize: "1.1rem",
                            marginBottom: "5px",
                          }}
                        >
                          ₹ {price}
                        </h5>
                      </div>
                    </div>
                  </Link>
                  <button
                    className="btn-hover color-9"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (productAvailable) addToCart(product);
                    }}
                    disabled={!productAvailable}
                    style={{
                      margin: "10px 25px 10px",
                      padding: "8px 12px",
                      cursor: productAvailable ? "pointer" : "not-allowed",
                      backgroundColor: productAvailable ? "#333" : "#ccc",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      alignSelf: "center",
                      width: "calc(100% - 50px)",
                    }}
                    aria-disabled={!productAvailable}
                  >
                    {productAvailable ? "Add to Cart" : "Out of Stock"}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Additional slider and product styles */}
      <style>{`
        .slick-slide > div {
          height: 280px !important;
          display: flex !important;
          justify-content: center;
          align-items: stretch;
        }

        .slider-card {
          height: 280px;
          display: flex;
          flex-direction: column;
        }

        .slider-card img {
          height: 100%;
          width: auto;
          object-fit: contain;
          margin: 0 auto;
          padding-top: 0;
        }

        .slider-inner {
          position: relative;
          width: 100%;
          height: 100%;
        }

        @media screen and (max-width: 768px) {
          .slider-inner {
            flex-direction: column !important;
          }
        }
      `}</style>
    </>
  );
};

export default Home;