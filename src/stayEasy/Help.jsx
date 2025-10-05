import React from 'react';
import styles from './help.module.css';

const Help = () => {
  return (
    <div className={styles.helpContainer}>
      <h1>Help & Support</h1>
      <p className={styles.intro}>
        Welcome to StayEasy Help Center. Here you’ll find answers to common questions 
        and guidance on how to use our platform effectively.
      </p>

      {/* Getting Started */}
      <section className={styles.section}>
        <h2>Getting Started</h2>
        <ul>
          <li>👉 Create an account using your email or phone number.</li>
          <li>👉 Browse available houses and flats in your preferred location.</li>
          <li>👉 Save favorite properties for quick access later.</li>
          <li>👉 Contact property owners directly through our platform.</li>
        </ul>
      </section>

      {/* FAQs */}
      <section className={styles.section}>
        <h2>Frequently Asked Questions (FAQs)</h2>
        <div className={styles.faq}>
          <h3>1. How do I register?</h3>
          <p>Click on the <b>Register</b> button on the homepage and fill in your details.</p>
        </div>
        <div className={styles.faq}>
          <h3>2. Is StayEasy free to use?</h3>
          <p>✅ Yes! Browsing and searching properties is free of charge.</p>
        </div>
        <div className={styles.faq}>
          <h3>3. How do I contact the owner?</h3>
          <p>Each listing has the owner’s contact details. You can call or email them directly.</p>
        </div>
        <div className={styles.faq}>
          <h3>4. Can I list my property?</h3>
          <p>Yes, owners can easily add properties by signing in as an <b>Admin</b> and filling out the Add House form.</p>
        </div>
      </section>

      {/* Troubleshooting */}
      <section className={styles.section}>
        <h2>Troubleshooting</h2>
        <ul>
          <li>⚠️ <b>Login issues?</b> Try resetting your password or clear browser cache.</li>
          <li>⚠️ <b>Not receiving emails?</b> Check spam folder or whitelist <i>support@stayeasy.com</i>.</li>
          <li>⚠️ <b>Website not loading?</b> Ensure you have a stable internet connection.</li>
        </ul>
      </section>

      {/* Live Support */}
      <section className={styles.section}>
        <h2>Still Need Help?</h2>
        <p>
          💬 Chat with us: <b>Live Support (9 AM – 9 PM)</b> <br />
          📧 Email us: <a href="mailto:support@stayeasy.com">support@stayeasy.com</a> <br />
          📞 Call us: +91 98765 43210
        </p>
        <p>
          You can also visit our <a href="/community">Community Forum</a> to ask questions and share experiences.
        </p>
      </section>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} StayEasy Help Center</p>
      </footer>
    </div>
  );
};

export default Help;
