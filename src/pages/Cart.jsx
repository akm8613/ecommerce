import React from "react";
import { useCart } from "../hooks/useCart";
import CartSummary from "../components/CartSummary";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  return (
    <div style={{ display: "flex", gap: "2rem", padding: "2rem" }}>
      {/* LEFT: Cart Items */}
      <div style={{ flex: 1 }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "1.5rem" }}>
          Your Cart
        </h1>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "1.5rem",
                borderBottom: "1px solid #e5e7eb",
                paddingBottom: "1rem",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "90px",
                  height: "90px",
                  borderRadius: "8px",
                  objectFit: "cover",
                  marginRight: "1rem",
                }}
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ fontWeight: 600 }}>{item.name}</h3>
                <p style={{ color: "#2563eb", fontWeight: 500 }}>
                  ₹{item.price.toLocaleString("en-IN")}
                </p>
                <div style={{ marginTop: "0.5rem" }}>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    style={{
                      padding: "4px 8px",
                      background: "#f3f4f6",
                      border: "none",
                      cursor: "pointer",
                      borderRadius: "4px",
                      marginRight: "8px",
                    }}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    style={{
                      padding: "4px 8px",
                      background: "#f3f4f6",
                      border: "none",
                      cursor: "pointer",
                      borderRadius: "4px",
                      marginLeft: "8px",
                    }}
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{
                      marginLeft: "1rem",
                      color: "#ef4444",
                      border: "none",
                      background: "transparent",
                      cursor: "pointer",
                      fontWeight: 500,
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* RIGHT: Summary */}
      <CartSummary />
    </div>
  );
}
