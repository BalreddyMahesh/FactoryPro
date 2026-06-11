import styles from "./Process.module.css";

import processImage from "../../assets/process.png";
import { HiOutlineCog6Tooth } from "react-icons/hi2";

const processSteps = [
  {
    number: "01",
    title: "Understanding Your Needs",
    description:
      "We begin by thoroughly assessing your requirements and objectives to develop a tailored approach.",
  },
  {
    number: "02",
    title: "Design and Planning",
    description:
      "Our team collaborates to create detailed project plans, ensuring all aspects of the process.",
    active: true,
  },
  {
    number: "03",
    title: "Implementation",
    description:
      "Utilizing advanced technologies and skilled personnel, we execute the project.",
  },
];

const Process = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.top}>
          <div>
            <span className={styles.tag}>
              {" "}
              <span className={styles.icon}>
                {" "}
                <HiOutlineCog6Tooth />
              </span>{" "}
              OUR PROCESS
            </span>

            <h2 className={styles.heading}>
              Streamlined processes
              <strong>for optimal efficiency</strong>
            </h2>
          </div>

          <p className={styles.description}>
            Our process is designed to maximize efficiency and quality at every
            stage of production. By integrating advanced technologies and best
            practices, we ensure seamless workflows.
          </p>
        </div>

        {/* Content */}
        <div className={styles.content}>
          <div className={styles.imageWrapper}>
            <img src={processImage} alt="Manufacturing Process" />
          </div>

          <div className={styles.steps}>
            {processSteps.map((step) => (
              <div
                key={step.number}
                className={`${styles.step} ${
                  step.active ? styles.activeStep : ""
                }`}
              >
                <span className={styles.number}>{step.number}</span>

                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
