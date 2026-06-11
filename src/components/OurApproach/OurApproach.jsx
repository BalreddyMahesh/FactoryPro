import { HiOutlineCog6Tooth } from "react-icons/hi2";
import styles from "./ApproachSection.module.css";

export default function ApproachSection() {
  return (
    <section className={styles.section}>
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.left}>
          <span className={styles.tag}>
            <HiOutlineCog6Tooth />
            OUR APPROACH
          </span>

          <h2>
            Empowering sustainable
            <span>growth in industry</span>
          </h2>
        </div>

        <div className={styles.right}>
          <p>
            We provide a wide range of services tailored to meet the unique
            needs of modern industries. From precision manufacturing and
            advanced automation to custom product design and efficient
            logistics.
          </p>
        </div>
      </div>
    </section>
  );
}
