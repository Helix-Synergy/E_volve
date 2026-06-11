import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!role) {
      toast.warning("Please select login type ⚠️");
      return;
    }

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/login`,
        { ...form, role }   // sending role also (optional but better)
      );

      localStorage.setItem("token", res.data.token);

      toast.success("Login Successful 🎉");

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (error) {
      toast.error(error.response?.data?.message || "Login Failed ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 px-4">

      <ToastContainer position="top-center" autoClose={2000} />

      <div className="bg-white/20 backdrop-blur-lg shadow-2xl rounded-2xl p-6 md:p-10 w-full max-w-md border border-white/30">

        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
          Welcome Back
        </h2>

        {/* Dropdown */}
        <div className="mb-6">
          <label className="block text-white mb-2 font-medium">
            Login Type
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Select Login Type</option>
            <option value="reader">Reader Login</option>
            <option value="contributor">Contributor Login</option>
          </select>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-white mb-2 font-medium">
              Email
            </label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-white mb-2 font-medium">
              Password
            </label>

            <div className="relative">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-indigo-500 pr-12"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-sm text-gray-600 hover:text-black"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold text-lg shadow-lg hover:scale-105 transform transition duration-300 cursor-pointer"
          >
            Login
          </button>
        </form>

        <p className="text-center text-white mt-6 text-sm cursor-pointer">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="underline cursor-pointer hover:text-gray-200 cursor-pointer"
          >
            Signup
          </span>
        </p>

      </div>
    </div>
  );
};

export default Login;