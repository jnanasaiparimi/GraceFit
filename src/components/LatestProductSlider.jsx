import React from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";

const LatestProductSlider = ({ products }) => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Latest Products</h3>
      <Slider {...settings}>
        {products.map((product) => (
          <div key={product.id} style={{ padding: "10px" }}>
            <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
              <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "10px", background: "#fff" }}>
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "5px" }}
                />
                <h5 style={{ marginTop: "10px", fontSize: "1rem" }}>{product.name}</h5>
                <p style={{ fontWeight: "bold" }}>₹{product.price}</p>
              </div>
            </Link>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default LatestProductSlider;
