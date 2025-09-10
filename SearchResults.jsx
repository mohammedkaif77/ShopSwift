import React from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "./ProductCard";
import { products } from "../data/products"; // Or wherever your products array is

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const SearchResults = () => {
  const query = useQuery();
  const q = query.get("q") || "";

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <section className="px-4 py-10 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
        Search Results for "{q}"
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 container mx-auto">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-3 text-center text-gray-500">
            No products found.
          </div>
        )}
      </div>
    </section>
  );
};

export default SearchResults;