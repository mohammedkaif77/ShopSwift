// src/components/LandingPage.jsx
import React, { useState, useEffect } from "react";

const images = [
  {
    src: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
    alt: "Clothing",
  },
  {
    src: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80",
    alt: "Kids",
  },
  {
    src: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=600&q=80",
    alt: "Electronics",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    alt: "Home Appliances",
  },
];

const LandingPage = () => {
  const [current, setCurrent] = useState(0);

  // Automatically change slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const nextSlide = () => setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <section className="bg-white text-gray-800 py-20 px-4 text-center">
      <h2 className="text-4xl font-extrabold mb-4 text-blue-700">Shop Swiftly with ShopSwift</h2>
      <p className="text-lg mb-6 max-w-2xl mx-auto">
        Discover the best deals and a wide range of products right at your fingertips. Enjoy fast delivery, secure checkout, and top-rated support.
      </p>
      <div className="relative flex justify-center items-center mb-8">
        <button
          onClick={prevSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center shadow hover:bg-blue-700 transition z-10"
          aria-label="Previous"
        >
          &#8592;
        </button>
        <img
          src={images[current].src}
          alt={images[current].alt}
          className="w-full max-w-3xl h-80 object-cover rounded-2xl shadow-xl transition-all duration-500"
        />
        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center shadow hover:bg-blue-700 transition z-10"
          aria-label="Next"
        >
          &#8594;
        </button>
      </div>
      <div className="flex justify-center gap-2 mb-8">
        {images.map((_, idx) => (
          <span
            key={idx}
            className={`inline-block w-3 h-3 rounded-full ${idx === current ? "bg-blue-600" : "bg-gray-300"}`}
          />
        ))}
      </div>
      <a
        href="#products"
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-blue-700 transition"
      >
        Start Shopping
      </a>
    </section>
  );
};

export default LandingPage;
