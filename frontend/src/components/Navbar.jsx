import React from "react";
import { Link, useNavigate } from "react-router-dom";
import newRequest from "../utils/newRequest.js";

const Navbar = () => {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const handleLogout = () => {
    newRequest.post("/auth/logout");
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="w-[1400px] mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-green-600">
          Auth_App
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6 text-gray-700 font-medium">
          {!currentUser ? (
            <>
              <Link
                to="/"
                className="hover:text-green-600 transition-colors duration-200"
              >
                Home
              </Link>
              <Link
                to="/login"
                className="hover:text-green-600 transition-colors duration-200"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="hover:text-green-600 transition-colors duration-200"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/dashboard"
                className="hover:text-green-600 transition-colors duration-200"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="hover:text-red-500 transition-colors duration-200"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
