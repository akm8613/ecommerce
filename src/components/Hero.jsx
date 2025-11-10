import React from "react";
import { Link } from "react-router-dom";

// ✅ If your file exists, use: import heroImage from "../assets/hero-banner.jpg";
// ✅ Otherwise, use this hosted image URL:
const heroImage =
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80";

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        height: "600px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        color: "#fff",
        textAlign: "center",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.6)",
        }}
      ></div>

      {/* Gradient Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to right, rgba(37,99,235,0.8), rgba(37,99,235,0.4))",
        }}
      ></div>

      {/* Text */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: "0 20px",
          maxWidth: "900px",
          animation: "fadeInUp 1s ease-out",
        }}
      >
        <h1
          style={{
            fontSize: "3.5rem",
            fontWeight: 700,
            marginBottom: "20px",
            letterSpacing: "-1px",
          }}
        >
          Elevate Your Style
        </h1>
        <p
          style={{
            fontSize: "1.25rem",
            maxWidth: "600px",
            margin: "0 auto 30px",
            color: "rgba(255,255,255,0.9)",
            lineHeight: "1.6",
          }}
        >
          Discover our curated collection of premium lifestyle and tech products.
        </p>
        <Link to="/products" style={{ textDecoration: "none" }}>
          <button
            style={{
              background: "#2563eb",
              color: "#fff",
              fontSize: "1.1rem",
              padding: "14px 40px",
              border: "none",
              borderRadius: "10px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => (e.target.style.background = "#1e3a8a")}
            onMouseLeave={(e) => (e.target.style.background = "#2563eb")}
          >
            Shop Now
          </button>
        </Link>
      </div>
    </section>
  );
}

/* ✅ Optional fade-in animation */
const style = document.createElement("style");
style.innerHTML = `
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(style);
