import React from "react";
import Slider from "react-slick";
import { useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const TopProductSlider = ({ products, theme }) => {
  const navigate = useNavigate();

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  const bgColor = theme === "dark-theme" ? "#1e1e1e" : "#ffffff";
  const textColor = theme === "dark-theme" ? "#fff" : "#000";

  return (
    <div className="container mt-5 pt-3" style={{ overflowX: "hidden" }}>
      <h3 className="text-center mb-4" style={{ color: textColor }}>
        Top Products
      </h3>
      <Slider {...settings}>
        {products.map((product) => (
          <div key={product.id} style={{ padding: "10px", width: "100%" }}>
            <div
              className="card h-100"
              style={{
                backgroundColor: bgColor,
                color: textColor,
                border: `1px solid ${theme === "dark-theme" ? "#333" : "#ccc"}`,
                borderRadius: "10px",
                overflow: "hidden",
                cursor: "pointer",
              }}
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <img
                src={product.imageUrl || "https://via.placeholder.com/300"}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderTopLeftRadius: "10px",
                  borderTopRightRadius: "10px",
                }}
              />
              <div className="card-body p-2">
                <h5 className="card-title fw-bold">{product.name}</h5>
                <p className="card-text fst-italic">{product.brand}</p>
                <p className="card-text fw-bold">₹ {product.price}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default TopProductSlider;
