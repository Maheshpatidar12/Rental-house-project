import React from "react";
import styles from "./Footer.module.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin, FaHome, FaInfoCircle, FaPhoneAlt, FaQuestionCircle } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      {/* Decorative wave */}
      <div className={styles.wave}></div>

      <div className={styles.footerContainer}>
        {/* Logo / About */}
        <div className={styles.footerSection}>
          <h2 className={styles.logo}>🏠 EasyStay</h2>
          <p>
            Find your dream rental home in Pune and other cities with ease.
            Hassle-free, transparent, and reliable.
          </p>
        </div>

        {/* Quick Links with Icons */}
        <div className={styles.footerSection}>
          <h4>Quick Links</h4>
          <ul className={styles.linkGrid}>
            <li><FaHome /> <a href="/home">Home</a></li>
            <li><FaInfoCircle /> <a href="/home/about">About</a></li>
            <li><FaPhoneAlt /> <a href="/home/contact">Contact</a></li>
            <li><FaQuestionCircle /> <a href="/home/help">Help</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className={styles.footerSection}>
          <h4>Stay Updated</h4>
          <p>Subscribe to our newsletter for latest rental listings.</p>
          <form className={styles.newsletterForm}>
            <input type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>

        {/* Social & Contact */}
        <div className={styles.footerSection}>
          <h4>Follow Us</h4>
          <div className={styles.socialIcons}>
            <a href="https://facebook.com"><FaFacebookF /></a>
            <a href="https://twitter.com"><FaTwitter /></a>
            <a href="https://instagram.com"><FaInstagram /></a>
            <a href="https://linkedin.com"><FaLinkedin /></a>
          </div>
          <p>Email: support@easystay.com</p>
          <p>📍 Pune, India</p>
        </div>
      </div>

      <div className={styles.footerBottom}>
        © {new Date().getFullYear()} EasyStay | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
