import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="bg-blue-600 text-white min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Welcome to <span className="text-yellow-300">DemoKart</span>
          </h1>

          <p className="mt-6 text-lg text-blue-100">
            Pakistan’s best place to shop electronics, fashion and accessories
            at unbeatable prices.
          </p>

          <div className="mt-8 flex gap-4">
            <Link to="/products">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
                Start Shopping
              </button>
            </Link>

            <Link to="/products">
              <button className="border border-white px-8 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition">
                View Deals
              </button>
            </Link>
          </div>

          <div className="mt-10 flex gap-6 text-sm">
            <span>🚚 Free Delivery</span>
            <span>💳 Secure Payments</span>
            <span>⭐ Top Quality</span>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f"
            alt="shopping"
            className="rounded-xl shadow-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
