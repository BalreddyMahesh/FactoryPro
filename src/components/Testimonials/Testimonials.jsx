import styles from "./Testimonials.module.css";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

import testimonialImg from "../../assets/testimonial-main.png";
import clientImg from "../../assets/client-avatar.png";

import pattern from "../../assets/pattern.png";

import logo1 from "../../assets/testimonialslogo1.png";
import logo2 from "../../assets/testimonialslogo2.png";
import logo4 from "../../assets/testimonialslogo2.png";
import { HiOutlineCog6Tooth } from "react-icons/hi2";

const logos = [logo1, logo2, logo1, logo4, logo1];

const Testimonials = () => {
  return (
    <section className={styles.section}>
      <img src={pattern} alt="" className={styles.pattern} />

      <div className={styles.container}>
        <div className={styles.content}>
          {/* Left */}

          <div className={styles.imageWrapper}>
            <img src={testimonialImg} alt="Client Testimonial" />
          </div>

          {/* Right */}

          <div className={styles.right}>
            <span className={styles.tag}>
              <span className={styles.icon}>
                {" "}
                <HiOutlineCog6Tooth />
              </span>
              OUR CLIENT SAY
            </span>

            <h2 className={styles.heading}>
              What our satisfied clients
              <strong>are saying</strong>
            </h2>

            <p className={styles.review}>
              The team’s attention to detail and commitment to quality exceeded
              our expectations. They delivered on time, and their innovative
              solutions improved our production efficiency by 30%. Highly
              recommended!
            </p>

            <div className={styles.bottomRow}>
              <div className={styles.client}>
                <img src={clientImg} alt="Client" />

                <div>
                  <h4>Brooklyn Simmons</h4>
                  <span>Homeowner</span>
                </div>
              </div>

              <div className={styles.controls}>
                <button>
                  <FiArrowLeft />
                </button>

                <button>
                  <FiArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}

        <div className={styles.divider}></div>

        {/* Logos */}

        <div className={styles.logos}>
          {logos.map((logo, index) => (
            <div key={index} className={styles.logoItem}>
              <img src={logo} alt="Partner Logo" />
              <h4>Logoipsum</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
