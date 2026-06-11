import styles from "./WhatWeDo.module.css";
import { FiArrowUpRight } from "react-icons/fi";

import workerImage from "../../assets/what-we-do-bg.png";

import icon1 from "../../assets/industrySolution-1.png";
import icon2 from "../../assets/industrySolution-2.png";
import icon3 from "../../assets/industrySolution-3.png";
import icon4 from "../../assets/industrySolution-4.png";
import { HiOutlineCog6Tooth } from "react-icons/hi2";

const services = [
  {
    icon: icon1,
    title: "Automation Solutions",
    text: "Streamlining processes through cutting-edge technology.",
  },
  {
    icon: icon2,
    title: "Quality Control",
    text: "Ensuring product excellence through rigorous testing.",
  },
  {
    icon: icon3,
    title: "Process Engineering",
    text: "Ensuring product excellence through rigorous testing.",
  },
  {
    icon: icon4,
    title: "Product Development",
    text: "Streamlining processes through cutting-edge technology.",
  },
];

const WhatWeDo = () => {
  return (
    <section className={styles.section}>
      {/* LEFT SIDE */}
      <div className={styles.left}>
        <div className={styles.container}>
          <span className={styles.tag}>
            {" "}
            <span className={styles.icon}>  <HiOutlineCog6Tooth /></span> WHAT WE DO
          </span>

          <h2 className={styles.heading}>
            <span>Innovative factory and industry</span>
            <strong>solutions today</strong>
          </h2>

          <div className={styles.cards}>
            {services.map((service, index) => (
              <article
                key={service.title}
                className={`${styles.card} ${
                  index === 1 || index === 2 ? styles.cardActive : ""
                }`}
              >
                <img
                  src={service.icon}
                  alt={service.title}
                  className={styles.cardIcon}
                />

                <h3>{service.title}</h3>

                <p>{service.text}</p>
              </article>
            ))}
          </div>

          <p className={styles.quote}>
            Let’s make something great work together.
            <a href="/"> Get Free Quote</a>
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className={styles.right}>
        <img src={workerImage} alt="Factory Worker" />
      </div>

      {/* CENTER BUTTON */}
      <a href="/" className={styles.circleCta}>
        <svg className={styles.rotatingText} viewBox="0 0 120 120">
          <defs>
            <path
              id="contact-circle"
              d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
            />
          </defs>

          <text>
            <textPath href="#contact-circle">
              Contact Now • Contact Now • Contact Now •
            </textPath>
          </text>
        </svg>

        <FiArrowUpRight />
      </a>
    </section>
  );
};

export default WhatWeDo;
