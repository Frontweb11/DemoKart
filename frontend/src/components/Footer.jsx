import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold text-white">🛒 DemoKart</h2>
          <p className="mt-4 text-sm text-gray-400">
            DemoKart is your trusted online store in Pakistan. Shop electronics,
            fashion, and accessories with secure payments and fast delivery.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>

          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-white transition">
                Home
              </Link>
            </li>

            <li>
              <Link to="/products" className="hover:text-white transition">
                Products
              </Link>
            </li>

            <li>
              <Link to="/cart" className="hover:text-white transition">
                Cart
              </Link>
            </li>

            <li>
              <Link to="/login" className="hover:text-white transition">
                Login
              </Link>
            </li>
          </ul>
        </div>

        {/* CUSTOMER SUPPORT */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Customer Support
          </h3>

          <ul className="space-y-2 text-sm">
            <li>📞 +92 300 1234567</li>
            <li>📧 support@demokart.com</li>
            <li>📍 Karachi, Pakistan</li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Newsletter</h3>

          <p className="text-sm text-gray-400 mb-3">
            Subscribe to get special offers and updates.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-3 py-2 rounded-l-md text-white bg-gray-800 border border-gray-600 focus:outline-none"
            />

            <button className="bg-blue-600 px-4 py-2 rounded-r-md hover:bg-blue-700 transition text-white">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} DemoKart. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
