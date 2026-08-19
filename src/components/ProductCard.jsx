import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Sparkles } from "lucide-react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ products }) => {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const saved = wishlist.some((item) => item.id === products.id);
  return (
    <article className="product-card group">
      <Link to={`/product/${products.id}`} className="relative block overflow-hidden rounded-t-[1.4rem]">
        <img src={products.image} alt={products.name} className="product-image" loading="lazy" />
        <div className="absolute top-3 left-3 sale-badge"><Sparkles className="w-3.5 h-3.5" /> TRENDING</div>
        <button type="button" onClick={(e) => { e.preventDefault(); toggleWishlist(products); }} className={`wishlist-button ${saved ? "saved" : ""}`} aria-label="Wishlist">
          <Heart className="w-5 h-5" fill={saved ? "currentColor" : "none"} />
        </button>
        <div className="price-chip">₹{products.price.toLocaleString("en-IN")}</div>
      </Link>
      <div className="p-5 flex flex-col grow">
        <div className="flex justify-between items-center gap-2 mb-2"><span className="category-chip">{products.category}</span><span className="rating">★ 4.8</span></div>
        <Link to={`/product/${products.id}`}><h3 className="text-xl font-extrabold line-clamp-1 hover:text-orange-400 transition">{products.name}</h3></Link>
        <p className="text-gray-400 text-sm mt-2 mb-5 line-clamp-2">{products.description}</p>
        <button onClick={() => addToCart(products)} className="primary-button mt-auto"><ShoppingCart className="w-5 h-5" /> Add to Cart</button>
      </div>
    </article>
  );
};
export default ProductCard;
