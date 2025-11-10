import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        background: "#f3f4f6",
        borderTop: "1px solid #e5e7eb",
        marginTop: "auto",
        padding: "40px 0 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 20px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "32px",
        }}
      >
        {/* Brand Section */}
        <div>
          <h3 style={{ fontWeight: "700", fontSize: "20px", marginBottom: "10px", color: "#2563eb" }}>
            ShopiCart 🛒
          </h3>
          <p style={{ fontSize: "14px", color: "#6b7280", lineHeight: "1.6" }}>
            Your destination for premium lifestyle and tech products.
          </p>
        </div>

        {/* Shop Section */}
        <div>
          <h4 style={{ fontWeight: "600", marginBottom: "12px" }}>Shop</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "14px", color: "#6b7280" }}>
            <li>
              <a href="#" style={linkStyle}>All Products</a>
            </li>
            <li>
              <a href="#" style={linkStyle}>New Arrivals</a>
            </li>
            <li>
              <a href="#" style={linkStyle}>Best Sellers</a>
            </li>
          </ul>
        </div>

        {/* Support Section */}
        <div>
          <h4 style={{ fontWeight: "600", marginBottom: "12px" }}>Support</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "14px", color: "#6b7280" }}>
            <li>
              <a href="#" style={linkStyle}>Contact Us</a>
            </li>
            <li>
              <a href="#" style={linkStyle}>Shipping Info</a>
            </li>
            <li>
              <a href="#" style={linkStyle}>Returns</a>
            </li>
          </ul>
        </div>

        {/* Company Section */}
        <div>
          <h4 style={{ fontWeight: "600", marginBottom: "12px" }}>Company</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "14px", color: "#6b7280" }}>
            <li>
              <a href="#" style={linkStyle}>About Us</a>
            </li>
            <li>
              <a href="#" style={linkStyle}>Careers</a>
            </li>
            <li>
              <a href="#" style={linkStyle}>Privacy Policy</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom copyright */}
      <div
        style={{
          borderTop: "1px solid #e5e7eb",
          marginTop: "40px",
          paddingTop: "20px",
          textAlign: "center",
          fontSize: "14px",
          color: "#6b7280",
        }}
      >
        <p>© 2025 ShopiCart. All rights reserved.</p>
      </div>
    </footer>
  );
};

const linkStyle = {
  color: "#6b7280",
  textDecoration: "none",
  transition: "color 0.3s",
  display: "block",
  marginBottom: "6px",
};

export default Footer;

