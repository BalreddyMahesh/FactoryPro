import styles from "./IndustrySolutions.module.css";
import { FiArrowRight } from "react-icons/fi";

import serviceBg from "../../assets/solution-main.png";
import icon1 from "../../assets/solution-top1.png";
import icon2 from "../../assets/solution-top2.png";
import icon3 from "../../assets/solution-top3.png";
import icon4 from "../../assets/solution-top4.png";
import { HiOutlineCog6Tooth } from "react-icons/hi2";

const services = [
  {
    icon: icon1,
    title: "Custom Manufacturing Solution",
  },
  {
    icon: icon2,
    title: "Industrial Automation And Robotics",
  },
  {
    icon: icon3,
    title: "Product Design And Prototyping",
  },
  {
    icon: icon4,
    title: "Equipment Maintenance Support",
  },
];

const IndustrySolutions = () => {
  return (
    <section className={styles.section}>
      <div
        className={styles.hero}
        style={{ backgroundImage: `url(${serviceBg})` }}
      >
        <div className={styles.overlay}></div>

        <div className={styles.container}>
          <div className={styles.header}>
            <div>
              <span className={styles.tag}>
                {" "}
                <span className={styles.icon}>
                  {" "}
                  <HiOutlineCog6Tooth />
                </span>{" "}
                SERVICES
              </span>

              <h2>
                <span>Comprehensive solutions</span>
                <strong>for industrial excellence</strong>
              </h2>
            </div>

            <p>
              We provide a wide range of services tailored to meet the unique
              needs of modern industries. From precision manufacturing and
              advanced automation to custom product design and efficient
              logistics.
            </p>
          </div>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.cards}>
          {services.map((service) => (
            <article className={styles.card} key={service.title}>
              <img src={service.icon} alt="" className={styles.cardIcon} />
              <h3>{service.title}</h3>
              <button className={styles.arrowButton} aria-label={service.title}>
                <FiArrowRight />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustrySolutions;
