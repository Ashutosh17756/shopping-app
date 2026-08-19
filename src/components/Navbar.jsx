import React from "react";
import { Home, ShoppingCart, Heart, Sun, Moon } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cartCount, wishlist, theme, setTheme } = useCart();
  return (
    <header className="sticky top-0 z-50 glass-nav">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center gap-4">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="logo-orb"><Home className="w-6 h-6" /></span>
          <h1 className="text-2xl md:text-3xl font-black tracking-widest uppercase">WDM<span className="gradient-text">STORE</span></h1>
        </Link>
        <nav className="flex items-center gap-2">
          <div className="nav-pill"><Heart className="w-4 h-4" /><span>{wishlist.length}</span></div>
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="icon-button" aria-label="Toggle theme">
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
          <Link to="/cart" className="icon-button relative" aria-label="Shopping cart">
            <ShoppingCart />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
};
export default Navbar;
