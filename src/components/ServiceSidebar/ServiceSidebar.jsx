import styles from "./ServiceSidebar.module.css";
import { FiArrowUpRight } from "react-icons/fi";
import { FiPhoneCall } from "react-icons/fi";
import { FiMail } from "react-icons/fi";

import helpBg from "../../assets/service-bg.png";
import logo from "../../assets/footerlogo-2.png"

const categories = [
  "Custom Manufacturing Solution",
  "Industrial Automation And Robotics",
  "Product Design And Prototyping",
  "Equipment Maintenance Support",
  "Research And Development",
];

export default function ServiceSidebar() {
  return (
    <div className={styles.sidebar}>
      <div className={styles.categoryCard}>
        <h3>Services Category</h3>

        {categories.map((item, index) => (
          <button key={item} className={index === 0 ? styles.active : ""}>
            {item}
            <FiArrowUpRight />
          </button>
        ))}
      </div>

      <div
        className={styles.helpCard}
        style={{ backgroundImage: `url(${helpBg})` }}
      >
        <img src={logo} alt="Toplax Logo" className={styles.helpLogo} />
        <h4>Need help!</h4>

        <p>Get questions or need assistance with your industry needs?</p>

        <div>
          <FiPhoneCall />
          +1 840 841 256
        </div>

        <div>
          <FiMail />
          info@domain.com
        </div>
      </div>
    </div>
  );
}
