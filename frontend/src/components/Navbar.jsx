import React from "react";
import { IoSearchSharp, IoCartSharp } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { useNavigate } from "react-router";

const Navbar = ({ openLogin, setUser }) => {
  const navigate = useNavigate();

  return (
    <nav className="w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="text-2xl font-extrabold tracking-wide text-orange-500 cursor-pointer"
        >
          Food-Food
        </div>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <li
            onClick={() => navigate("/")}
            className="cursor-pointer transition hover:text-orange-500"
          >
            Home
          </li>
          <li className="cursor-pointer transition hover:text-orange-500">
            <a href="#menu">Menu</a>
          </li>

          <li className="cursor-pointer transition hover:text-orange-500">
            <a href="#footer">Contact Us</a>
          </li>
        </ul>

        {/* Icons */}
        <div className="flex items-center gap-4 text-2xl text-gray-700">
          <button className="rounded-full p-2 transition hover:bg-orange-100 hover:text-orange-500">
            <a href="#menu">
              <IoSearchSharp />
            </a>
          </button>

          <button
            onClick={() => navigate("/cart")}
            className="relative rounded-full p-2 transition hover:bg-orange-100 hover:text-orange-500"
          >
            <IoCartSharp />

            {/* Cart Badge */}
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs text-white"></span>
          </button>

          {localStorage.getItem("token") ? (
            <button
              onClick={() => {
                localStorage.removeItem("token");
                setUser?.(false);
                navigate("/");
              }}
              className="rounded-full font-medium p-2 transition hover:bg-orange-100 hover:text-orange-500"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={openLogin}
              className="rounded-full font-medium p-2 transition hover:bg-orange-100 hover:text-orange-500"
            >
              Login
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      <div className="border-t border-gray-100 md:hidden">
        <ul className="flex items-center justify-around py-3 text-sm font-medium text-gray-700">
          <li className="cursor-pointer hover:text-orange-500">Home</li>
          <li className="cursor-pointer hover:text-orange-500">Menu</li>
          <li className="cursor-pointer hover:text-orange-500">App</li>
          <li className="cursor-pointer hover:text-orange-500">Contact</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
