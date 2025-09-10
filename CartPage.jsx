import React from "react";
import { useCart } from "../context/CartContext";

const CartPage = () => {
  const { cart, removeFromCart } = useCart();

  // Example buy handler (replace with your logic)
  const handleBuy = (item) => {
    alert(`You bought: ${item.name}`);
    // You can add your checkout logic here
  };

  return (
    <div className="max-w-3xl mx-auto py-10">
      <h2 className="text-3xl font-bold mb-6 text-blue-700">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <ul className="space-y-6">
          {cart.map((item) => (
            <li key={item.id} className="flex items-center gap-6 bg-white p-4 rounded shadow">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded" />
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-gray-600">{item.description}</p>
                <div className="mt-2 text-blue-600 font-bold">{item.price}</div>
                <div className="mt-1 text-gray-700">Quantity: {item.quantity}</div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="text-lg font-bold mb-2 text-black">
                  ₹{(parseInt(item.price.replace(/[^\d]/g, "")) * item.quantity).toLocaleString()}
                </div>
                <button
                  onClick={() => handleBuy(item)}
                  className="px-3 py-1 bg-black text-white rounded hover:bg-gray-900 transition mb-1"
                  style={{ fontWeight: "bold" }}
                >
                  Buy
                </button>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="px-3 py-1 bg-white text-black border border-gray-300 rounded hover:bg-gray-100 transition"
                  style={{ fontWeight: "bold" }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CartPage;