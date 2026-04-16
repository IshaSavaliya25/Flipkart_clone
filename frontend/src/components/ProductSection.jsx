import React from "react";

export default function ProductSection({ title, products }) {
  return (
    <div className="bg-white m-4 p-4 shadow-sm">

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <button className="bg-blue-500 text-white px-4 py-1 text-sm">
          VIEW ALL
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto">

        {products.map((p, i) => (
          <div key={i} className="min-w-[180px] text-center cursor-pointer">

            <img src={p.image} className="h-32 mx-auto object-contain" />

            <p className="text-sm mt-2">{p.name}</p>

            <p className="text-green-600 font-semibold">
              From ₹{p.price}
            </p>

          </div>
        ))}

      </div>
    </div>
  );
}