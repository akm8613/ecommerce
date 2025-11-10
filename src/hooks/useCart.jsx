import React, { createContext, useContext, useState } from "react";
import { toast } from "sonner"; // 👈 Sonner for beautiful popups

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        toast.success(`Updated quantity for ${product.name}`, {
          duration: 2000,
          position: "bottom-center",
          style: { background: "#fef3c7", color: "#78350f", fontWeight: "600" },
        });
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      toast.success(`🛒 Added ${product.name} to your cart!`, {
        duration: 2500,
        position: "bottom-center",
        style: {
          background: "#ecfdf5",
          color: "#065f46",
          fontWeight: "600",
          border: "1px solid #a7f3d0",
          borderRadius: "10px",
        },
      });
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    toast(`❌ Item removed`, { position: "bottom-center" });
  };

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
