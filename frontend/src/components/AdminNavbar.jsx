import React, { useState } from "react";
import {
  FaPlusCircle,
  FaListUl,
  FaTrashAlt,
  FaSignOutAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router";
import AdminAdd from "./AdminAdd";
import AdminList from "./AdminList";
import AdminRemove from "./AdminRemove";

const AdminNavbar = ({ setUserRole, setUser }) => {
  const [activeComp, setActiveComp] = useState("add");

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    setUserRole(null);
    setUser?.(false);
    navigate("/");
  };
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className="
          w-72
          bg-white
          border-r
          border-gray-200
          shadow-lg
          flex
          flex-col
        "
      >
        {/* Logo */}
        <div
          className="
            border-b
            border-gray-200
            px-8
            py-6
          "
        >
          <h1
            className="
              text-3xl
              font-extrabold
              tracking-wide
              text-orange-500
              cursor-pointer
            "
          >
            Food-Food
          </h1>
        </div>

        {/* Menu */}
        <div className="flex flex-col gap-3 p-5">
          {/* Add Items */}
          <div
            onClick={() => setActiveComp("add")}
            className="
              flex
              cursor-pointer
              items-center
              gap-4
              rounded-2xl
              px-5
              py-4
              text-gray-700
              transition
              duration-300
              hover:bg-orange-500
              hover:text-white
            "
          >
            <FaPlusCircle className="text-xl" />

            <span className="text-sm font-semibold">Add Items</span>
          </div>

          {/* List Items */}
          <div
            onClick={() => setActiveComp("list")}
            className="
              flex
              cursor-pointer
              items-center
              gap-4
              rounded-2xl
              px-5
              py-4
              text-gray-700
              transition
              duration-300
              hover:bg-orange-500
              hover:text-white
            "
          >
            <FaListUl className="text-xl" />

            <span className="text-sm font-semibold">List Items</span>
          </div>

          {/* Remove Items */}
          <div
            onClick={() => setActiveComp("remove")}
            className="
              flex
              cursor-pointer
              items-center
              gap-4
              rounded-2xl
              px-5
              py-4
              text-gray-700
              transition
              duration-300
              hover:bg-red-500
              hover:text-white
            "
          >
            <FaTrashAlt className="text-xl" />

            <span className="text-sm font-semibold">Remove Items</span>
          </div>

          {/* Logout */}
          <div
            onClick={handleLogout}
            className="
              flex
              cursor-pointer
              items-center
              gap-4
              rounded-2xl
              px-5
              py-4
              text-gray-700
              transition
              duration-300
              hover:bg-orange-500
              hover:text-white
            "
          >
            <FaSignOutAlt className="text-xl" />

            <span className="text-sm font-semibold">Logout</span>
          </div>
        </div>
      </aside>

      {/* Content */}
      <div className="flex-1 p-10">
        {activeComp === "add" && <AdminAdd />}

        {activeComp === "list" && <AdminList />}

        {activeComp === "remove" && <AdminRemove />}
      </div>
    </div>
  );
};

export default AdminNavbar;
