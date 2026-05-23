import React, { useState } from "react";
import axios from "../api/api";
import { useNavigate } from "react-router";

const Login = ({ setUser, setUserRole, closeLogin, openSignup }) => {
  const navigate = useNavigate();

  const [input, setInput] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const handeSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("/user/login", input);
      if (res.data.success) {
        console.log(res.data, "login success");
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("userRole", res.data.user.role);
        setUser(true);
        setUserRole(res.data.user.role);
        closeLogin();
        if (res.data.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
      {/* Popup Box */}
      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={() => {
            closeLogin();
          }}
          className="absolute right-5 top-4 text-3xl font-bold text-gray-500 transition duration-300 hover:text-black"
        >
          ×
        </button>

        {/* Heading */}
        <h2 className="text-center text-3xl font-extrabold text-gray-800">
          Login
        </h2>

        {/* Form */}
        <form onSubmit={handeSubmit} className="mt-8 space-y-5">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Email
            </label>

            <input
              name="email"
              value={input.email}
              onChange={handleChange}
              id="email"
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition duration-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Password
            </label>

            <input
              name="password"
              value={input.password}
              onChange={handleChange}
              id="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition duration-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-orange-600"
          >
            Login
          </button>
        </form>

        {/* Signup */}
        <p className="mt-4 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={() => openSignup?.()}
            className="cursor-pointer font-semibold text-orange-500 hover:text-orange-600"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
