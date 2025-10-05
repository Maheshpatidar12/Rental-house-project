import React from "react";
import styles from "./About.module.css";
import EasyStayLogo from "../assets/StayEasy_logo.png";

const About = () => {
  return (
    <div className={styles.aboutContainer}>
      {/* HEADER */}
      <div className={styles.header}>
        <img src={EasyStayLogo} alt="StayEasy Logo" className={styles.logo} />
        <h1>About StayEasy</h1>
        <p className={styles.tagline}>
          Making rental house hunting simple, safe, and hassle-free 🏡
        </p>
      </div>

      {/* WHO WE ARE */}
      <section className={styles.section}>
        <h2>Who We Are</h2>
        <p>
          StayEasy is a trusted platform for finding rental homes, apartments,
          and flats. We connect tenants with verified property owners to make
          the process of renting smooth and secure.
        </p>
      </section>

      {/* MISSION */}
      <section className={styles.sectionAlt}>
        <h2>Our Mission</h2>
        <p>
          To provide a reliable and transparent rental experience. Whether
          you're a student, professional, or family, we ensure you find your
          dream home quickly and easily.
        </p>
      </section>

      {/* WHY CHOOSE US */}
      <section className={styles.section}>
        <h2>Why Choose Us?</h2>
        <ul className={styles.list}>
          <li>✅ Verified property listings</li>
          <li>✅ Affordable rent options</li>
          <li>✅ Easy communication with owners</li>
          <li>✅ User-friendly platform</li>
        </ul>
      </section>

      {/* TEAM SECTION */}
      <section className={styles.teamSection}>
        <h2>Meet Our Team</h2>
        <div className={styles.teamGrid}>
          <div className={styles.teamCard}>
            <img
              src="https://i.pravatar.cc/200?u=founder1"
              alt="Founder"
              className={styles.teamImage}
            />
            <h3>Neha Sharma</h3>
            <p>Founder & CEO</p>
          </div>

          <div className={styles.teamCard}>
            <img
              src="https://i.pravatar.cc/200?u=cofounder1"
              alt="Co-Founder"
              className={styles.teamImage}
            />
            <h3>Anita Sharma</h3>
            <p>Co-Founder & CTO</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} StayEasy. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default About;
