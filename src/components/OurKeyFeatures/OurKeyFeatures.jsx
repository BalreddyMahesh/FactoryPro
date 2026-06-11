import styles from "./OurKeyFeatures.module.css";

import feature1 from "../../assets/servicecontent-icon2.png";
import feature2 from "../../assets/servicecontent-icon3.png";
import feature3 from "../../assets/servicecontent-icon1.png";

import featureImage from "../../assets/key-feature-image.png";
import { HiOutlineCog6Tooth } from "react-icons/hi2";

// const features = [
//   {
//     icon: feature1,
//     title: "Advanced Technology Integration",
//     description:
//       "We integrate cutting-edge technologies into every aspect of our operations, enhancing efficiency, precision, and innovation to deliver superior industrial solutions.",
//   },
//   {
//     icon: feature2,
//     title: "Uncompromising Quality Standards",
//     description:
//       "We uphold the highest quality standards across all processes, ensuring consistency, reliability, and excellence in every product and service we deliver.",
//   },
//   {
//     icon: feature3,
//     title: "Continuous Innovation and R&D",
//     description:
//       "We prioritize ongoing research and development to drive continuous innovation, staying ahead of industry trends and creating advanced solutions that meet evolving market demands.",
//   },
// ];

export default function OurKeyFeatures() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Header */}

        <div className={styles.top}>
          <div>
            <span className={styles.tag}>
              {" "}
              <HiOutlineCog6Tooth /> OUR KEY FEATURE
            </span>

            <h2 className={styles.heading}>
              Core strengths in
              <strong>industrial innovation</strong>
            </h2>
          </div>

          <p className={styles.description}>
            Our expertise in industrial innovation combines advanced technology,
            sustainable practices, and a skilled workforce to deliver efficient,
            future-ready solutions that drive industry progress.
          </p>
        </div>

        {/* Grid */}

        <div className={styles.grid}>
          <div className={styles.card}>
            <img src={feature1} alt="" className={styles.icon} />

            <h3>Advanced Technology Integration</h3>

            <p>
              We integrate cutting-edge technologies into every aspect of our
              operations, enhancing efficiency, precision, and innovation to
              deliver superior industrial solutions.
            </p>
          </div>

          <div className={styles.card}>
            <img src={feature2} alt="" className={styles.icon} />

            <h3>Uncompromising Quality Standards</h3>

            <p>
              We uphold the highest quality standards across all processes,
              ensuring consistency, reliability, and excellence in every product
              and service we deliver.
            </p>
          </div>

          <div className={styles.card}>
            <img src={feature3} alt="" className={styles.icon} />

            <h3>Continuous Innovation and R&D</h3>

            <p>
              We prioritize ongoing research and development to drive continuous
              innovation, staying ahead of industry trends and creating advanced
              solutions that meet evolving market demands.
            </p>
          </div>

          <div className={styles.imageCard}>
            <img src={featureImage} alt="Industrial Innovation" />
          </div>
        </div>
      </div>
    </section>
  );
}
