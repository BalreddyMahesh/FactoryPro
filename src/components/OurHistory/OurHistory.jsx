import styles from "./OurHistory.module.css";
import { PiGearSixFill } from "react-icons/pi";

import historyImg from "../../assets/history-image.png";
import { HiOutlineCog6Tooth } from "react-icons/hi2";

export default function HistorySection() {
  const timeline = [
    "In 1920 - Planning",
    "In 1922 - Journey Started",
    "In 1925 - Journey Progress",
    "In 1930 - Global Reach",
    "In 1940 - Industry Leadership",
  ];

  const points = [
    "Quality Control System",
    "Building Quality Industrial",
    "Environmental Responsibility",
    "Building Quality Industrial",
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Top */}

        <div className={styles.header}>
          <div>
            <span className={styles.tag}>
               <HiOutlineCog6Tooth />
              OUR HISTORY
            </span>

            <h2>
              Foundation of excellences
              <span>in industry</span>
            </h2>
          </div>

          <p>
            Built on a legacy of quality and innovation, we have established a
            strong foundation in the industrial sector, consistently delivering
            reliable solutions that drive progress and set industry standards.
          </p>
        </div>

        {/* Content */}

        <div className={styles.content}>
          {/* Timeline */}

          <div className={styles.timeline}>
            {timeline.map((item, index) => (
              <button key={item} className={index === 0 ? styles.active : ""}>
                {item}
              </button>
            ))}
          </div>

          {/* Middle */}

          <div className={styles.details}>
            <h3>
              Company <span>started</span>
            </h3>

            <p className={styles.desc}>
              Welcome to Industry, a leading industry innovator with a rich
              history of excellence. With a passion for precision and a
              commitment to quality, we have been empowering industries and
              driving progress.
            </p>

            <ul>
              {points.map((item) => (
                <li key={item}>
                  <PiGearSixFill />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Image */}

          <div className={styles.imageBox}>
            <img src={historyImg} alt="history" />
          </div>
        </div>
      </div>
    </section>
  );
}
