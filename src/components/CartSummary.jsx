import React, { useEffect } from "react";
import { useCart } from "../hooks/useCart";

export default function CartSummary() {
  const { cartTotal } = useCart();
  const subtotal = cartTotal;
  const shipping = 0;

  // ✅ Load Razorpay checkout script once
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleCheckout = async () => {
    if (subtotal <= 0) {
      alert("🛒 Your cart is empty!");
      return;
    }

    // ✅ Create Razorpay payment options
    const options = {
      key: "rzp_test_Re7kS0Lw9ubiXD", // 🔑 Replace with your Razorpay Test Key ID
      amount: subtotal * 100, // Amount in paise (₹1 = 100p)
      currency: "INR",
      name: "ShopiCart",
      description: "Order Payment - ShopiCart",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/7/72/Razorpay_logo.svg",
      handler: function (response) {
        // ✅ On successful payment
        alert(
          `✅ Payment Successful!\n\nPayment ID: ${response.razorpay_payment_id}`
        );
        // (Optional) Redirect to thank you page
        window.location.href = "/thankyou";
      },
      prefill: {
        name: "Ayushi Bhatia",
        email: "customer@example.com",
        contact: "9999999999",
      },
      notes: {
        address: "ShopiCart, India",
      },
      theme: {
        color: "#f45b38", // Orange theme
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "16px",
        padding: "40px 50px",
        backgroundColor: "#fff",
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        maxWidth: "750px",
        margin: "0 auto",
      }}
    >
      <h2
        style={{
          fontSize: "1.6rem",
          fontWeight: 700,
          marginBottom: "1.8rem",
          color: "#1f2937",
        }}
      >
        Order Summary
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "0.75rem",
        }}
      >
        <span style={{ color: "#6b7280" }}>Subtotal</span>
        <span style={{ color: "#111827", fontWeight: 500 }}>
          ₹{subtotal.toLocaleString("en-IN")}
        </span>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "1rem",
        }}
      >
        <span style={{ color: "#6b7280" }}>Shipping</span>
        <span style={{ color: "#10b981", fontWeight: 500 }}>Free</span>
      </div>

      <hr
        style={{
          border: "none",
          borderTop: "1px solid #e5e7eb",
          margin: "1.5rem 0",
        }}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "1.4rem",
          fontWeight: 700,
          marginBottom: "2.5rem",
        }}
      >
        <span>Total</span>
        <span>₹{subtotal.toLocaleString("en-IN")}</span>
      </div>

      <button
        onClick={handleCheckout}
        style={{
          backgroundColor: "#f45b38",
          color: "#fff",
          width: "100%",
          border: "none",
          borderRadius: "10px",
          padding: "24px 0",
          fontWeight: 600,
          fontSize: "1.1rem",
          letterSpacing: "0.3px",
          cursor: "pointer",
          transition: "all 0.3s ease",
          boxShadow: "0 4px 12px rgba(244, 91, 56, 0.3)",
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = "#e04c2d";
          e.target.style.boxShadow = "0 6px 14px rgba(224, 76, 45, 0.4)";
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = "#f45b38";
          e.target.style.boxShadow = "0 4px 12px rgba(244, 91, 56, 0.3)";
        }}
      >
        Proceed to Checkout
      </button>
    </div>
  );
}
