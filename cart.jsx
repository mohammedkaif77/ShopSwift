import React from "react";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart } = useCart();
  console.log("Cart contents:", cart); // Add this line

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty</p>
      ) : (
        <ul className="space-y-3">
          {cart.map((item) => (
            <li key={item.id} className="flex justify-between border p-3 rounded bg-white">
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>{item.price} × {item.quantity} = ₹{(parseInt(item.price.replace(/[^\d]/g, "")) * item.quantity).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Cart;
