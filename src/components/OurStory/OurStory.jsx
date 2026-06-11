import styles from "./OurStory.module.css";
import { FiPlay } from "react-icons/fi";

import storyLarge from "../../assets/ourstorymain.png";
import storySmallOne from "../../assets/ourstory1.png";
import storySmallTwo from "../../assets/ourstory2.png";
import userOne from "../../assets/user1.png";
import userTwo from "../../assets/user2.png";
import userThree from "../../assets/user3.png";

const stats = [
  {
    value: "10k+",
    label: "Completed Project",
  },
  {
    value: "15+",
    label: "Satisfied Customer",
  },
  {
    value: "10k+",
    label: "Year Of Mastery",
  },
];

const OurStory = () => {
  return (
    <section className={styles.story}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.headingBlock}>
            <span className={styles.tag}>
              {" "}
              <span className={styles.icon}> ⚙</span> OUR STORY
            </span>

            <h2>
              <span>Transforming industries</span>
              <strong>with innovative efficient solutions</strong>
            </h2>
          </div>

          <div className={styles.thumbnailRow}>
            <img src={storySmallOne} alt="Industrial team" />
            <img src={storySmallTwo} alt="Factory machinery" />
          </div>
        </div>

        <div className={styles.bottom}>
          <img
            src={storyLarge}
            alt="Factory workers"
            className={styles.mainImage}
          />

          <div className={styles.content}>
            <p>
              We specialize in revolutionizing industries by delivering
              innovative, efficient solutions that enhance productivity and
              streamline processes. Through advanced technologies, precision
              engineering, and sustainable practices.
            </p>

            <div className={styles.divider}></div>

            <div className={styles.stats}>
              {stats.map((stat) => (
                <div className={styles.stat} key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className={styles.watchRow}>
              <div className={styles.avatars} aria-hidden="true">
                <img src={userOne} alt="" />
                <img src={userTwo} alt="" />
                <img src={userThree} alt="" />
              </div>

              <button className={styles.playButton} aria-label="Watch intro">
                <FiPlay />
              </button>

              <span className={styles.watchText}>WATCH INTRO</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
