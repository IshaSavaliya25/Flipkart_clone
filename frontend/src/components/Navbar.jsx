import React from "react";
import { FaShoppingCart } from "react-icons/fa";

export default function Navbar() {
  return (
    <div className="bg-[#2874f0] text-white flex items-center px-6 py-2 sticky top-0 z-50">

      <div className="flex flex-col mr-6">
        <span className="font-bold text-lg">Flipkart</span>
        <span className="text-xs italic">
          Explore <span className="text-yellow-300">Plus</span>
        </span>
      </div>

      <input
        type="text"
        placeholder="Search for products, brands and more"
        className="flex-1 p-2 text-black rounded-sm outline-none"
      />

      <div className="flex items-center gap-6 ml-6">
        <button className="bg-white text-[#2874f0] px-6 py-1 font-semibold">
          Login
        </button>
        <span>Become a Seller</span>
        <span>More</span>

        <div className="flex items-center gap-2 cursor-pointer">
          <FaShoppingCart />
          Cart
        </div>
      </div>
    </div>
  );
}