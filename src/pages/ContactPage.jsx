import PageHeader from "../components/PageHeader/PageHeader";
import aboutPagebackground from "../assets/aboutPagebackground.png";

import styles from "./Contact.module.css";
import { FiPhoneCall, FiMail } from "react-icons/fi";
import { HiOutlineLocationMarker } from "react-icons/hi";
import factoryOutline from "../assets/footer-bg.png";
import Footer from "../components/Footer/Footer";

export function ContactPage() {
  return (
    <div className={styles.ContactPage}>
      <div style={{ backgroundColor: "#f5f5f5" }}>
        <PageHeader
          title="Contact"
          breadcrumb="Contact"
          backgroundImage={aboutPagebackground}
          heading="Contact Us"
        />
      </div>
      <section className={styles.contactSection}>
        <div className={styles.container}>
          {/* Left Side */}
          <div className={styles.left}>
            <div className={styles.tag}>
              <span>⚙</span>
              CONTACT US
            </div>

            <h2>
              Get in touch <span>with us</span>
            </h2>

            <p>
              Reach out for any inquiries, support, or to discuss how we can
              meet your industrial needs.
            </p>

            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <FiPhoneCall />
                </div>

                <div>
                  <h4>Contact</h4>
                  <span>+1.809.120.670</span>
                </div>
              </div>

              <div className={styles.divider}></div>

              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <FiMail />
                </div>

                <div>
                  <h4>E-mail</h4>
                  <span>info@domainname.com</span>
                </div>
              </div>

              <div className={styles.divider}></div>

              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <HiOutlineLocationMarker />
                </div>

                <div>
                  <h4>Address</h4>
                  <span>
                    Graaf Florisstraat 22A,
                    <br />
                    3021 CH Rotterdam
                  </span>
                </div>
              </div>
            </div>

            <img
              src={factoryOutline}
              alt="Factory"
              className={styles.factoryShape}
            />
          </div>

          {/* Right Side */}
          <div className={styles.formCard}>
            <h3>
              Contact <span>me</span>
            </h3>

            <form>
              <div className={styles.row}>
                <input type="text" placeholder="Enter first name" />
                <input type="text" placeholder="Enter last name" />
              </div>

              <input
                type="email"
                placeholder="Enter your e-mail"
                className={styles.fullInput}
              />

              <input
                type="text"
                placeholder="Enter your phone no."
                className={styles.fullInput}
              />

              <textarea rows="6" placeholder="Write Message"></textarea>

              <button type="submit">Submit Message</button>
            </form>
          </div>
        </div>
      </section>
      <section className={styles.mapSection}>
        <iframe
          title="Google Map"
          src="https://www.google.com/maps?q=London+Eye,London&output=embed"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
      <Footer />
    </div>
  );
}
