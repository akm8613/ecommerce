import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div
      className="product-card"
      style={{
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        overflow: "hidden",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.08)";
      }}
    >
      {/* Product Image */}
      <Link to={`/product/${product.id}`} style={{ textDecoration: "none" }}>
        <div
          style={{
            width: "100%",
            height: "250px",
            overflow: "hidden",
            background: "#f3f4f6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={product.image || product.img}
            alt={product.name || product.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.4s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
        </div>
      </Link>

      {/* Product Info */}
      <div style={{ padding: "16px" }}>
        <div
          style={{
            fontSize: "12px",
            textTransform: "uppercase",
            color: "#6b7280",
            marginBottom: "4px",
            letterSpacing: "0.05em",
          }}
        >
          {product.category}
        </div>

        <Link to={`/product/${product.id}`} style={{ textDecoration: "none" }}>
          <h3
            style={{
              fontSize: "1.1rem",
              fontWeight: 600,
              color: "#111827",
              marginBottom: "8px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#2563eb")}
            onMouseLeave={(e) => (e.target.style.color = "#111827")}
          >
            {product.name || product.title}
          </h3>
        </Link>

        <p style={{ fontSize: "1.2rem", fontWeight: 700, color: "#2563eb" }}>
          ₹{product.price?.toLocaleString("en-IN")}
        </p>
      </div>

      {/* Add to Cart Button */}
      <div style={{ padding: "0 16px 16px" }}>
        <button
          onClick={() => addToCart(product)}
          style={{
            width: "100%",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            padding: "10px 0",
            fontWeight: 600,
            borderRadius: "8px",
            transition: "background 0.3s ease",
          }}
          onMouseEnter={(e) => (e.target.style.background = "#1e3a8a")}
          onMouseLeave={(e) => (e.target.style.background = "#2563eb")}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
