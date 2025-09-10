// src/components/ProductCard.jsx
import React from "react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
	const { addToCart } = useCart();

	return (
		<div className="bg-white rounded-lg shadow-md p-4 flex flex-col">
			<img
				src={product.image}
				alt={product.name}
				className="w-full h-48 object-cover rounded"
			/>
			<h3 className="mt-4 text-lg font-semibold">{product.name}</h3>
			<p className="text-gray-600">{product.description}</p>
			<div className="mt-2 font-bold text-blue-600">{product.price}</div>
			<div className="mt-2 flex gap-2">
				<button
					onClick={() => addToCart(product)}
					className="flex-1 bg-white text-black border border-gray-300 py-2 rounded hover:bg-gray-100 transition"
				>
					Add to Cart
				</button>
				<button className="flex-1 bg-black text-white py-2 rounded hover:bg-gray-900 transition">
					Buy Now
				</button>
			</div>
		</div>
	);
};

export default ProductCard;