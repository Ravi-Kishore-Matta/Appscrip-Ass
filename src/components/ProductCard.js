import React from "react";

const ProductCard = ({ product }) => {
  const styles = {
    card: {
      border: "1px solid #e5e5e5",
      padding: "16px",
      display: "flex",
      flexDirection: "column",
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#fff",
    },
    imageWrapper: {
      height: "200px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: "12px",
    },
    image: {
      maxHeight: "100%",
      maxWidth: "100%",
      objectFit: "contain",
    },
    title: {
      fontSize: "14px",
      fontWeight: "500",
      marginBottom: "8px",
      lineHeight: "1.4",
    },
    price: {
      fontSize: "14px",
      fontWeight: "600",
      marginBottom: "12px",
    },
    button: {
      marginTop: "auto",
      padding: "10px",
      background: "#000",
      color: "#fff",
      border: "none",
      fontSize: "13px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.card}>
      <div style={styles.imageWrapper}>
        <img
          src={product.image}
          alt={product.title}
          style={styles.image}
        />
      </div>

      <h3 style={styles.title}>{product.title}</h3>
      <p style={styles.price}>${product.price}</p>
      <button style={styles.button}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
