import { useState } from "react";
import styles from "./FAQSection.module.css";
import { FiChevronDown } from "react-icons/fi";

const faqs = [
  {
    question: "What industries do you serve?",
    answer:
      "We serve manufacturing, automotive, industrial and robotics sectors.",
  },
  {
    question: "How do you ensure product quality?",
    answer:
      "We implement rigorous quality control measures at every stage.",
  },
  {
    question: "What sustainability practices do you follow?",
    answer:
      "We follow waste reduction and energy optimization standards.",
  },
  {
    question: "Do you offer customized solutions?",
    answer:
      "Yes, every project is tailored to business requirements.",
  },
];

export default function FAQSection() {
  const [active, setActive] = useState(1);

  return (
    <section className={styles.section}>
      <h2>
        Frequently asked <span>questions</span>
      </h2>

      {faqs.map((faq, index) => (
        <div
          key={faq.question}
          className={`${styles.item} ${
            active === index ? styles.active : ""
          }`}
        >
          <button onClick={() => setActive(index)}>
            {faq.question}
            <FiChevronDown />
          </button>

          {active === index && (
            <p>{faq.answer}</p>
          )}
        </div>
      ))}
    </section>
  );
}