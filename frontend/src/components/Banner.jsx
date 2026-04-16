import React, { useEffect, useState } from "react";

const banners = [
  "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da",
  "https://images.unsplash.com/photo-1593642634367-d91a135587b5"
];

export default function Banner() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % banners.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white p-2">
      <img src={banners[index]} className="w-full h-[280px] object-cover rounded" />
    </div>
  );
}