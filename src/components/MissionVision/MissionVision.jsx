import { useState } from "react";
import styles from "./MissionVision.module.css";

import icon1 from "../../assets/MissionVision-icon1.png";
import icon2 from "../../assets/MissionVision-icon2.png";
import icon3 from "../../assets/MissionVision-icon3.png";

import missionImg from "../../assets/missionVision.png";

const tabs = [
  {
    id: "mission",
    title: "Our Mission",
    icon: icon1,
  },
  {
    id: "vision",
    title: "Our Vision",
    icon: icon2,
  },
  {
    id: "value",
    title: "Our Value",
    icon: icon3,
  },
];

export default function MissionVision() {
  const [activeTab, setActiveTab] = useState("mission");

  return (
    <section className={styles.section}>
      <div className={styles.card}>
        <div className={styles.tabs}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.tab} ${
                activeTab === tab.id ? styles.active : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <img src={tab.icon} alt={tab.title} />
              {tab.title}
            </button>
          ))}
        </div>

        <div className={styles.content}>
          <div className={styles.left}>
            <p>
              Our mission is to transform the factory and industry sectors
              through sustainable practices, innovation, and advanced
              technology, fostering growth that benefits both business and the
              environment.
            </p>

            <ul>
              <li>Sustainable Manufacturing Practices</li>
              <li>Advanced Technology Integration</li>
              <li>Community and Environmental Responsibility</li>
              <li>Innovation-Driven Growth</li>
            </ul>
          </div>

          <div className={styles.right}>
            <img src={missionImg} alt="Mission" />
          </div>
        </div>
      </div>
    </section>
  );
}
