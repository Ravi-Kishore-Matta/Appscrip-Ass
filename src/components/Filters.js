import React from "react";

const Filters = ({ onFilter }) => {
  const styles = {
    aside: {
      width: "220px",
      borderRight: "1px solid #e5e5e5",
      padding: "20px 16px",
      fontFamily: "Arial, sans-serif",
    },
    title: {
      fontSize: "16px",
      fontWeight: "600",
      marginBottom: "16px",
    },
    button: {
      display: "block",
      width: "100%",
      textAlign: "left",
      padding: "10px 0",
      background: "none",
      border: "none",
      borderBottom: "1px solid #f0f0f0",
      fontSize: "14px",
      cursor: "pointer",
    },
  };

  return (
    <aside style={styles.aside}>
      <h2 style={styles.title}>FILTERS</h2>

      <button style={styles.button} onClick={() => onFilter("all")}>
        All
      </button>

      <button style={styles.button} onClick={() => onFilter("men's clothing")}>
        Men
      </button>

      <button style={styles.button} onClick={() => onFilter("women's clothing")}>
        Women
      </button>

      <button style={styles.button} onClick={() => onFilter("electronics")}>
        Electronics
      </button>

      <button style={styles.button} onClick={() => onFilter("jewelery")}>
        Jewellery
      </button>
    </aside>
  );
};

export default Filters;
