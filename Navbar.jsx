import React, { useState } from "react";
import Login from "./Login"; // Make sure Login.jsx exists in the same folder
import { useCart } from "../context/CartContext";
import Cart from "./cart";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ searchTerm, setSearchTerm }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <>
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 30px",
          height: "60px",
          backgroundColor: "#1a1a1a",
          color: "#f5f5f5",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        {/* Logo */}
        <div style={{ fontSize: "28px", fontWeight: "bold", cursor: "pointer" }}>
          <Link to="/" style={{ color: "#f5f5f5", textDecoration: "none" }}>
            ShopSwift
          </Link>
        </div>

        {/* Hamburger for mobile */}
        <div
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            fontSize: "28px",
            cursor: "pointer",
            display: "none",
            userSelect: "none",
          }}
          className="hamburger"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          &#9776;
        </div>

        {/* Navigation links */}
        <ul
          className="nav-links"
          style={{
            display: "flex",
            gap: "30px",
            listStyle: "none",
            margin: 0,
            padding: 0,
            fontWeight: 500,
            fontSize: "16px",
            userSelect: "none",
          }}
        >
          {["Home", "Shop", "Deals", "About Us", "Contact"].map((item) => (
            <li key={item} style={{ position: "relative" }}>
              <Link
                to={item === "Home" ? "/" : "/" + item.toLowerCase().replace(/\s/g, "")}
                style={{
                  color: "#f5f5f5",
                  textDecoration: "none",
                  paddingBottom: "4px",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#ff6f61")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#f5f5f5")}
              >
                {item}
              </Link>
              {/* Underline effect on hover */}
              <span
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: 0,
                  height: "2px",
                  backgroundColor: "#ff6f61",
                  transition: "width 0.3s ease",
                }}
                className="underline"
              ></span>
            </li>
          ))}
        </ul>

        {/* Search + User + Cart */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            minWidth: "200px",
            justifyContent: "flex-end",
          }}
        >
          <form onSubmit={handleSearch} style={{ display: "inline" }}>
            <input
              type="text"
              placeholder="Search products..."
              aria-label="Search products"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                padding: "6px 10px",
                borderRadius: "20px",
                border: "none",
                outline: "none",
                fontSize: "14px",
                width: "150px",
                transition: "width 0.3s ease",
                color: "#000",
                backgroundColor: "#fff",
              }}
              onFocus={(e) => (e.target.style.width = "250px")}
              onBlur={(e) => (e.target.style.width = "150px")}
            />
          </form>

          {/* Attractive login icon */}
          <span
            style={{ cursor: "pointer", display: "flex", alignItems: "center" }}
            aria-label="User Account Login"
            title="Login"
            onClick={() => setShowLogin(true)}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="url(#user-gradient)"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                background: "linear-gradient(135deg, #3b82f6 60%, #a78bfa 100%)",
                borderRadius: "50%",
                padding: "4px",
                boxShadow: "0 2px 8px #3b82f655",
              }}
            >
              <defs>
                <linearGradient id="user-gradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#a78bfa" />
                </linearGradient>
              </defs>
              <circle cx="12" cy="8" r="4" fill="white" />
              <ellipse cx="12" cy="17" rx="7" ry="4" fill="white" />
              <circle cx="12" cy="8" r="3" fill="url(#user-gradient)" />
              <ellipse cx="12" cy="17" rx="6" ry="3" fill="url(#user-gradient)" />
            </svg>
          </span>
          <span
            style={{ color: "#f5f5f5", fontSize: "22px", cursor: "pointer", position: "relative" }}
            aria-label="Shopping Cart"
            title="Cart"
          >
            <Link to="/cart" style={{ color: "inherit", textDecoration: "none" }}>
              🛒
              {cart.length > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-8px",
                    right: "-10px",
                    background: "#3b82f6",
                    color: "#fff",
                    borderRadius: "50%",
                    padding: "2px 7px",
                    fontSize: "12px",
                    fontWeight: "bold",
                    lineHeight: 1,
                  }}
                >
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </Link>
          </span>
        </div>

        {/* Responsive styling */}
        <style>{`
          nav ul li:hover .underline {
            width: 100%;
          }
          @media (max-width: 768px) {
            .hamburger {
              display: block !important;
            }
            .nav-links {
              position: absolute;
              top: 60px;
              left: 0;
              right: 0;
              background-color: #1a1a1a;
              flex-direction: column;
              align-items: center;
              gap: 15px;
              padding: 15px 0;
              display: ${menuOpen ? "flex" : "none"};
              z-index: 999;
            }
            nav input {
              width: 100px !important;
            }
          }
        `}</style>
      </nav>
      {showLogin && <Login onClose={() => setShowLogin(false)} />}
      {showCart && (
        <div
          style={{
            position: "absolute",
            top: "60px",
            right: "30px",
            background: "#fff",
            color: "#222",
            borderRadius: "8px",
            boxShadow: "0 4px 16px #0002",
            zIndex: 2000,
            minWidth: "320px",
            padding: "20px"
          }}
        >
          <Cart />
          <button
            style={{
              marginTop: "10px",
              background: "#3b82f6",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              padding: "6px 16px",
              cursor: "pointer"
            }}
            onClick={() => setShowCart(false)}
          >
            Close
          </button>
        </div>
      )}
    </>
  );
};

export default Navbar;
