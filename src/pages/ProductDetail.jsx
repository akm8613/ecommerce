import React from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../hooks/useCart";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === id);

  if (!product)
    return (
      <div style={{ textAlign: "center", padding: "60px" }}>
        <h2>Product not found 😕</h2>
      </div>
    );

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "20px" }}>
      <div style={{ display: "flex", gap: "40px" }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "400px",
            borderRadius: "12px",
            objectFit: "cover",
          }}
        />
        <div>
          <h1 style={{ fontSize: "2rem", marginBottom: "10px" }}>{product.name}</h1>
          <p style={{ color: "#6b7280", marginBottom: "20px" }}>{product.description}</p>
          <h3 style={{ color: "#2563eb", marginBottom: "20px" }}>
            ${product.price.toFixed(2)}
          </h3>
          <button
            onClick={() => addToCart(product)}
            style={{
              background: "#2563eb",
              color: "#fff",
              border: "none",
              padding: "12px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
