import styles from "./Hero.module.css";
import { FiArrowUpRight } from "react-icons/fi";
import checkTick from "../../assets/CheckTick.png";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.content}>
          <h1>
            Excellence innovating
            <br />
            <span>industry for today</span>
          </h1>

          <p>
            At the heart of our operations is a commitment to delivering
            superior products through cutting-edge technology and innovative
            processes.
          </p>

          <button className={styles.linkBtn}>
            <span className={styles.linkText}>Learn More</span>

            <span className={styles.linkIcon}>
              <FiArrowUpRight />
            </span>
          </button>
        </div>

        <div className={styles.bottom}>
          <div className={styles.line}></div>

          <div className={styles.features}>
            <div className={styles.feature}>
              <img src={checkTick} alt="" className={styles.checkIcon} />
              <span>Advanced Manufacturing Solutions</span>
            </div>

            <div className={styles.feature}>
              <img src={checkTick} alt="" className={styles.checkIcon} />
              <span>Quality Assurance Systems</span>
            </div>

            <div className={styles.feature}>
              <img src={checkTick} alt="" className={styles.checkIcon} />
              <span>State-of-the-Art Technology</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
