import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

const Signup = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [passwordValid, setPasswordValid] = useState({
    length: false,
    capital: false,
    number: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "password") {
      setPasswordValid({
        length: value.length >= 6,
        capital: /[A-Z]/.test(value),
        number: /[0-9]/.test(value),
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!passwordValid.length || !passwordValid.capital || !passwordValid.number) {
      toast.error("Password does not meet requirements ❌");
      return;
    }

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/signup`,
        form
      );

      toast.success("Signup Successful 🎉");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      toast.error(error.response?.data?.message || "Signup Failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-indigo-700 flex flex-col items-center px-4 py-10">

      <ToastContainer position="top-center" autoClose={2000} />

      {/* Logo */}
      <div className="mb-6 flex flex-col items-center">
        <img
          src="/Images/e_volve.png"
          alt="Logo"
          className="w-28 md:w-36 drop-shadow-xl hover:scale-105 transition duration-300"
        />
        <h1 className="text-white text-xl md:text-2xl font-semibold mt-3 tracking-wide">
          Welcome to e-Volve
        </h1>
      </div>

      {/* Card */}
      <div className="bg-white/20 backdrop-blur-lg shadow-2xl rounded-2xl p-6 md:p-10 w-full max-w-md border border-white/30">

        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-6">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-white mb-2 font-medium">
              Full Name
            </label>
            <input
              name="name"
              type="text"
              placeholder="Enter your name"
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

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
              className="w-full px-4 py-3 rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-purple-500"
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
                className="w-full px-4 py-3 rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-purple-500 pr-12"
              />

              {/* Show/Hide Button */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-sm text-gray-600 hover:text-black"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {/* Password Rules */}
            <ul className="text-sm mt-3 space-y-1">
              <li className={`${passwordValid.length ? "text-green-300" : "text-red-300"}`}>
                • Minimum 6 characters
              </li>
              <li className={`${passwordValid.capital ? "text-green-300" : "text-red-300"}`}>
                • At least 1 Capital Letter
              </li>
              <li className={`${passwordValid.number ? "text-green-300" : "text-red-300"}`}>
                • At least 1 Number
              </li>
            </ul>

          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold text-lg shadow-lg hover:scale-105 transform transition duration-300 cursor-pointer"
          >
            Signup
          </button>
          <button
  type="button"
  onClick={() => navigate("/")}
  className="w-full py-3 rounded-lg bg-white text-purple-700 font-semibold text-lg shadow-lg hover:scale-105 transform transition duration-300 mt-3 cursor-pointer"
>
  Continue Without Login
</button>
        </form>

        <p className="text-center text-white mt-6 text-sm">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="underline cursor-pointer hover:text-gray-200"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
};

export default Signup;