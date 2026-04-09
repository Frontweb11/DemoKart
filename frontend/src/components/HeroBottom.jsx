import React from "react";
import { Link } from "react-router-dom";

const HeroBottom = () => {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Best Deals on <span className="text-blue-600">DemoKart</span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Discover top quality products at affordable prices. Shop
            electronics, fashion, and accessories with fast delivery across
            Pakistan.
          </p>

          <div className="mt-8">
            <Link to="/products">
              <button className="inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 text-white text-base font-semibold shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:brightness-110">
                Explore Deals
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  ➜
                </span>
              </button>
            </Link>
          </div>

          {/* FEATURE HIGHLIGHTS */}
          <div className="mt-10 flex gap-6 text-sm text-gray-600">
            <span>🚚 Fast Delivery</span>
            <span>💳 Secure Payment</span>
            <span>⭐ Quality Products</span>
          </div>
        </div>

        {/* RIGHT SIDE PRODUCT PREVIEW */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
              alt="Laptop"
              className="rounded-lg mb-3"
            />
            <h3 className="font-semibold text-gray-800">Gaming Laptop</h3>
            <p className="text-blue-600 font-bold">Rs 145,000</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
              alt="Phone"
              className="rounded-lg mb-3"
            />
            <h3 className="font-semibold text-gray-800">Smartphone</h3>
            <p className="text-blue-600 font-bold">Rs 78,500</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
              alt="Watch"
              className="rounded-lg mb-3"
            />
            <h3 className="font-semibold text-gray-800">Smart Watch</h3>
            <p className="text-blue-600 font-bold">Rs 12,999</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
              alt="Headphones"
              className="rounded-lg mb-3"
            />
            <h3 className="font-semibold text-gray-800">Headphones</h3>
            <p className="text-blue-600 font-bold">Rs 6,499</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBottom;
