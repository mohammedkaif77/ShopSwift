// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./components/landingpage";
import ProductList from "./components/ProductList";
import CartPage from "./components/CartPage";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";
import SearchResults from "./components/SearchResults";

function App() {
  const [searchTerm, setSearchTerm] = useState(""); // <-- Add this

  return (
    <CartProvider>
      <Router>
        <div className="bg-gray-50 min-h-screen flex flex-col">
          <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} /> {/* Pass as props */}
          <main className="max-w-7xl mx-auto px-4 flex-grow">
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <LandingPage />
                    <h1
                      id="products"
                      className="text-3xl font-bold text-center my-8 text-blue-700"
                    >
                      Featured Products
                    </h1>
                    <ProductList searchTerm={searchTerm} setSearchTerm={setSearchTerm} /> {/* Pass as props */}
                  </>
                }
              />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/search" element={<SearchResults />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;