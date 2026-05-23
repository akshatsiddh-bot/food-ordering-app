import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-20 bg-gray-900 text-white">
      {/* Main Footer */}
      <div
        id="footer"
        className="
          mx-auto
          grid
          max-w-7xl
          grid-cols-1
          gap-10
          px-6
          py-14
          md:grid-cols-2
          lg:grid-cols-4
        "
      >
        {/* Logo + Description */}
        <div>
          <h2 className="text-3xl font-extrabold text-orange-500">Food-Food</h2>

          <p className="mt-5 text-sm leading-7 text-gray-400">
            Delicious food delivered fast to your doorstep. Explore hundreds of
            dishes, restaurants, and cuisines all in one place.
          </p>

          {/* Social Icons */}
          <div className="mt-6 flex items-center gap-4">
            <div
              className="
                flex
                h-10
                w-10
                cursor-pointer
                items-center
                justify-center
                rounded-full
                bg-gray-800
                transition
                duration-300
                hover:bg-orange-500
              "
            >
              <FaFacebookF />
            </div>

            <div
              className="
                flex
                h-10
                w-10
                cursor-pointer
                items-center
                justify-center
                rounded-full
                bg-gray-800
                transition
                duration-300
                hover:bg-orange-500
              "
            >
              <FaInstagram />
            </div>

            <div
              className="
                flex
                h-10
                w-10
                cursor-pointer
                items-center
                justify-center
                rounded-full
                bg-gray-800
                transition
                duration-300
                hover:bg-orange-500
              "
            >
              <FaTwitter />
            </div>
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-xl font-bold">Company</h3>

          <ul className="mt-5 space-y-3 text-sm text-gray-400">
            <li className="cursor-pointer hover:text-orange-500">Home</li>
            <li className="cursor-pointer hover:text-orange-500">About Us</li>
            <li className="cursor-pointer hover:text-orange-500">Delivery</li>
            <li className="cursor-pointer hover:text-orange-500">
              Privacy Policy
            </li>
          </ul>
        </div>

        {/* Get Help */}
        <div>
          <h3 className="text-xl font-bold">Get Help</h3>

          <ul className="mt-5 space-y-3 text-sm text-gray-400">
            <li className="cursor-pointer hover:text-orange-500">FAQ</li>
            <li className="cursor-pointer hover:text-orange-500">Shipping</li>
            <li className="cursor-pointer hover:text-orange-500">Returns</li>
            <li className="cursor-pointer hover:text-orange-500">
              Order Status
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-bold">Contact</h3>

          <ul className="mt-5 space-y-3 text-sm text-gray-400">
            <li>+91 98765 4xxxx</li>
            <li>support@foodfood.com</li>
            <li>India</li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div
        className="
          border-t
          border-gray-800
          px-6
          py-5
          text-center
          text-sm
          text-gray-500
        "
      >
        © 2026 Food-Food. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
