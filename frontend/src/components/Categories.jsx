import React from "react";

const categories = [
  "Grocery","Mobiles","Fashion","Electronics",
  "Home","Appliances","Travel","Beauty","Toys"
];

export default function Categories() {
  return (
    <div className="bg-white flex justify-between px-10 py-3 shadow-sm">
      {categories.map((c, i) => (
        <span key={i} className="text-sm font-medium cursor-pointer hover:text-blue-600">
          {c}
        </span>
      ))}
    </div>
  );
}