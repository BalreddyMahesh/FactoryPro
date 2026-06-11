import styles from "./About.module.css";

import checkTick from "../../assets/CheckTick.png";
import about1 from "../../assets/about1.png";
import about2 from "../../assets/about2.png";
import bgFactory from "../../assets/footer-bg.png";

import { FiArrowUpRight } from "react-icons/fi";
import { HiOutlineCog6Tooth } from "react-icons/hi2";
import { FaStar } from "react-icons/fa";

const About = () => {
  return (
    <section className={styles.about}>
      <img src={bgFactory} alt="" className={styles.bgFactory} />

      <div className={styles.container}>
        {/* LEFT */}
        <div className={styles.imageSection}>
          <img src={about1} alt="" className={styles.imageOne} />

          <div className={styles.experience}>
            <h2>25+</h2>
            <span>
              Year Of
              <br />
              Experience
            </span>
          </div>

          <img src={about2} alt="" className={styles.imageTwo} />
        </div>

        {/* RIGHT */}
        <div className={styles.content}>
          <span className={styles.subtitle}>
            <span className={styles.icon}>
              <HiOutlineCog6Tooth />
            </span>
            ABOUT US
          </span>

          <h2>
            <span className={styles.headingNormal}>
              Building quality through
            </span>

            <span className={styles.headingBold}>industrial innovation</span>
          </h2>

          <p>
            At the heart of our operations is a commitment to delivering
            superior products through cutting-edge technology and innovative
            processes.
          </p>

          <div className={styles.features}>
            <div>
              <img src={checkTick} alt="" />
              Sustainable Manufacturing
            </div>

            <div>
              <img src={checkTick} alt="" />
              Advanced Automation
            </div>

            <div>
              <img src={checkTick} alt="" />
              Efficient Production Processes
            </div>

            <div>
              <img src={checkTick} alt="" />
              Reliable Delivery Services
            </div>
          </div>

          <div className={styles.bottomRow}>
            <button className={styles.linkBtn}>
              <span className={styles.linkText}>Learn More</span>

              <span className={styles.linkIcon}>
                <FiArrowUpRight />
              </span>
            </button>

            <div className={styles.ratingCard}>
              <div className={styles.stars}>
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <span className={styles.ratingText}>15.5K Genuine Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
