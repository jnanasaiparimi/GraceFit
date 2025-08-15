import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import AppContext from "../Context/Context";

const MyOrders = () => {
  const { user } = useContext(AppContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null); // For modal

  // Log user only if exists (optional)
  useEffect(() => {
    if (user) {
      console.log("Current user in MyOrders:", user);
    }
  }, [user]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/orders/user/${user.username}`,
          {
            withCredentials: true,
          }
        );
         console.log("Orders response:", res.data); // ✅ Debug log

        // ✅ FIX: Safely extract array from response
        if (Array.isArray(res.data)) {
          setOrders(res.data);
        } else if (Array.isArray(res.data.orders)) {
          setOrders(res.data.orders);
        } else {
          setOrders([]);
        }
      } catch (err) {
        console.error("Failed to fetch orders", err);
        setError("Failed to load orders. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (user && user.username) {
      fetchOrders();
    } else {
      setLoading(false);
      setError("User not authenticated.");
    }
  }, [user]);

  const handleCloseModal = () => setSelectedOrder(null);

  // Optional: close modal on click outside modalContent
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      handleCloseModal();
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>My Orders</h2>

      {loading ? (
        <p style={styles.loading}>Loading your orders...</p>
      ) : error ? (
        <p style={styles.error}>{error}</p>
      ) : orders.length === 0 ? (
        <p style={styles.empty}>No orders found.</p>
      ) : (
        <div style={styles.orderList}>
          {orders.map((order) => (
            <div key={order.id} style={styles.card}>
              <h4>Order #{order.id}</h4>
              <p>
                <strong>Status:</strong> {order.status}
              </p>
              <p>
                <strong>Ordered At:</strong>{" "}
                {new Date(order.orderDate).toLocaleString()}
              </p>
              <p>
                <strong>Total:</strong> ₹{order.totalPrice}
              </p>
              <button
                style={styles.button}
                onClick={() => setSelectedOrder(order)}
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedOrder && (
        <div style={styles.modalOverlay} onClick={handleOverlayClick}>
          <div style={styles.modalContent}>
            <h3>Order #{selectedOrder.id}</h3>
            <p>
              <strong>Status:</strong> {selectedOrder.status}
            </p>
            <p>
              <strong>Ordered At:</strong>{" "}
              {new Date(selectedOrder.orderDate).toLocaleString()}
            </p>
            <ul>
              {(selectedOrder.orderItems || []).map((item, idx) => (
                <li key={idx}>
                  {item.productName|| "Unnamed Product"} — ₹{item.price} ×{" "}
                  {item.quantity}
                </li>
              ))}
            </ul>
            <p>
              <strong>Total:</strong> ₹{selectedOrder.totalPrice}
            </p>
            <button style={styles.closeButton} onClick={handleCloseModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "40px",
    maxWidth: "800px",
    margin: "0 auto",
    fontFamily: "sans-serif",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "20px",
    textAlign: "center",
  },
  loading: {
    textAlign: "center",
    color: "#777",
  },
  error: {
    textAlign: "center",
    color: "red",
  },
  empty: {
    textAlign: "center",
    color: "#999",
    fontStyle: "italic",
  },
  orderList: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  card: {
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9",
  },
  button: {
    marginTop: "10px",
    padding: "8px 16px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "10px",
    maxWidth: "500px",
    width: "90%",
  },
  closeButton: {
    marginTop: "20px",
    padding: "8px 16px",
    backgroundColor: "gray",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default MyOrders;
