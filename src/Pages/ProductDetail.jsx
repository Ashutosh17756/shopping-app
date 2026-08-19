import React from "react";
import { Link, useParams } from "react-router-dom";
import { initialProducts } from "../Data/product";
import { ChevronLeft, Tag, Zap, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const product = initialProducts.find((item) => item.id === Number(id));
  const { addToCart } = useCart();

  if (!product) {
    return (
      <main className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl font-bold">Product not found</h1>
        <Link to="/" className="mt-5 text-orange-400 hover:text-orange-300 font-semibold">
          Back to Store
        </Link>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 md:px-8 bg-gray-900 min-h-screen rounded-2xl shadow-2xl my-8 p-6 md:p-12 border border-gray-800">
      <Link
        to="/"
        className="inline-flex items-center text-gray-400 hover:text-orange-400 transition mb-12 font-semibold text-lg"
      >
        <ChevronLeft className="w-6 h-6 mr-1" />
        Back to All Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="flex justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-w-[450px] h-[450px] object-cover rounded-2xl shadow-2xl border-4 border-gray-800"
          />
        </div>

        <div className="flex flex-col">
          <h1 className="text-4xl font-extrabold text-white mb-4 leading-tight tracking-tight">
            {product.name}
          </h1>
          <p className="text-3xl font-bold text-orange-500 mb-6">
            ₹{product.price.toFixed(2)}
          </p>

          <h2 className="text-xl font-bold text-gray-200 mb-4 border-b border-orange-900/50 pb-2 flex items-center gap-2">
            <Tag className="w-5 h-5 text-orange-500" />
            Product Overview
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            {product.description}
          </p>

          <ul className="space-y-3 text-gray-300 p-4 bg-gray-800 rounded-xl border border-gray-700">
            <li className="flex items-center gap-3 text-lg">
              <Zap className="w-5 h-5 text-orange-500" />
              High-Quality, Professional Grade Materials
            </li>
            <li className="flex items-center gap-3 text-lg">
              <Zap className="w-5 h-5 text-orange-500" />
              Comprehensive 1-Year Manufacturer Warranty
            </li>
            <li className="flex items-center gap-3 text-lg">
              <Zap className="w-5 h-5 text-orange-500" />
              Immediate Shipping For In-Stock Items
            </li>
          </ul>

          <div className="mt-7 space-y-4">
            <button
              type="button"
              onClick={() => addToCart(product)}
              className="w-full py-3 bg-orange-600 text-white font-bold rounded-full shadow-lg shadow-orange-800/50 hover:bg-orange-700 transition flex items-center justify-center gap-2 uppercase tracking-wider"
            >
              <ShoppingCart className="w-6 h-6" />
              Add to Cart
            </button>
            <Link
              to="/"
              className="w-full py-3 border-2 border-orange-600 text-orange-400 font-bold rounded-full hover:bg-orange-900/50 transition block text-center uppercase tracking-wider"
            >
              Keep Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;
