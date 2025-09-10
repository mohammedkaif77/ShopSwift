import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4">
        <div className="text-center md:text-left text-sm mb-2 md:mb-0">
          © {new Date().getFullYear()}{" "}
          <span className="font-bold">ShopSwift</span>. All rights reserved.
        </div>
        <div className="flex gap-4 justify-center">
          <a
            href="mailto:support@shopswift.com"
            className="hover:underline text-gray-300"
          >
            Contact
          </a>
          <a
            href="/privacy"
            className="hover:underline text-gray-300"
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            className="hover:underline text-gray-300"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
