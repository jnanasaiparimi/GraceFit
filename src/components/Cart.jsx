import React, { useContext, useEffect, useState } from "react";
import AppContext from "../Context/Context";
import axios from "axios";
import CheckoutPopup from "./CheckoutPopup";
import { Button } from "react-bootstrap";

const Cart = ({ user }) => {
  const {
    cart,
    removeFromCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(AppContext);

  const [cartWithImages, setCartWithImages] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [showModal, setShowModal] = useState(false);

  // Load product images when cart changes
  useEffect(() => {
    const fetchImages = async () => {
      const enrichedCart = await Promise.all(
        cart.map(async (item) => {
          try {
            const imageRes = await axios.get(
              `http://localhost:8080/api/product/${item.id}/image`,
              { responseType: "blob" }
            );
            const imageUrl = URL.createObjectURL(imageRes.data);
            return { ...item, imageUrl };
          } catch {
            return { ...item, imageUrl: "placeholder-image-url" };
          }
        })
      );
      setCartWithImages(enrichedCart);
    };

    if (cart.length > 0) {
      fetchImages();
    } else {
      setCartWithImages([]);
    }
  }, [cart]);

  useEffect(() => {
    const total = cart.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    setTotalPrice(total);
  }, [cart]);

  const handleCheckout = async () => {
    if (!user) {
      alert("Please log in to place an order.");
      return;
    }

    const orderData = {
      orderItems: cart.map((item) => ({
        product: { id: item.id },
        quantity: item.quantity,
        price: item.price,
      })),
      totalPrice,
    };

    try {
      await axios.post(
        `http://localhost:8080/api/orders/create/${user.username}`,
        orderData,
        { withCredentials: true }
      );
      alert("Order placed successfully!");
      clearCart();
      setShowModal(false);
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Checkout failed. Please try again.");
    }
  };

  return (
    <div className="cart-container">
      <div className="shopping-cart">
        <h2>Shopping Cart</h2>

        {cartWithImages.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cartWithImages.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="item" style={{ display: "flex", alignItems: "center" }}>
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="cart-item-image"
                    style={{ width: "80px", height: "80px", marginRight: "10px" }}
                  />
                  <div className="description" style={{ flex: 1 }}>
                    <h5>{item.name}</h5>
                    <p>{item.brand}</p>
                    <p>Price: ₹{item.price}</p>
                  </div>
                  <div className="quantity" style={{ display: "flex", alignItems: "center" }}>
                    <button onClick={() => decreaseQuantity(item.id)}>–</button>
                    <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.id)}>+</button>
                  </div>
                  <div className="total-price" style={{ marginLeft: "20px" }}>
                    ₹{item.price * item.quantity}
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                    style={{ marginLeft: "20px", color: "red" }}
                  >
                    🗑
                  </button>
                </div>
              </li>
            ))}

            <div className="total" style={{ marginTop: "20px", fontWeight: "bold" }}>
              Total: ₹{totalPrice}
            </div>

            <Button
              variant="success"
              onClick={() => setShowModal(true)}
              style={{ marginTop: "10px", width: "100%" }}
            >
              Checkout
            </Button>
          </>
        )}
      </div>

      {/* Checkout Modal */}
      <CheckoutPopup
        show={showModal}
        handleClose={() => setShowModal(false)}
        cartItems={cart}
        totalPrice={totalPrice}
        handleCheckout={handleCheckout}
      />
    </div>
  );
};

export default Cart;
