import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { initialProducts } from "../Data/product";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("wdm-cart") || "[]"));
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem("wdm-wishlist") || "[]"));
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem("wdm-theme") || "dark");
  const products = initialProducts;

  useEffect(() => localStorage.setItem("wdm-cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("wdm-wishlist", JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => {
    localStorage.setItem("wdm-theme", theme);
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);

  const showToast = (message, type = "success") => {
    setToast({ message, type, id: Date.now() });
    window.clearTimeout(window.__wdmToast);
    window.__wdmToast = window.setTimeout(() => setToast(null), 2200);
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      return existing
        ? prev.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...prev, { ...product, quantity: 1 }];
    });
    showToast(`${product.name} added to cart`);
  };

  const removeFromCart = (productId, removeAll = false) => {
    setCart((prev) => {
      const item = prev.find((x) => x.id === productId);
      if (!item) return prev;
      if (removeAll || item.quantity === 1) return prev.filter((x) => x.id !== productId);
      return prev.map((x) => x.id === productId ? { ...x, quantity: x.quantity - 1 } : x);
    });
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((x) => x.id === product.id);
      showToast(exists ? "Removed from wishlist" : "Saved to wishlist", exists ? "info" : "success");
      return exists ? prev.filter((x) => x.id !== product.id) : [...prev, product];
    });
  };

  const cartCount = useMemo(() => cart.reduce((t, x) => t + x.quantity, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((t, x) => t + x.price * x.quantity, 0), [cart]);

  return (
    <CartContext.Provider value={{ products, cart, addToCart, removeFromCart, clearCart, cartCount, cartTotal, wishlist, toggleWishlist, theme, setTheme, toast }}>
      {children}
      {toast && (
        <div key={toast.id} className="toast-notification" role="status">
          <span className="toast-dot" /> {toast.message}
        </div>
      )}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
