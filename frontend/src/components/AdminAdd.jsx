import React from "react";
import { useState } from "react";
import axios from "../api/api";

const AdminAdd = () => {
  const [input, setInput] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: null,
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
      const formData = new FormData();
      formData.append("name", input.name);
      formData.append("description", input.description);
      formData.append("price", input.price);
      formData.append("category", input.category);
      if (input.image) {
        formData.append("image", input.image);
      }

      await axios.post("/food/add", formData);

      alert("Food added successfully");
      setInput({
        name: "",
        description: "",
        price: "",
        category: "",
        image: null,
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className="
    mx-auto
    max-w-3xl
    rounded-3xl
    bg-white
    p-8
    shadow-xl
  "
    >
      {/* Heading */}
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-gray-800">Add Food Item</h2>

        <p className="mt-2 text-sm text-gray-600">
          Fill in the details below to add a new food item.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Food Name */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Food Name
          </label>

          <input
            type="text"
            placeholder="Enter food name"
            name="name"
            value={input.name}
            onChange={handleChange}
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

        {/* Description */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Food Description
          </label>

          <textarea
            placeholder="Enter food description"
            name="description"
            value={input.description}
            onChange={handleChange}
            rows="4"
            className="
          w-full
          resize-none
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

        {/* Price + Category */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Price */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Food Price
            </label>

            <input
              type="number"
              placeholder="Enter price"
              name="price"
              value={input.price}
              onChange={handleChange}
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

          {/* Category */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Food Category
            </label>

            <input
              type="text"
              placeholder="Enter category"
              name="category"
              value={input.category}
              onChange={handleChange}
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

        {/* Image Upload */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Upload Food Image
          </label>

          <input
            type="file"
            name="image"
            onChange={(e) => setInput({ ...input, image: e.target.files[0] })}
            className="
          w-full
          cursor-pointer
          rounded-2xl
          border
          border-dashed
          border-orange-300
          bg-orange-50
          px-4
          py-4
          text-sm
          text-gray-700
          file:mr-4
          file:rounded-xl
          file:border-0
          file:bg-orange-500
          file:px-4
          file:py-2
          file:text-sm
          file:font-semibold
          file:text-white
          hover:file:bg-orange-600
        "
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="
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
          Add Food
        </button>
      </form>
    </div>
  );
};

export default AdminAdd;
