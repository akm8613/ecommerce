import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { CartProvider } from "./hooks/useCart";
import { Toaster } from "sonner";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartProvider>
      <Toaster richColors position="top-right" />
      <App />
    </CartProvider>
  </React.StrictMode>
);
