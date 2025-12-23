import React from "react";
import ProductCard from "./ProductCard";

const ProductGrid = ({ products }) => {
  const styles = {
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "24px",
      flex: 1,
    },
  };

  return (
    <section style={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
};

export default ProductGrid;
