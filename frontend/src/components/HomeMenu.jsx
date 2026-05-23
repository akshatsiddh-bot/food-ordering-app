import React, { useState, useEffect } from "react";
import { menuList } from "../assets/db";
import axios from "../api/api";

const HomeMenu = ({ category, setCategory }) => {
  const [food, setFood] = useState([]);

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const res = await axios.get("/food/list");
        setFood(res.data.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchFood();
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      {/* Heading */}
      <div className="max-w-3xl">
        <h1 className="text-3xl font-extrabold text-gray-800 md:text-5xl">
          Explore Our Menu Category
        </h1>

        <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
          Choose from a wide variety of delicious dishes crafted to satisfy
          every craving. From fast food to healthy meals, everything is made
          fresh and delivered quickly.
        </p>
      </div>

      {/* Menu List */}
      <div
        className="
          mt-10
          grid
          grid-cols-2
          gap-6
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-6
        "
      >
        {/* All Category Card */}
        <div
          onClick={() => setCategory("All")}
          className="
    group
    cursor-pointer
    rounded-2xl
    bg-gray-500
    p-4
    shadow-md
    transition
    duration-300
    hover:-translate-y-2
    hover:shadow-xl
  "
        >
          {/* Image */}
          <div
            className="
      flex
      h-28
      w-28
      items-center
      justify-center
      rounded-full
      bg-white
      mx-auto
      text-4xl
      font-extrabold
      text-orange-500
      transition
      duration-300
      group-hover:scale-110
    "
          >
            🍽
          </div>

          {/* Name */}
          <p
            className="
      mt-4
      text-center
      text-sm
      font-semibold
      text-white
      md:text-base
    "
          >
            All
          </p>
        </div>
        {menuList.map((item, index) => {
          return (
            <div
              onClick={() => setCategory(item.menu_name)}
              key={index}
              className="
                group
                cursor-pointer
                rounded-2xl
                bg-white
                p-4
                shadow-md
                transition
                duration-300
                hover:-translate-y-2
                hover:shadow-xl
              "
            >
              {/* Image */}
              <div className="overflow-hidden rounded-full">
                <img
                  src={item.menu_image}
                  alt={item.menu_name}
                  className="
                    h-28
                    w-28
                    mx-auto
                    object-cover
                    transition
                    duration-300
                    group-hover:scale-110
                  "
                />
              </div>

              {/* Name */}
              <p
                className="
                  mt-4
                  text-center
                  text-sm
                  font-semibold
                  text-gray-700
                  md:text-base
                "
              >
                {item.menu_name}
              </p>
            </div>
          );
        })}
        {food.map((item) => {
          const imageUrl = item.image
            ? item.image.startsWith("http") || item.image.includes("assets")
              ? item.image
              : `http://localhost:5000/images/${item.image}`
            : "https://via.placeholder.com/112?text=No+Image";

          return (
            <div
              onClick={() => setCategory(item.category)}
              key={item._id}
              className="
                group
                cursor-pointer
                rounded-2xl
                bg-white
                p-4
                shadow-md
                transition
                duration-300
                hover:-translate-y-2
                hover:shadow-xl
              "
            >
              {/* Image */}
              <div className="overflow-hidden rounded-full">
                <img
                  src={imageUrl}
                  alt={item.name}
                  className="
                    h-28
                    w-28
                    mx-auto
                    object-cover
                    transition
                    duration-300
                    group-hover:scale-110
                  "
                />
              </div>

              {/* Name */}
              <p
                className="
                  mt-4
                  text-center
                  text-sm
                  font-semibold
                  text-gray-700
                  md:text-base
                "
              >
                {item.name}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HomeMenu;
