import React from "react";
import Navbar from "./components/Navbar";
import Categories from "./components/Categories";
import Banner from "./components/Banner";
import ProductSection from "./components/ProductSection";
import { products } from "./data/products";

function App() {
  return (
    <>
      <Navbar />
      <Categories />
      <Banner />

      <ProductSection title="Best of Electronics" products={products} />
      <ProductSection title="Top Deals" products={products} />
      <ProductSection title="Fashion Deals" products={products} />
    </>
  );
}

export default App;