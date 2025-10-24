import React, { useEffect, useState } from "react";
import { FaShoppingCart, FaUser, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
import UserMenu from "./UserMenu";
import { useCart } from "../context/CartContext";
import { useSearch } from "../context/SearchContext"; // ✅ import context

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { cart } = useCart();
  const { searchText, setSearchText } = useSearch(); // ✅ get global searchText

  useEffect(() => {
    const checkAuth = () => {
      const user = localStorage.getItem("user");
      setIsLoggedIn(!!user);
    };

    checkAuth();
    window.addEventListener("authChanged", checkAuth);
    return () => window.removeEventListener("authChanged", checkAuth);
  }, []);

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-gray-800 cursor-pointer">
          ShopEase
        </div>

        {/* Search Bar */}
        <div className="flex-1 mx-6 hidden md:flex relative">
          <FaSearch className="absolute left-4 top-3 text-gray-400" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)} // ✅ update global state
            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none"
            placeholder=""
          />

          {searchText === "" && (
            <div className="absolute left-10 top-2.5 text-gray-400 pointer-events-none">
              <TypeAnimation
                sequence={[
                  "Search for Shoes 👟",
                  2000,
                  "Search for Laptops 💻",
                  2000,
                  "Search for Watches ⌚",
                  2000,
                ]}
                wrapper="span"
                cursor={true}
                repeat={Infinity}
              />
            </div>
          )}
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-6">
          {isLoggedIn ? (
            <UserMenu />
          ) : (
            <Link
              to="/login"
              className="flex items-center text-gray-700 hover:text-gray-900"
            >
              <FaUser className="mr-2" /> Login
            </Link>
          )}

          {/* Cart Icon */}
          <Link to="/cart" className="relative cursor-pointer">
            <FaShoppingCart size={22} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
