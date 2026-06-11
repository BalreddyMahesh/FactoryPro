import { useState } from "react";
import styles from "./FAQWithImage.module.css";

import { FiChevronDown, FiPhone, FiMail, FiArrowUpRight } from "react-icons/fi";
import { HiOutlineCog6Tooth } from "react-icons/hi2";

import faqImage from "../../assets/FAQ.png";

const faqs = [
  {
    question: "What industries do you serve?",
    answer:
      "We serve manufacturing, automotive, industrial and robotics sectors with innovative and scalable solutions.",
  },
  {
    question: "How do you ensure product quality?",
    answer:
      "We implement rigorous quality control measures and testing procedures at every stage of production.",
  },
  {
    question: "What sustainability practices do you follow?",
    answer:
      "We prioritize energy efficiency, waste reduction, and environmentally responsible manufacturing methods.",
  },
  {
    question: "Do you offer customized solutions?",
    answer:
      "Yes, all our solutions are tailored to the specific requirements of our clients.",
  },
];

export default function FAQWithImage() {
  const [active, setActive] = useState(1);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* HEADER */}

        <div className={styles.header}>
          <div>
            <span className={styles.tag}>
              <HiOutlineCog6Tooth />
              FAQS
            </span>

            <h2 className={styles.heading}>
              Frequently asked
              <span> questions</span>
            </h2>
          </div>

          <button className={styles.allBtn}>
            All FAQs
            <span>
              <FiArrowUpRight />
            </span>
          </button>
        </div>

        {/* CONTENT */}

        <div className={styles.content}>
          {/* IMAGE */}

          <div className={styles.imageCard}>
            <img src={faqImage} alt="FAQ" />

            <div className={styles.contactInfo}>
              <div>
                <FiPhone />
                +91 1234567890
              </div>

              <div>
                <FiMail />
                info@domain.com
              </div>
            </div>
          </div>

          {/* FAQ */}

          <div className={styles.faqWrapper}>
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className={`${styles.item} ${
                  active === index ? styles.active : ""
                }`}
              >
                <button onClick={() => setActive(index)}>
                  {faq.question}

                  <FiChevronDown
                    className={active === index ? styles.rotate : ""}
                  />
                </button>

                {active === index && (
                  <div className={styles.answer}>
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
