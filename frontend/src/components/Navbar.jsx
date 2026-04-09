import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ShoppingCart01Icon,
  Logout01Icon,
  Menu01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";

import axios from "axios";
import { useDispatch } from "react-redux";
import { setUser } from "@/redux/userSlice";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");

  const { totalQuantity } = useSelector((state) => state.cart);

  useEffect(() => {
    const loadUser = () => {
      const userData = localStorage.getItem("user");
      if (userData) {
        try {
          setUser(JSON.parse(userData));
        } catch (error) {
          console.log("Error parsing user data");
          setUser(null);
        }
      }
      setIsLoading(false);
    };

    loadUser();

    const handleClickOutside = (e) => {
      if (!e.target.closest(".profile-dropdown")) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    const accessToken = localStorage.getItem("accessToken");

    if (!accessToken) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      localStorage.removeItem("refreshToken");
      setUser(null);
      setIsProfileOpen(false);
      navigate("/login");
      return;
    }

    try {
      await axios.post(
        "http://localhost:8000/api/v1/users/logout",
        {},
        { headers: { Authorization: `Bearer ${accessToken}` } },
      );

      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      localStorage.removeItem("refreshToken");
      setUser(null);
      setIsProfileOpen(false);

      toast.success("Logged out successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      console.error(
        "Logout API failed:",
        error.response?.data || error.message,
      );

      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      localStorage.removeItem("refreshToken");
      setUser(null);
      setIsProfileOpen(false);

      toast.error("Logout failed, but you've been logged out locally");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    }
  };

  const firstNameRaw =
    user?.name?.split(" ")[0] ||
    user?.email?.split("@")[0].replace(/[0-9]/g, "") ||
    "Guest";

  const firstName =
    firstNameRaw.charAt(0).toUpperCase() + firstNameRaw.slice(1);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg sticky top-0 z-50">
      <div className="w-full px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2 hover:scale-105 transition-transform duration-200 flex-shrink-0"
          >
            <div className="text-3xl">🛒</div>
            <span className="text-2xl font-bold text-white hidden sm:inline">
              DemoKart
            </span>
            <span className="text-2xl font-bold text-white sm:hidden">DK</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Main navigation card */}
            <div className="flex items-center space-x-4 bg-blue-400 bg-opacity-50 rounded-lg px-6 py-2 backdrop-blur-sm border border-blue-300 shadow-lg hover:bg-opacity-60 transition-all duration-200">
              <Link
                to="/"
                className="text-white hover:text-blue-100 transition-colors duration-200 font-semibold relative group text-sm"
              >
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
              </Link>
              <span className="text-blue-200">|</span>
              <Link
                to="/products"
                className="text-white hover:text-blue-100 transition-colors duration-200 font-semibold relative group text-sm"
              >
                Products
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
              </Link>
            </div>

            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative p-2 text-white hover:bg-blue-400 rounded-lg transition-all duration-200 hover:scale-110"
            >
              <HugeiconsIcon icon={ShoppingCart01Icon} size={24} />
              <span className="absolute top-1 right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-md">
                {totalQuantity}
              </span>
            </Link>

            {/* ✅ Seller Dashboard Link – only for admin */}
            {!isLoading && user && user.role === "admin" && (
              <Link
                to="/my-products"
                className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-all duration-200 font-semibold shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <span>📦</span> Sell
              </Link>
            )}

            {/* User section with role badge */}
            {!isLoading && user ? (
              <div className="flex items-center gap-3">
                <div className="text-white font-semibold text-sm">
                  <div
                    onClick={() => navigate(`/profile/${user._id}`)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white text-blue-600 rounded-full font-semibold text-sm cursor-pointer shadow-md hover:bg-blue-50 hover:shadow-lg transition-all duration-200"
                  >
                    <span className="bg-blue-600 text-white w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold">
                      {firstName.charAt(0)}
                    </span>
                    <div className="text-left">
                      <div>Hello, {firstName}</div>
                      <div className="text-xs text-blue-500">
                        {user.role === "admin" ? "Admin" : "Customer"}
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-lg bg-white text-blue-600 hover:bg-blue-50 transition-all duration-200 font-semibold shadow-md hover:shadow-lg"
                >
                  Logout
                </button>
              </div>
            ) : (
              !isLoading && (
                <Link to="/login">
                  <Button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold shadow-md hover:shadow-lg transition-all duration-200">
                    Login
                  </Button>
                </Link>
              )
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-3">
            <Link
              to="/cart"
              className="relative p-2 text-white hover:bg-blue-400 rounded-lg transition-all duration-200"
            >
              <HugeiconsIcon icon={ShoppingCart01Icon} size={24} />
              <span className="absolute top-1 right-1 bg-red-500 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center text-[10px]">
                0
              </span>
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-white hover:bg-blue-400 rounded-lg transition-all duration-200"
            >
              {isMenuOpen ? (
                <HugeiconsIcon icon={Cancel01Icon} size={24} />
              ) : (
                <HugeiconsIcon icon={Menu01Icon} size={24} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-blue-400 animate-in slide-in-from-top duration-200">
            <div className="pt-4 space-y-3">
              <Link
                to="/"
                className="block px-4 py-2 text-white hover:bg-blue-400 rounded-lg transition-colors duration-200 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                🏠 Home
              </Link>
              <Link
                to="/products"
                className="block px-4 py-2 text-white hover:bg-blue-400 rounded-lg transition-colors duration-200 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                🛍️ Products
              </Link>

              {/* ✅ Seller link in mobile – only for admin */}
              {!isLoading && user && user.role === "admin" && (
                <Link
                  to="/my-products"
                  className="block px-4 py-2 text-white hover:bg-blue-400 rounded-lg transition-colors duration-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  📦 Sell
                </Link>
              )}

              {!isLoading && user ? (
                <>
                  <div className="px-4 py-3 bg-white text-blue-600 rounded-lg mx-2">
                    <p className="text-sm font-medium">Welcome back!</p>
                    <p className="font-semibold text-lg">{firstName}</p>
                    <p className="text-xs text-blue-500 mt-1">
                      {user.role === "admin" ? "Admin" : "Customer"}
                    </p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full mx-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 font-medium"
                  >
                    <HugeiconsIcon icon={Logout01Icon} size={18} />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                !isLoading && (
                  <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full mx-2 bg-white text-blue-600 hover:bg-blue-50 font-semibold">
                      Login
                    </Button>
                  </Link>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
