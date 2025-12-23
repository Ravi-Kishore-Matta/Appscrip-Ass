import React from "react";

const Footer = () => {
  const styles = {
    footer: {
      backgroundColor: "#000",
      color: "#fff",
      padding: "50px 60px",
      fontFamily: "Arial, sans-serif",
    },
    footerTop: {
      display: "flex",
      justifyContent: "space-between",
      gap: "40px",
    },
    newsletter: {
      maxWidth: "420px",
    },
    h4: {
      fontSize: "14px",
      marginBottom: "12px",
      letterSpacing: "0.5px",
    },
    p: {
      fontSize: "13px",
      color: "#ccc",
      marginBottom: "10px",
    },
    subscribeBox: {
      display: "flex",
      marginTop: "12px",
    },
    input: {
      flex: 1,
      padding: "10px",
      border: "none",
      outline: "none",
      fontSize: "13px",
    },
    button: {
      padding: "10px 18px",
      background: "transparent",
      color: "#fff",
      border: "1px solid #555",
      cursor: "pointer",
      fontSize: "12px",
    },
    contact: {
      maxWidth: "350px",
    },
    small: {
      fontSize: "11px",
      color: "#999",
      lineHeight: "1.5",
    },
    hr: {
      border: "none",
      borderTop: "1px solid #333",
      margin: "40px 0",
    },
    footerBottom: {
      display: "flex",
      justifyContent: "space-between",
      gap: "40px",
      flexWrap: "wrap",
    },
    ul: {
      listStyle: "none",
      padding: 0,
      margin: 0,
    },
    li: {
      fontSize: "13px",
      color: "#ccc",
      marginBottom: "8px",
      cursor: "pointer",
    },
    socialIcons: {
      display: "flex",
      gap: "12px",
      fontSize: "18px",
      marginBottom: "20px",
      cursor: "pointer",
    },
    payments: {
      display: "flex",
      flexWrap: "wrap",
      gap: "6px",
    },
    paymentItem: {
      background: "#fff",
      color: "#000",
      padding: "6px 8px",
      fontSize: "11px",
      borderRadius: "4px",
    },
    copyright: {
      textAlign: "center",
      fontSize: "12px",
      color: "#aaa",
      marginTop: "40px",
    },
  };

  return (
    <footer id="footer" style={styles.footer}>
      {/* TOP SECTION */}
      <div style={styles.footerTop}>
        <div style={styles.newsletter}>
          <h4 style={styles.h4}>BE THE FIRST TO KNOW</h4>
          <p style={styles.p}>Sign up for updates from mettä muse.</p>
          <div style={styles.subscribeBox}>
            <input
              type="email"
              placeholder="Enter your e-mail..."
              style={styles.input}
            />
            <button style={styles.button}>SUBSCRIBE</button>
          </div>
        </div>

        <div style={styles.contact}>
          <h4 style={styles.h4}>CONTACT US</h4>
          <p style={styles.p}>+44 221 133 5360</p>
          <p style={styles.p}>customercare@mettamuse.com</p>

          <h4 style={{ ...styles.h4, marginTop: "20px" }}>CURRENCY</h4>
          <p style={styles.p}>🇺🇸 USD</p>
          <small style={styles.small}>
            Transactions will be completed in Euros and a currency reference is
            available on hover.
          </small>
        </div>
      </div>

      <hr style={styles.hr} />

      {/* BOTTOM SECTION */}
      <div style={styles.footerBottom}>
        <div>
          <h4 style={styles.h4}>mettä muse</h4>
          <ul style={styles.ul}>
            <li style={styles.li}>About Us</li>
            <li style={styles.li}>Stories</li>
            <li style={styles.li}>Artisans</li>
            <li style={styles.li}>Boutiques</li>
            <li style={styles.li}>Contact Us</li>
            <li style={styles.li}>EU Compliances Docs</li>
          </ul>
        </div>

        <div>
          <h4 style={styles.h4}>QUICK LINKS</h4>
          <ul style={styles.ul}>
            <li style={styles.li}>Orders & Shipping</li>
            <li style={styles.li}>Join/Login as a Seller</li>
            <li style={styles.li}>Payment & Pricing</li>
            <li style={styles.li}>Return & Refunds</li>
            <li style={styles.li}>FAQs</li>
            <li style={styles.li}>Privacy Policy</li>
            <li style={styles.li}>Terms & Conditions</li>
          </ul>
        </div>

        <div>
          <h4 style={styles.h4}>FOLLOW US</h4>
          <div style={styles.socialIcons}>
            <span>📸</span>
            <span>🔗</span>
          </div>

          <h4 style={styles.h4}>mettä muse ACCEPTS</h4>
          <div style={styles.payments}>
            {["GPay", "Mastercard", "Paypal", "Amex", "ApplePay", "OPay"].map(
              (item) => (
                <span key={item} style={styles.paymentItem}>
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>

      <p style={styles.copyright}>
        Copyright © 2023 mettamuse. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
