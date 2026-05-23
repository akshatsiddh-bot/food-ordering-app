import React, { useState } from "react";
import axios from "../api/api";

const Signup = ({ setUser, setUserRole, closeSignup, openLogin }) => {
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("/user/signup", input);
      if (res.data.success) {
        console.log(res.data, "signup success");
        closeSignup();
        openLogin?.();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <button
          onClick={closeSignup}
          className="absolute right-5 top-4 text-3xl font-bold text-gray-500 transition duration-300 hover:text-black"
          type="button"
        >
          ×
        </button>

        <h2 className="text-center text-3xl font-extrabold text-gray-800">
          Create an account
        </h2>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              value={input.name}
              onChange={handleChange}
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition duration-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              value={input.email}
              onChange={handleChange}
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition duration-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              value={input.password}
              onChange={handleChange}
              type="password"
              placeholder="Create a password"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition duration-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-orange-600"
          >
            Sign up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
