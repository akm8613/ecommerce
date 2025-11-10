import React, { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [list, setList] = useState(() => {
    try {
      const raw = localStorage.getItem("wishlist_v1");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("wishlist_v1", JSON.stringify(list));
  }, [list]);

  function toggleWishlist(product) {
    setList(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) return prev.filter(p => p.id !== product.id);
      return [...prev, product];
    });
  }

  function removeFromWishlist(productId) {
    setList(prev => prev.filter(p => p.id !== productId));
  }

  return (
    <WishlistContext.Provider value={{ list, toggleWishlist, removeFromWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
