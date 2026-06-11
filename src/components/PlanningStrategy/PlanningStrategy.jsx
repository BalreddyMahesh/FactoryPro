import styles from "./PlanningStrategy.module.css";

import image1 from "../../assets/service-plan1.png";
import image2 from "../../assets/service-plan2.png";

const points = [
  "Needs Assessment",
  "Timeline and Milestones",
  "Feasibility and ROI",
  "Technology Selection",
  "Process Optimization",
  "Scalability Planning",
];

export default function PlanningStrategy() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>
        Planning & <span>strategy</span>
      </h2>

      <p className={styles.description}>
        Our Industrial Automation and Robotics planning and strategy services
        focus on designing tailored solutions.
      </p>

      <div className={styles.points}>
        {points.map((item) => (
          <div key={item}>{item}</div>
        ))}
      </div>

      <div className={styles.gallery}>
        <img src={image1} alt="" />
        <img src={image2} alt="" />
      </div>
    </section>
  );
}
