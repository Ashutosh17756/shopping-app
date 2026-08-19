import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, CreditCard, ShieldCheck } from "lucide-react";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!cart.length) return;
    clearCart();
    navigate("/order-confirmation", {
      state: { name: form.name, total: cartTotal },
    });
  };

  if (!cart.length) {
    return (
      <main className="container mx-auto px-4 md:px-8 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <Link to="/" className="text-orange-400 hover:text-orange-300 font-semibold">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 md:px-8 py-8 pb-12">
      <Link
        to="/cart"
        className="inline-flex items-center text-gray-400 hover:text-orange-400 font-semibold mb-8"
      >
        <ChevronLeft className="w-6 h-6 mr-1" />
        Back to Cart
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8"
        >
          <div className="flex items-center gap-3 mb-7">
            <CreditCard className="text-orange-400" />
            <h1 className="text-3xl font-extrabold">Checkout</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              ["name", "Full Name", "text"],
              ["email", "Email Address", "email"],
              ["phone", "Phone Number", "tel"],
              ["city", "City", "text"],
              ["pincode", "Pincode", "text"],
            ].map(([name, label, type]) => (
              <label key={name} className="block">
                <span className="block text-sm font-semibold text-gray-300 mb-2">
                  {label}
                </span>
                <input
                  required
                  type={type}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-700 bg-gray-800 p-3 text-white outline-none focus:border-orange-500"
                />
              </label>
            ))}

            <label className="block md:col-span-2">
              <span className="block text-sm font-semibold text-gray-300 mb-2">
                Delivery Address
              </span>
              <textarea
                required
                name="address"
                rows="4"
                value={form.address}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-700 bg-gray-800 p-3 text-white outline-none focus:border-orange-500 resize-none"
              />
            </label>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-green-400">
            <ShieldCheck className="w-5 h-5" />
            <span>Secure checkout • Your information stays protected.</span>
          </div>

          <button
            type="submit"
            className="mt-7 w-full py-4 bg-orange-600 rounded-full font-extrabold text-lg hover:bg-orange-700 transition"
          >
            Place Order • ₹{cartTotal.toFixed(2)}
          </button>
        </form>

        <aside className="bg-gray-900 border border-gray-800 rounded-2xl p-6 h-fit sticky top-20">
          <h2 className="text-2xl font-bold mb-5">Order Summary</h2>
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between gap-4 text-sm">
                <span className="text-gray-400 line-clamp-2">
                  {item.name} × {item.quantity}
                </span>
                <span className="font-semibold whitespace-nowrap">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-gray-700 flex justify-between text-xl font-extrabold">
            <span>Total</span>
            <span className="text-orange-400">₹{cartTotal.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Checkout;
