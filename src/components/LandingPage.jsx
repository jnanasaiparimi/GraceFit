import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";

const heroImage =
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1600&q=80";
const aboutImg =
  "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=800&q=80";
const storyImg =
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80";

const sections = {
  about: {
    title: "About Us",
    content:
      "GraceFit is dedicated to offering affordable, high-quality fashion products including clothes, footwear, and watches — all while supporting and uplifting our communities. Discover style with purpose.",
    image: aboutImg,
  },
  standFor: {
    title: "What We Stand For",
    content:
      "At GraceFit, we believe in quality without compromise and fashion with a cause. We are committed to providing affordable styles that empower and uplift every individual, while supporting communities in need.",
    image: heroImage,
  },
  founderWords: {
    title: "Words from Our Founder",
    content:
      '"Our mission is simple — to make fashion accessible to everyone without sacrificing quality. We want to build a brand that cares for people and the planet."',
    image: storyImg,
  },
  brandStory: {
    title: "Brand Story",
    content:
      "GraceFit started with a vision to combine style, affordability, and social responsibility. From humble beginnings, we’ve grown into a community-focused brand that offers trendy, durable products you can trust.",
    image: storyImg,
  },
};

const products = [
  {
    id: 1,
    name: "Men's Jacket",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    name: "Women's Dress",
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    name: "Kid's Shoes",
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 4,
    name: "Watch",
    image:
      "https://images.unsplash.com/photo-1508973377920-c9e7bc7b1e16?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 5,
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80",
  },
];

const faqData = [
  {
    question: "What is GraceFit’s return policy?",
    answer:
      "You can return any product within 30 days of purchase with a valid receipt. Products must be in original condition.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Yes, we ship internationally. Shipping charges and delivery times vary by location.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can reach us at support@gracefit.com or via the chat widget at the bottom right corner.",
  },
];

const LandingPage = () => {
  const [faqOpenIndex, setFaqOpenIndex] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { from: "bot", text: "Hi! How can I assist you today?" },
  ]);
  const [chatInput, setChatInput] = useState("");
  const navigate = useNavigate();

  const radiumColors = {
    primary: "#e60073",
    secondary: "#590d22",
    background: "#fff0f5",
    accent: "#ff66b2",
  };

  const styles = {
    container: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      paddingBottom: 50,
      color: radiumColors.secondary,
      maxWidth: 1200,
      margin: "0 auto",
    },
    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 12,
      padding: 20,
      userSelect: "none",
    },
    logo: {
      width: 90,
      height: 90,
      objectFit: "cover",
      borderRadius: "50%",
    },
    hero: {
      height: 500,
      backgroundImage: `url(${heroImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center top",
      position: "relative",
      color: "white",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textShadow: "0 0 6px black",
      padding: "0 20px",
      marginBottom: 30,
      borderRadius: 12,
    },
    heroTitle: {
      fontSize: "2rem",
      marginBottom: 15,
    },
    heroButton: {
      backgroundColor: radiumColors.primary,
      color: "#fff",
      padding: "12px 30px",
      border: "none",
      fontSize: "1rem",
      borderRadius: 6,
      cursor: "pointer",
      transition: "background-color 0.3s ease",
    },
    productGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: 20,
      maxWidth: 1100,
      margin: "0 auto 50px",
    },
    productCard: {
      backgroundColor: "#fff",
      borderRadius: 12,
      overflow: "hidden",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      cursor: "pointer",
      transition: "transform 0.3s ease",
      textAlign: "center",
      paddingBottom: 10,
    },
    productImage: {
      width: "100%",
      height: 180,
      objectFit: "cover",
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
    },
    productName: {
      marginTop: 10,
      fontWeight: "bold",
      color: radiumColors.secondary,
    },
    faqContainer: {
      maxWidth: 800,
      margin: "0 auto 50px",
      padding: 20,
      backgroundColor: radiumColors.background,
      borderRadius: 12,
      boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
    },
    faqQuestion: {
      backgroundColor: radiumColors.primary,
      color: "white",
      padding: "12px 20px",
      margin: "8px 0",
      borderRadius: 6,
      cursor: "pointer",
      fontWeight: "bold",
      userSelect: "none",
    },
    faqAnswer: {
      padding: "12px 20px",
      marginBottom: 8,
      backgroundColor: "#fff",
      borderRadius: 6,
      color: radiumColors.secondary,
    },
    storeLocator: {
      maxWidth: 800,
      margin: "0 auto 50px",
      textAlign: "center",
    },
    mapIframe: {
      width: "100%",
      height: 300,
      border: 0,
      borderRadius: 12,
      boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
    },
    newsletter: {
      textAlign: "center",
      marginTop: 40,
      padding: "20px",
      backgroundColor: radiumColors.primary,
      borderRadius: 12,
      color: "white",
    },
    newsletterInput: {
      padding: 10,
      marginRight: 8,
      border: "none",
      borderRadius: 6,
      maxWidth: 250,
      fontSize: 16,
    },
    newsletterButton: {
      padding: "10px 20px",
      backgroundColor: radiumColors.secondary,
      color: "white",
      border: "none",
      borderRadius: 6,
      cursor: "pointer",
      fontSize: 16,
      fontWeight: "bold",
    },
    sectionContent: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "center",
      gap: 30,
      padding: 20,
      maxWidth: 1100,
      margin: "0 auto 40px",
      textAlign: "left",
      borderRadius: 12,
      backgroundColor: radiumColors.background,
      boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
    },
    sectionImg: {
      maxWidth: 400,
      borderRadius: 10,
    },
    sectionText: {
      maxWidth: 600,
    },
    sectionTitle: {
      fontSize: 24,
      fontWeight: "600",
      color: radiumColors.primary,
      marginBottom: 15,
    },
    footer: {
      backgroundColor: radiumColors.secondary,
      color: "#eee",
      padding: 20,
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "space-between",
      gap: 20,
      alignItems: "center",
      marginTop: 50,
      borderRadius: 12,
      userSelect: "none",
    },
    footerLeft: { maxWidth: "70%" },
    footerSocial: { fontSize: 24, display: "flex", gap: 20 },
    socialLink: { color: "white", textDecoration: "none" },
    chatButton: {
      position: "fixed",
      bottom: 30,
      right: 30,
      width: 60,
      height: 60,
      borderRadius: "50%",
      border: "none",
      backgroundColor: radiumColors.primary,
      color: "white",
      fontSize: 30,
      cursor: "pointer",
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
      zIndex: 1000,
    },
    chatWindow: {
      position: "fixed",
      bottom: 100,
      right: 30,
      width: 320,
      height: 400,
      backgroundColor: "white",
      borderRadius: 12,
      boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
      display: "flex",
      flexDirection: "column",
      zIndex: 1000,
      overflow: "hidden",
    },
    chatHeader: {
      backgroundColor: radiumColors.primary,
      color: "white",
      padding: "10px 20px",
      fontWeight: "bold",
    },
    chatBody: {
      flex: 1,
      padding: 10,
      overflowY: "auto",
    },
    chatInputContainer: {
      display: "flex",
      padding: 10,
      borderTop: `1px solid ${radiumColors.background}`,
    },
    chatInput: {
      flex: 1,
      padding: 8,
      borderRadius: 6,
      border: `1px solid ${radiumColors.background}`,
      fontSize: 14,
    },
    chatSendButton: {
      marginLeft: 8,
      padding: "8px 12px",
      backgroundColor: radiumColors.secondary,
      color: "white",
      border: "none",
      borderRadius: 6,
      cursor: "pointer",
    },
  };

  const toggleFaq = (index) => {
    setFaqOpenIndex(faqOpenIndex === index ? null : index);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing!");
    e.target.reset();
  };

  const handleChatSend = () => {
    if (!chatInput.trim()) return;

    setChatMessages((msgs) => [...msgs, { from: "user", text: chatInput }]);
    setChatInput("");

    setTimeout(() => {
      setChatMessages((msgs) => [
        ...msgs,
        {
          from: "bot",
          text:
            "Thanks for your message! Our team will get back to you shortly.",
        },
      ]);
    }, 1000);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <img src={logo} alt="GraceFit Logo" style={styles.logo} />
        <h1 style={{ color: radiumColors.primary }}>GraceFit</h1>
      </header>

      <motion.div
        style={styles.hero}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <h2 style={styles.heroTitle}>Discover Style with Purpose</h2>
        <button
          style={styles.heroButton}
          onClick={() => navigate("/login")}
          onMouseOver={(e) =>
            (e.currentTarget.style.backgroundColor = radiumColors.secondary)
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.backgroundColor = radiumColors.primary)
          }
        >
          Shop Now
        </button>
      </motion.div>

      {/* Featured Products */}
      <section style={styles.productGrid}>
        {products.map(({ id, name, image }) => (
          <div
            key={id}
            style={styles.productCard}
            onClick={() => alert(`You clicked on ${name}`)}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img src={image} alt={name} style={styles.productImage} />
            <div style={styles.productName}>{name}</div>
          </div>
        ))}
      </section>

      {/* FAQ Section */}
      <section style={styles.faqContainer}>
        <h2
          style={{
            color: radiumColors.primary,
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          FAQs
        </h2>
        {faqData.map((item, index) => (
          <div key={index}>
            <div
              style={styles.faqQuestion}
              onClick={() => toggleFaq(index)}
              aria-expanded={faqOpenIndex === index}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") toggleFaq(index);
              }}
            >
              {item.question}
            </div>
            {faqOpenIndex === index && (
              <div style={styles.faqAnswer}>{item.answer}</div>
            )}
          </div>
        ))}
      </section>

      {/* Store Locator */}
      <section style={styles.storeLocator}>
        <h2
          style={{
            color: radiumColors.primary,
            marginBottom: 20,
          }}
        >
          Store Locator
        </h2>
       <iframe
  title="GraceFit Store Locator"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.6614991765235!2d81.5130007759317!3d16.86324108416673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a364cccd9b5b527%3A0x4ee6980ab0c0d7b8!2sChinatadepalli%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1720272940152!5m2!1sen!2sin"
  width="100%"
  height="300"
  style={{ border: 0, borderRadius: 12, boxShadow: "0 8px 30px rgba(0,0,0,0.1)" }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>

      </section>

      {/* Newsletter (Stay in Touch) */}
      <section style={styles.newsletter}>
        <h4>Stay in Touch</h4>
        <p>Subscribe to our newsletter for offers and updates.</p>
        <form onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Your email"
            required
            style={styles.newsletterInput}
          />
          <button type="submit" style={styles.newsletterButton}>
            Subscribe
          </button>
        </form>
      </section>

      {/* ALL About / Story Sections rendered here */}
      {Object.entries(sections).map(([key, { title, content, image }]) => (
        <motion.section
          key={key}
          style={styles.sectionContent}
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img src={image} alt={title} style={styles.sectionImg} />
          <div style={styles.sectionText}>
            <h3 style={styles.sectionTitle}>{title}</h3>
            <p>{content}</p>
          </div>
        </motion.section>
      ))}

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerLeft}>
          <p>&copy; {new Date().getFullYear()} GraceFit. All rights reserved.</p>
          <p>License: MIT | Support: support@gracefit.com</p>
        </div>
        <div style={styles.footerSocial}>
          <a
            href="#"
            style={styles.socialLink}
            aria-label="Facebook"
            target="_blank"
            rel="noreferrer"
          >
            <i className="bi bi-facebook"></i>
          </a>
          <a
            href="#"
            style={styles.socialLink}
            aria-label="Instagram"
            target="_blank"
            rel="noreferrer"
          >
            <i className="bi bi-instagram"></i>
          </a>
          <a
            href="#"
            style={styles.socialLink}
            aria-label="Twitter"
            target="_blank"
            rel="noreferrer"
          >
            <i className="bi bi-twitter"></i>
          </a>
        </div>
      </footer>

      {/* Chatbot */}
      <button
        style={styles.chatButton}
        aria-label="Toggle Chatbot"
        onClick={() => setChatOpen(!chatOpen)}
      >
        💬
      </button>

      {chatOpen && (
        <div style={styles.chatWindow} role="dialog" aria-modal="true">
          <div style={styles.chatHeader}>GraceFit Chat</div>
          <div style={styles.chatBody}>
            {chatMessages.map((msg, i) => (
              <div
                key={i}
                style={{
                  marginBottom: 8,
                  textAlign: msg.from === "bot" ? "left" : "right",
                  fontWeight: msg.from === "bot" ? "normal" : "bold",
                }}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <div style={styles.chatInputContainer}>
            <input
              type="text"
              aria-label="Chat input"
              style={styles.chatInput}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleChatSend();
              }}
              autoFocus
            />
            <button
              onClick={handleChatSend}
              style={styles.chatSendButton}
              aria-label="Send message"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
