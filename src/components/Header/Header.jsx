import { useState } from "react";
import styles from "./Header.module.css";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <img src="/logo.png" alt="FactoryPro" />
        </div>

        <nav className={styles.nav}>
          <a href="/" className={styles.active}>
            Home
          </a>

          <a href="/about">About Us</a>

          <a href="/services" className={styles.dropdown}>
            Services
            <FiChevronDown />
          </a>

          <a href="/blog">Blog</a>

          <a href="/projects">Projects</a>

          <a href="/page" className={styles.dropdown}>
            Page
            <FiChevronDown />
          </a>

          <a href="/contact">Contact Us</a>
        </nav>

        <div className={styles.phone}>
          <img src="/phone.png" alt="Phone" />
          <span>+9999999991</span>
        </div>

        <button
          className={styles.mobileBtn}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <div
        className={`${styles.mobileMenu} ${
          menuOpen ? styles.mobileMenuOpen : ""
        }`}
      >
        <a href="/">Home</a>
        <a href="/about">About Us</a>
        <a href="/services">Services</a>
        <a href="/blog">Blog</a>
        <a href="/projects">Projects</a>
        <a href="/page">Page</a>
        <a href="/contact">Contact Us</a>
      </div>
    </header>
  );
};

export default Header;
