import React from "react";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { ShoppingCart, ChevronLeft, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, cartTotal, cartCount } = useCart();

  return (
    <main className="container mx-auto px-4 md:px-8 pt-8 pb-12">
      <div className="flex items-center mb-10">
        <Link
          to="/"
          className="flex items-center text-gray-400 hover:text-orange-400 transition font-semibold text-lg"
        >
          <ChevronLeft className="w-6 h-6 mr-1" />
          <span>Back to Store</span>
        </Link>
      </div>

      <h2 className="text-4xl font-extrabold text-white mb-10 tracking-tight">
        Shopping Cart ({cartCount})
      </h2>

      {cart.length === 0 ? (
        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-12 text-center">
          <ShoppingCart className="w-16 h-16 text-orange-400 mx-auto mb-5" />
          <h3 className="text-2xl font-bold mb-2">Your cart is empty</h3>
          <p className="text-gray-400 mb-6">Add some products to continue.</p>
          <Link
            to="/"
            className="inline-flex px-7 py-3 bg-orange-600 rounded-full font-bold hover:bg-orange-700 transition"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="lg:col-span-1 p-8 bg-gray-900 rounded-2xl shadow-2xl sticky top-20 h-fit border border-gray-800">
            <h3 className="text-2xl font-bold text-white pb-4 border-b border-gray-700">
              Order Total
            </h3>

            <div className="space-y-4 text-gray-400 pt-5">
              <div className="flex justify-between text-lg">
                <span>Subtotal:</span>
                <span className="font-semibold text-white">
                  ₹{cartTotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-lg">
                <span>Shipping:</span>
                <span className="font-semibold text-green-400">Free</span>
              </div>
              <div className="flex justify-between pt-6 border-t border-gray-700">
                <span className="text-xl font-extrabold text-white">
                  Estimated Total:
                </span>
                <span className="text-xl font-extrabold text-orange-400">
                  ₹{cartTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-7 w-full py-4 bg-orange-600 text-white font-extrabold text-lg rounded-full shadow-lg shadow-orange-800/50 hover:bg-orange-700 transition flex items-center justify-center gap-2 uppercase tracking-wider"
            >
              <Zap />
              <span>Proceed Securely</span>
            </Link>
            <p className="text-xs text-gray-500 text-center mt-4">
              All transactions are encrypted and secure.
            </p>
          </div>
        </div>
      )}
    </main>
  );
};

export default Cart;
