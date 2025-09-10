import React from "react";

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        /* <h1 className="text-2xl font-bold text-blue-600">🛍️ ShopSwift</h1> */
        <nav className="space-x-6 text-gray-600 font-medium">
          <a href="#" className="hover:text-blue-600">Home</a>
          <a href="#" className="hover:text-blue-600">Products</a>
          <a href="#" className="hover:text-blue-600">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
