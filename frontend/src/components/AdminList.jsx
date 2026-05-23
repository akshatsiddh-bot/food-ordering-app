import React, { useState, useEffect } from "react";
import axios from "../api/api";

const AdminList = () => {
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
                    src="https://media.istockphoto.com/id/1829241109/photo/enjoying-a-brunch-together.jpg?s=612x612&w=0&k=20&c=9awLLRMBLeiYsrXrkgzkoscVU_3RoVwl_HA-OT-srjQ="
                    alt=""
                    className="h-16 w-16 rounded-xl object-cover"
                  />
                </td>

                {/* Name */}
                <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                  {item.name}
                </td>

                {/* Description */}
                <td className="max-w-xs px-6 py-4 text-sm text-gray-600">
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
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AdminList;
