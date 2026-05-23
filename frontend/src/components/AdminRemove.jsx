import React, { useState, useEffect } from "react";
import axios from "../api/api";

const AdminRemove = () => {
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

  const removeFood = async (id) => {
    try {
      await axios.delete("/food/remove", { data: { id } });
      setFood((current) => current.filter((item) => item._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="overflow-x-auto rounded-3xl bg-white p-6 shadow-xl">
      <table className="min-w-full border-collapse overflow-hidden rounded-2xl">
        {/* Table Head */}
        <thead className="bg-orange-500 text-white">
          <tr>
            <th className="px-6 py-4 text-left text-sm font-semibold">Image</th>
            <th className="px-6 py-4 text-left text-sm font-semibold">
              Food Name
            </th>
            <th className="px-6 py-4 text-left text-sm font-semibold">
              Description
            </th>
            <th className="px-6 py-4 text-left text-sm font-semibold">Price</th>
            <th className="px-6 py-4 text-left text-sm font-semibold">
              Category
            </th>
            <th className="px-6 py-4 text-center text-sm font-semibold">
              Action
            </th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {food.map((item) => {
            return (
              <tr
                key={item._id}
                className="border-b border-gray-200 transition duration-300 hover:bg-orange-50"
              >
                {/* Image */}
                <td className="px-6 py-4">
                  <img
                    src="https://media.istockphoto.com/id/1316145932/photo/table-top-view-of-spicy-food.jpg?s=612x612&w=0&k=20&c=eaKRSIAoRGHMibSfahMyQS6iFADyVy1pnPdy1O5rZ98="
                    alt=""
                    className="h-16 w-16 rounded-xl object-cover shadow-sm"
                  />
                </td>

                {/* Name */}
                <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                  {item.name}
                </td>

                {/* Description */}
                <td className="max-w-xs px-6 py-4 text-sm leading-6 text-gray-600">
                  {item.description}
                </td>

                {/* Price */}
                <td className="px-6 py-4 text-sm font-bold text-orange-500">
                  ${item.price}
                </td>

                {/* Category */}
                <td className="px-6 py-4">
                  <span className="rounded-full bg-orange-100 px-4 py-1 text-xs font-semibold text-orange-500">
                    {item.category}
                  </span>
                </td>

                {/* Remove Button */}
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => removeFood(item._id)}
                    className="rounded-xl bg-red-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition duration-300 hover:bg-red-600 hover:shadow-md"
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
  );
};

export default AdminRemove;
