import React, { useContext } from "react";
import { useLocation } from "react-router";
import { StoreContext } from "../context/StoreContext";

const PlaceOrder = () => {
  const location = useLocation();
  const { cartItems, food_list } = useContext(StoreContext);

  const cartEntries = Object.entries(cartItems || {}).filter(([, q]) => q > 0);

  const getFood = (id) =>
    food_list.find((item) => String(item._id) === String(id));

  const cartItemsubtotal = cartEntries.reduce((sum, [id, qty]) => {
    const food = getFood(id);
    return sum + (food ? food.price * qty : 0);
  }, 0);

  const totalPrice = (cartItemsubtotal + 5).toFixed(2);
  return (
    <>
      <div
        className="
    mx-auto
    grid
    max-w-7xl
    grid-cols-1
    gap-10
    px-4
    py-12
    lg:grid-cols-2
  "
      >
        {/* Delivery Information */}
        <div
          className="
      rounded-3xl
      bg-white
      p-8
      shadow-xl
    "
        >
          <h3
            className="
        text-3xl
        font-extrabold
        text-gray-800
      "
          >
            Delivery Information
          </h3>

          <div className="mt-8 space-y-5">
            <input
              placeholder="Full Name"
              className="
          w-full
          rounded-2xl
          border
          border-gray-300
          px-4
          py-4
          text-sm
          outline-none
          transition
          duration-300
          focus:border-orange-500
          focus:ring-2
          focus:ring-orange-200
        "
            />

            <input
              placeholder="Email"
              className="
          w-full
          rounded-2xl
          border
          border-gray-300
          px-4
          py-4
          text-sm
          outline-none
          transition
          duration-300
          focus:border-orange-500
          focus:ring-2
          focus:ring-orange-200
        "
            />

            <input
              placeholder="Phone Number"
              className="
          w-full
          rounded-2xl
          border
          border-gray-300
          px-4
          py-4
          text-sm
          outline-none
          transition
          duration-300
          focus:border-orange-500
          focus:ring-2
          focus:ring-orange-200
        "
            />

            <input
              placeholder="Address"
              className="
          w-full
          rounded-2xl
          border
          border-gray-300
          px-4
          py-4
          text-sm
          outline-none
          transition
          duration-300
          focus:border-orange-500
          focus:ring-2
          focus:ring-orange-200
        "
            />

            <input
              placeholder="City"
              className="
          w-full
          rounded-2xl
          border
          border-gray-300
          px-4
          py-4
          text-sm
          outline-none
          transition
          duration-300
          focus:border-orange-500
          focus:ring-2
          focus:ring-orange-200
        "
            />
          </div>
        </div>

        {/* Cart Totals */}
        <div
          className="
      h-fit
      rounded-3xl
      bg-white
      p-8
      shadow-xl
    "
        >
          <h3
            className="
        text-3xl
        font-extrabold
        text-gray-800
      "
          >
            Cart Totals
          </h3>

          <div className="mt-8 space-y-5">
            {/* Subtotal */}
            <div className="flex items-center justify-between border-b pb-4">
              <span className="text-sm font-medium text-gray-600">
                Subtotal
              </span>

              <span className="text-sm font-bold text-gray-800">
                $
                {location.state?.cartItemsubtotal ??
                  cartItemsubtotal.toFixed(2)}
              </span>
            </div>

            {/* Delivery Fee */}
            <div className="flex items-center justify-between border-b pb-4">
              <span className="text-sm font-medium text-gray-600">
                Delivery Fee
              </span>

              <span className="text-sm font-bold text-gray-800">$5.00</span>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-lg font-bold text-gray-800">Total</span>

              <span className="text-2xl font-extrabold text-orange-500">
                ${location.state?.totalPrice ?? totalPrice}
              </span>
            </div>
          </div>

          {/* Checkout Button */}
          <button
            className="
        mt-8
        w-full
        rounded-2xl
        bg-orange-500
        px-4
        py-4
        text-sm
        font-semibold
        text-white
        transition
        duration-300
        hover:bg-orange-600
      "
          >
            Place Order
          </button>
        </div>
      </div>
    </>
  );
};

export default PlaceOrder;
