import React, { useState } from "react";
import newRequest from "../utils/newRequest";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await newRequest.post("/auth/register", {
        username,
        email,
        password,
      });
      localStorage.setItem("currentUser", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (error) {
      setError(error.response?.data?.message || "Something went wrong!");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-green-400 to-blue-500">
      {/* Outer container with fixed width */}
      <div className="w-[1400px] flex items-center justify-center">
        {/* Form box */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 w-[380px] bg-white shadow-xl rounded-2xl p-8"
        >
          <h1 className="text-2xl text-center font-bold text-gray-700 mb-2">
            Create Account
          </h1>

          {/* Username */}
          <div className="flex flex-col gap-1">
            <label
              className="text-gray-600 text-[16px] font-medium"
              htmlFor="username"
            >
              Username:
            </label>
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <label
              className="text-gray-600 text-[16px] font-medium"
              htmlFor="email"
            >
              Email:
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <label
              className="text-gray-600 text-[16px] font-medium"
              htmlFor="password"
            >
              Password:
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="p-3 bg-[#1dbf73] text-white rounded text-[18px] font-semibold hover:bg-[#17a865] transition-all"
          >
            Sign Up
          </button>

          {/* Error message */}
          {error && (
            <p className="text-red-500 text-center text-sm">{error}</p>
          )}

          {/* Already have account */}
          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-green-600 font-medium hover:underline cursor-pointer"
            >
              Sign In
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
