import styles from "./ServiceContent.module.css";

import mainImage from "../../assets/service-main.png";

import icon1 from "../../assets/servicecontent-icon2.png";
import icon2 from "../../assets/servicecontent-icon1.png";
import icon3 from "../../assets/servicecontent-icon3.png";
import icon4 from "../../assets/servicecontent-icon4.png";

const features = [
  {
    icon: icon1,
    title: "Enhanced Efficiency",
    text: "Robotics streamline complex tasks, reducing production time and minimizing downtime, which leads to higher output and faster delivery.",
  },
  {
    icon: icon2,
    title: "Enhanced Efficiency",
    text: "Robotics streamline complex tasks, reducing production time and minimizing downtime, which leads to higher output and faster delivery.",
  },
  {
    icon: icon3,
    title: "Enhanced Efficiency",
    text: "Robotics streamline complex tasks, reducing production time and minimizing downtime, which leads to higher output and faster delivery.",
  },
  {
    icon: icon4,
    title: "Enhanced Efficiency",
    text: "Robotics streamline complex tasks, reducing production time and minimizing downtime, which leads to higher output and faster delivery.",
  },
];

export default function ServiceContent() {
  return (
    <section>
      <img src={mainImage} alt="" className={styles.heroImage} />

      <p className={styles.paragraph}>
        Our business coaching services are designed to help entrepreneurs and
        professionals unlock their full potential, overcome challenges, and
        achieve sustainable growth. We provide tailored strategies and expert
        insights to improve leadership skills, enhance team performance, and
        streamline business operations. Whether you’re launching a startup or
        scaling an established business, our coaching empowers you to make
        informed decisions, set clear goals, and drive meaningful results. With
        a focus on both personal development and business success, we guide you
        toward building a thriving, purpose-driven enterprise.
      </p>

      <p className={styles.paragraph}>
        Through expert guidance, we focus on refining your vision, enhancing
        operations, and unlocking new opportunities for growth. With a
        collaborative approach, we empower you to make confident decisions and
        build a sustainable, thriving business.
      </p>

      <h2>
        Why choose <span>robotics services</span>
      </h2>

      <div className={styles.features}>
        {features.map((item) => (
          <div key={item.title}>
            <img src={item.icon} alt="" />

            <h4>{item.title}</h4>

            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
