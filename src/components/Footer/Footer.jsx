import styles from "./Footer.module.css";
import { FiArrowUpRight } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaPinterestP } from "react-icons/fa";

import footerBg from "../../assets/footer-bg.png";
import logo from "../../../public/logo.png";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <img src={footerBg} alt="" className={styles.bgImage} />

      <div className={styles.container}>
        {/* Top CTA */}
        <div className={styles.top}>
          <div>
            <h2>Ready to work with us?</h2>

            <p>
              Join us to experience cutting-edge industrial solutions that drive
              innovation, lasting success.
            </p>
          </div>

          <div className={styles.circleBtn}>
            <svg className={styles.rotatingText} viewBox="0 0 120 120">
              <defs>
                <path
                  id="footer-circle"
                  d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
                />
              </defs>

              <text>
                <textPath href="#footer-circle">
                  Contact Now • Contact Now • Contact Now •
                </textPath>
              </text>
            </svg>

            <FiArrowUpRight />
          </div>
        </div>

        <div className={styles.divider}></div>

        {/* Footer Content */}
        <div className={styles.content}>
          {/* Logo Column */}
          <div className={styles.company}>
            <img src={logo} alt="FactoryPro" className={styles.logo} />

            <p>
              We are committed to providing personalized industrial solutions.
            </p>

            <div className={styles.socials}>
              <a href="/">
                <FaPinterestP />
              </a>

              <a href="/">
                <FaFacebookF />
              </a>

              <a href="/">
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4>Quick Links</h4>

            <ul>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/about">About Us</a>
              </li>
              <li>
                <a href="/blog">Blog</a>
              </li>
              <li>
                <a href="/services">Services</a>
              </li>
            </ul>
          </div>

          {/* Security */}
          <div>
            <h4>Security</h4>

            <ul>
              <li>
                <a href="/">Term & Condition</a>
              </li>
              <li>
                <a href="/">Privacy Policy</a>
              </li>
              <li>
                <a href="/">Help</a>
              </li>
              <li>
                <a href="/contact">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4>Contact</h4>

            <ul>
              <li>+91 123654789</li>
              <li>info@domainname.com</li>
              <li>
                520, West Valley,
                <br />
                Amin and minim
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomDivider}></div>

        <div className={styles.copyright}>
          Copyright © 2024 All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
