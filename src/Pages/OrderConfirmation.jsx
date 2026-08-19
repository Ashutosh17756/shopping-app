import React from "react";
import { Link, useLocation } from "react-router-dom";
import { CheckCircle2, ShoppingBag } from "lucide-react";

const OrderConfirmation = () => {
  const { state } = useLocation();

  return (
    <main className="container mx-auto px-4 md:px-8 py-16">
      <div className="max-w-2xl mx-auto text-center bg-gray-900 border border-gray-800 rounded-2xl p-8 md:p-12 shadow-2xl">
        <CheckCircle2 className="w-20 h-20 text-green-400 mx-auto mb-6" />
        <p className="text-orange-400 font-bold uppercase tracking-wider">
          Order Confirmed
        </p>
        <h1 className="text-4xl font-extrabold mt-2 mb-4">
          Thank you{state?.name ? `, ${state.name}` : ""}!
        </h1>
        <p className="text-gray-400 text-lg">
          Your order has been placed successfully.
        </p>

        {state?.total != null && (
          <div className="mt-7 bg-gray-800 rounded-xl p-5">
            <p className="text-gray-400">Order Total</p>
            <p className="text-3xl font-extrabold text-orange-400 mt-1">
              ₹{Number(state.total).toFixed(2)}
            </p>
          </div>
        )}

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 px-7 py-3 bg-orange-600 rounded-full font-bold hover:bg-orange-700 transition"
        >
          <ShoppingBag className="w-5 h-5" />
          Continue Shopping
        </Link>
      </div>
    </main>
  );
};

export default OrderConfirmation;
