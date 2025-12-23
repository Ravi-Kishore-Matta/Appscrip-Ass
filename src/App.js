import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";

const Home = ({ products, onFilter }) => (
  <main style={{ display: "flex", gap: "24px", padding: "40px 60px" }}>
    <Filters onFilter={onFilter} />
    <ProductGrid products={products} />
  </main>
);

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setFilteredProducts(data);
      });
  }, []);

  const filterByCategory = (category) => {
    category === "all"
      ? setFilteredProducts(products)
      : setFilteredProducts(products.filter(p => p.category === category));
  };

  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={<Home products={filteredProducts} onFilter={filterByCategory} />}
        />
        <Route
          path="/shop"
          element={<Home products={filteredProducts} onFilter={filterByCategory} />}
        />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
