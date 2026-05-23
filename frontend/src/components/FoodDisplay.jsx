import React, { useContext, useEffect, useState } from "react";
import { StoreContext } from "../context/StoreContext";
import axios from "../api/api";

const FoodDisplay = ({ category }) => {
  // Dynamic backend foods
  const [foods, setFoods] = useState([]);

  // Static foods + cart state
  const { food_list, cartItems, setCartItems } = useContext(StoreContext);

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

  // Filter by category
  const filteredFood =
    category === "All"
      ? allFoods
      : allFoods.filter((item) => item.category === category);

  // Add to cart
  const addToCart = (id) => {
    setCartItems((prev) => ({
      ...prev,
      [id]: prev[id] ? prev[id] + 1 : 1,
    }));
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCartItems((prev) => ({
      ...prev,
      [id]: prev[id] > 0 ? prev[id] - 1 : 0,
    }));
  };

  return (
    <section
      id="menu"
      className="mx-auto max-w-7xl px-4 py-12 md:px-8 scroll-smooth"
    >
      {/* Heading */}
      <div className="mb-10">
        <h2 className="text-3xl font-extrabold text-gray-800 md:text-5xl">
          Food Menu
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 md:text-base">
          Explore our freshly prepared dishes made with quality ingredients and
          delivered fast to your doorstep.
        </p>
      </div>

      {/* Food Grid */}
      <div
        className="
          grid
          grid-cols-1
          gap-8
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
        "
      >
        {filteredFood.map((food) => {
          // Detect static vs dynamic image
          const imageUrl = food.image
            ? food.image.startsWith("http") || food.image.includes("assets")
              ? food.image
              : `http://localhost:5000/images/${food.image}`
            : "https://via.placeholder.com/400x300?text=No+Image";

          return (
            <div
              key={food._id}
              className="
                group
                overflow-hidden
                rounded-3xl
                bg-white
                shadow-md
                transition
                duration-300
                hover:-translate-y-2
                hover:shadow-2xl
              "
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={imageUrl}
                  alt={food.name}
                  className="
                    h-56
                    w-full
                    object-cover
                    transition
                    duration-500
                    group-hover:scale-110
                  "
                />
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Name */}
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold text-gray-800">
                    {food.name}
                  </h3>
                </div>

                {/* Price */}
                <span
                  className="
                    mt-4
                    inline-block
                    rounded-full
                    bg-orange-100
                    px-4
                    py-1
                    text-sm
                    font-bold
                    text-orange-500
                  "
                >
                  ${food.price}
                </span>

                {/* Description */}
                <p
                  className="
                    mt-4
                    text-sm
                    leading-6
                    text-gray-600
                  "
                >
                  {food.description}
                </p>

                {/* Counter */}
                <div
                  className="
                    mt-5
                    flex
                    items-center
                    gap-3
                    rounded-full
                    border
                    border-orange-200
                    bg-orange-50
                    px-3
                    py-2
                    shadow-sm
                  "
                >
                  {/* Minus */}
                  <button
                    onClick={() => removeFromCart(food._id)}
                    className="
                      flex
                      h-7
                      w-7
                      items-center
                      justify-center
                      rounded-full
                      bg-white
                      text-lg
                      font-bold
                      text-orange-500
                      shadow
                      transition
                      duration-300
                      hover:bg-orange-500
                      hover:text-white
                    "
                  >
                    -
                  </button>

                  {/* Count */}
                  <span
                    className="
                      min-w-[18px]
                      text-center
                      text-sm
                      font-bold
                      text-gray-800
                    "
                  >
                    {cartItems[food._id] || 0}
                  </span>

                  {/* Plus */}
                  <button
                    onClick={() => addToCart(food._id)}
                    className="
                      flex
                      h-7
                      w-7
                      items-center
                      justify-center
                      rounded-full
                      bg-white
                      text-lg
                      font-bold
                      text-orange-500
                      shadow
                      transition
                      duration-300
                      hover:bg-orange-500
                      hover:text-white
                    "
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FoodDisplay;
