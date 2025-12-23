import React from "react";

const Header = () => {
  const styles = {
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 60px",
      borderBottom: "1px solid #eee",
      fontFamily: "Arial, sans-serif",
      position: "sticky",
      top: 0,
      background: "#fff",
      zIndex: 10,
    },
    logo: {
      fontSize: "20px",
      fontWeight: "600",
      letterSpacing: "1px",
    },
    nav: {
      display: "flex",
      gap: "30px",
    },
    link: {
      textDecoration: "none",
      color: "#000",
      fontSize: "14px",
      cursor: "pointer",
    },
  };

  const scrollToFooter = () => {
    const footer = document.getElementById("footer");
    footer?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header style={styles.header}>
      <div style={styles.logo}>Appscrip Store</div>

      <nav style={styles.nav}>
        <a href="/" style={styles.link}>Home</a>
        <a href="/" style={styles.link}>Shop</a>
        <span style={styles.link} onClick={scrollToFooter}>
          Contact
        </span>
      </nav>
    </header>
  );
};

export default Header;
