import React from "react";

const HeroSection = () => {
  return (
    <section className="px-4 py-4 md:px-8 md:py-6">
      <div
        className="
    relative
    flex
    min-h-[85vh]
    items-center
    overflow-hidden
    rounded-3xl

    mx-4
    mt-3
    mb-10

    md:mx-8
    md:mt-6
    md:mb-2

    px-6
    md:px-12

    bg-cover
    bg-center
  "
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 max-w-2xl text-white">
          <h2
            className="
              text-4xl
              font-extrabold
              leading-tight
              md:text-6xl
            "
          >
            Order Your Favourite Food Here
          </h2>

          <p
            className="
              mt-6
              text-sm
              leading-7
              text-gray-200
              md:text-lg
            "
          >
            Discover delicious meals delivered straight to your doorstep. Fresh
            ingredients, fast delivery, and endless options to satisfy every
            craving.
          </p>

          <button
            className="
              mt-8
              rounded-full
              bg-orange-500
              px-8
              py-3
              text-sm
              font-semibold
              text-white
              shadow-lg
              transition
              duration-300
              hover:bg-orange-600
              hover:scale-105
              md:text-base
            "
          >
            <a href="#menu">View Menu</a>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
