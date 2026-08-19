import React from "react";
import { useCart } from "../context/CartContext";
import { X } from "lucide-react";

const CartItem = ({ item }) => {
  const { addToCart, removeFromCart } = useCart();

  const increaseQ = () => addToCart(item);
  const decreaseQ = () => removeFromCart(item.id);
  const removeItem = () => removeFromCart(item.id, true);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-5 p-4 sm:p-6 mb-4 bg-gray-900 rounded-xl shadow-2xl border border-gray-800 transition duration-300 hover:border-orange-600/50">
      <div className="flex items-center space-x-4 w-full sm:w-auto min-w-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-24 h-24 object-cover rounded-lg border border-gray-700 shrink-0"
        />
        <div className="grow min-w-0">
          <h3 className="text-xl font-bold text-white line-clamp-2">{item.name}</h3>
          <p className="text-lg text-orange-400 font-semibold mt-1">
            ₹{item.price.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
        <div className="flex items-center border border-gray-700 rounded-full overflow-hidden shadow-lg">
          <button
            type="button"
            onClick={decreaseQ}
            className="w-9 h-9 text-gray-300 bg-gray-800 hover:bg-gray-700 transition flex items-center justify-center text-lg"
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="w-10 text-center text-base font-bold text-white bg-gray-800">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={increaseQ}
            className="w-9 h-9 text-gray-300 bg-gray-800 hover:bg-gray-700 transition flex items-center justify-center text-lg"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <p className="font-extrabold text-orange-300 w-28 text-right">
          ₹{(item.price * item.quantity).toFixed(2)}
        </p>

        <button
          type="button"
          onClick={removeItem}
          className="p-3 bg-red-800/20 text-red-400 rounded-full hover:bg-red-800/40 transition shadow-md"
          aria-label={`Remove ${item.name}`}
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
