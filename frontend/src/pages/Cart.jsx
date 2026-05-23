import React, { useContext, useEffect, useState } from "react";

import { StoreContext } from "../context/StoreContext";

import { useNavigate } from "react-router";

import axios from "../api/api";

const Cart = () => {
  const navigate = useNavigate();

  // Dynamic backend foods
  const [foods, setFoods] = useState([]);

  // Static foods + cart state
  const { cartItems, food_list, setCartItems } = useContext(StoreContext);

  // Fetch backend foods
  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const res = await axios.get("/food/list");

        setFoods(res.data.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchFoods();
  }, []);

  // Combine static + dynamic foods
  const allFoods = [...food_list, ...foods];

  // Cart entries
  const cartEntries = Object.entries(cartItems).filter(([, qty]) => qty > 0);

  // Find food item
  const getFood = (id) =>
    allFoods.find((item) => String(item._id) === String(id));

  // Remove from cart
  const removeFromCart = (id) => {
    setCartItems((prev) => {
      const quantity = prev[id] || 0;

      if (quantity <= 1) {
        const next = { ...prev };

        delete next[id];

        return next;
      }

      return {
        ...prev,
        [id]: quantity - 1,
      };
    });
  };

  // Calculate subtotal
  const subtotal = cartEntries.reduce((sum, [id, quantity]) => {
    const food = getFood(id);

    return sum + (food ? food.price * quantity : 0);
  }, 0);

  // Empty cart
  if (cartEntries.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-gray-800 md:text-5xl">
            Your Cart
          </h2>

          <p className="mt-4 text-sm text-gray-600 md:text-base">
            Your cart is empty. Add some items from the menu first.
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Cart Table */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-gray-800 md:text-5xl">
            Your Cart
          </h2>

          <p className="mt-4 text-sm text-gray-600 md:text-base">
            Review your selected items before checkout.
          </p>
        </div>

        <div className="overflow-x-auto rounded-3xl bg-white shadow-lg">
          <table className="min-w-full border-collapse">
            <thead className="bg-orange-500 text-white">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Item
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Title
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Price
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Quantity
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Total
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Remove
                </th>
              </tr>
            </thead>

            <tbody>
              {cartEntries.map(([id, quantity]) => {
                const food = getFood(id);

                if (!food) return null;

                // Detect image type
                const imageUrl =
                  food.image?.startsWith("http") ||
                  food.image?.includes("assets")
                    ? food.image
                    : `http://localhost:5000/images/${food.image}`;

                return (
                  <tr
                    key={id}
                    className="
                      border-b
                      border-gray-200
                      hover:bg-gray-50
                    "
                  >
                    {/* Image */}
                    <td className="px-6 py-4">
                      <img
                        src={imageUrl}
                        alt={food.name}
                        className="
                          h-20
                          w-20
                          rounded-xl
                          object-cover
                        "
                      />
                    </td>

                    {/* Name */}
                    <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                      {food.name}
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4 text-sm text-gray-600">
                      ${food.price}
                    </td>

                    {/* Quantity */}
                    <td className="px-6 py-4">
                      <span
                        className="
                          rounded-full
                          bg-orange-100
                          px-4
                          py-1
                          text-sm
                          font-semibold
                          text-orange-500
                        "
                      >
                        {quantity}
                      </span>
                    </td>

                    {/* Total */}
                    <td className="px-6 py-4 text-sm font-bold text-gray-800">
                      ${(food.price * quantity).toFixed(2)}
                    </td>

                    {/* Remove */}
                    <td className="px-6 py-4">
                      <button
                        onClick={() => removeFromCart(id)}
                        className="
                          rounded-xl
                          bg-red-500
                          px-4
                          py-2
                          text-sm
                          font-semibold
                          text-white
                          transition
                          duration-300
                          hover:bg-red-600
                        "
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Cart Total */}
      <div
        className="
          mt-10
          mx-auto
          w-full
          max-w-md
          rounded-3xl
          bg-white
          p-6
          shadow-xl
        "
      >
        <h3 className="text-2xl font-extrabold text-gray-800">Cart Total</h3>

        <div className="mt-6 space-y-4">
          {/* Subtotal */}
          <div className="flex items-center justify-between border-b pb-3">
            <span className="text-sm font-medium text-gray-600">Subtotal</span>

            <span className="text-sm font-bold text-gray-800">
              ${subtotal.toFixed(2)}
            </span>
          </div>

          {/* Delivery */}
          <div className="flex items-center justify-between border-b pb-3">
            <span className="text-sm font-medium text-gray-600">
              Delivery Fee
            </span>

            <span className="text-sm font-bold text-gray-800">$5.00</span>
          </div>

          {/* Total */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-lg font-bold text-gray-800">Total</span>

            <span className="text-lg font-extrabold text-orange-500">
              ${(subtotal + 5).toFixed(2)}
            </span>
          </div>
        </div>

        {/* Checkout */}
        <button
          onClick={() =>
            navigate("/place-order", {
              state: {
                subtotal: subtotal.toFixed(2),
                totalPrice: (subtotal + 5).toFixed(2),
              },
            })
          }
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
          Proceed to Checkout
        </button>
      </div>
    </>
  );
};

export default Cart;

// import React, { useContext } from "react";
// import { StoreContext } from "../context/StoreContext";
// import { useNavigate } from "react-router";

// const Cart = () => {
//   const navigate = useNavigate();

//   const { cartItems, food_list, setCartItems } = useContext(StoreContext);

//   const cartEntries = Object.entries(cartItems).filter(([, qty]) => qty > 0);

//   const getFood = (id) =>
//     food_list.find((item) => String(item._id) === String(id));

//   const removeFromCart = (id) => {
//     setCartItems((prev) => {
//       const quantity = prev[id] || 0;
//       if (quantity <= 1) {
//         const next = { ...prev };
//         delete next[id];
//         return next;
//       }
//       return { ...prev, [id]: quantity - 1 };
//     });
//   };

//   const subtotal = cartEntries.reduce((sum, [id, quantity]) => {
//     const food = getFood(id);
//     return sum + (food ? food.price * quantity : 0);
//   }, 0);

//   if (cartEntries.length === 0) {
//     return (
//       <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
//         <div className="mb-10">
//           <h2 className="text-3xl font-extrabold text-gray-800 md:text-5xl">
//             Your Cart
//           </h2>
//           <p className="mt-4 text-sm text-gray-600 md:text-base">
//             Your cart is empty. Add some items from the menu first.
//           </p>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <>
//       <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
//         <div className="mb-10">
//           <h2 className="text-3xl font-extrabold text-gray-800 md:text-5xl">
//             Your Cart
//           </h2>
//           <p className="mt-4 text-sm text-gray-600 md:text-base">
//             Review your selected items before checkout.
//           </p>
//         </div>

//         <div className="overflow-x-auto rounded-3xl bg-white shadow-lg">
//           <table className="min-w-full border-collapse">
//             <thead className="bg-orange-500 text-white">
//               <tr>
//                 <th className="px-6 py-4 text-left text-sm font-semibold">
//                   Item
//                 </th>
//                 <th className="px-6 py-4 text-left text-sm font-semibold">
//                   Title
//                 </th>
//                 <th className="px-6 py-4 text-left text-sm font-semibold">
//                   Price
//                 </th>
//                 <th className="px-6 py-4 text-left text-sm font-semibold">
//                   Quantity
//                 </th>
//                 <th className="px-6 py-4 text-left text-sm font-semibold">
//                   Total
//                 </th>
//                 <th className="px-6 py-4 text-left text-sm font-semibold">
//                   Remove
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {cartEntries.map(([id, quantity]) => {
//                 const food = getFood(id);
//                 if (!food) return null;

//                 return (
//                   <tr
//                     key={id}
//                     className="border-b border-gray-200 hover:bg-gray-50"
//                   >
//                     <td className="px-6 py-4">
//                       <img
//                         src={food.image}
//                         alt={food.name}
//                         className="h-20 w-20 rounded-xl object-cover"
//                       />
//                     </td>
//                     <td className="px-6 py-4 text-sm font-semibold text-gray-800">
//                       {food.name}
//                     </td>
//                     <td className="px-6 py-4 text-sm text-gray-600">
//                       ${food.price}
//                     </td>
//                     <td className="px-6 py-4">
//                       <span className="rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-orange-500">
//                         {quantity}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 text-sm font-bold text-gray-800">
//                       ${(food.price * quantity).toFixed(2)}
//                     </td>
//                     <td className="px-6 py-4">
//                       <button
//                         onClick={() => removeFromCart(id)}
//                         className="rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white transition duration-300 hover:bg-red-600"
//                       >
//                         Remove
//                       </button>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </section>
//       <div
//         className="
//     mt-10
//     mx-auto
//     w-full
//     max-w-md
//     rounded-3xl
//     bg-white
//     p-6
//     shadow-xl
//   "
//       >
//         {/* Heading */}
//         <h3 className="text-2xl font-extrabold text-gray-800">Cart Total</h3>

//         {/* Price Details */}
//         <div className="mt-6 space-y-4">
//           {/* Subtotal */}
//           <div className="flex items-center justify-between border-b pb-3">
//             <span className="text-sm font-medium text-gray-600">Subtotal</span>

//             <span className="text-sm font-bold text-gray-800">
//               ${subtotal.toFixed(2)}
//             </span>
//           </div>

//           {/* Delivery */}
//           <div className="flex items-center justify-between border-b pb-3">
//             <span className="text-sm font-medium text-gray-600">
//               Delivery Fee
//             </span>

//             <span className="text-sm font-bold text-gray-800">$5.00</span>
//           </div>

//           {/* Total */}
//           <div className="flex items-center justify-between pt-2">
//             <span className="text-lg font-bold text-gray-800">Total</span>

//             <span className="text-lg font-extrabold text-orange-500">
//               ${(subtotal + 5).toFixed(2)}
//             </span>
//           </div>
//         </div>

//         {/* Button */}
//         <button
//           onClick={() =>
//             navigate("/place-order", {
//               state: {
//                 cartItemsubtotal: cartItemsubtotal.toFixed(2),
//                 totalPrice: (subtotal + 5).toFixed(2),
//               },
//             })
//           }
//           className="
//       mt-8
//       w-full
//       rounded-2xl
//       bg-orange-500
//       px-4
//       py-4
//       text-sm
//       font-semibold
//       text-white
//       transition
//       duration-300
//       hover:bg-orange-600
//     "
//         >
//           Proceed to Checkout
//         </button>
//       </div>
//     </>
//   );
// };

// export default Cart;
