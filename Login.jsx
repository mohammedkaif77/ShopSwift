import React, { useState } from "react";

const Login = ({ onClose }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can add real authentication here
    alert(`Logged in as: ${email}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-indigo-200 via-blue-300 to-blue-600 bg-opacity-95 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md relative border-0">
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-blue-700 text-3xl font-bold"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <div className="flex flex-col items-center mb-6">
          <div className="bg-gradient-to-tr from-blue-500 to-indigo-400 rounded-full p-4 mb-2 shadow-lg">
            {/* Modern login icon */}
            <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-white">
              <circle cx="12" cy="8" r="4" stroke="white" strokeWidth="2" fill="#3b82f6" />
              <ellipse cx="12" cy="17" rx="7" ry="4" stroke="white" strokeWidth="2" fill="#6366f1" />
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold mb-1 text-blue-700">Sign In</h2>
          <p className="text-gray-500 mb-2 text-sm">Access your ShopSwift account</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-5 py-3 border-2 border-blue-100 rounded-xl focus:outline-none focus:border-blue-500 transition bg-blue-50"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-5 py-3 border-2 border-blue-100 rounded-xl focus:outline-none focus:border-blue-500 transition bg-blue-50"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-3 rounded-xl font-bold text-lg shadow hover:from-blue-600 hover:to-indigo-700 transition"
          >
            Login
          </button>
        </form>
        <div className="flex justify-between items-center mt-4">
          <a href="#" className="text-blue-600 hover:underline text-sm">
            Forgot password?
          </a>
          <span className="text-gray-400">|</span>
          <a href="#" className="text-blue-600 hover:underline text-sm">
            Sign up
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;