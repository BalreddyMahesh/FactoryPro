import styles from "./Pricing.module.css";
import checkTick from "../../assets/CheckTick.png";
import { PiCalendarCheck } from "react-icons/pi";
import { SlClock } from "react-icons/sl";

import icon1 from "../../assets/pricing-icon1.png";
import icon2 from "../../assets/pricing-icon2.png";
import icon3 from "../../assets/pricing-icon3.png";
import { FaMoneyBillWave } from "react-icons/fa";

const plans = [
  {
    price: "$39",
    name: "Advanced Plan",
    active: false,
    icon: icon1,
  },
  {
    price: "$39",
    name: "Advanced Plan",
    active: true,
    icon: icon2,
  },
  {
    price: "$39",
    name: "Advanced Plan",
    active: false,
    icon: icon3,
  },
];

const features = [
  "Standard Manufacturing Services",
  "Quality Control Checks",
  "Technical Support",
  "Monthly Progress Reports",
];

export default function Pricing() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.top}>
          <div>
            <span className={styles.tag}>
              {" "}
              <span className={styles.icon}> ⚙</span> PRICING PLAN
            </span>

            <h2 className={styles.heading}>
              Transparent pricing for
              <strong>every solution</strong>
            </h2>
          </div>

          <p className={styles.description}>
            We believe in providing clear and upfront pricing to ensure that you
            understand the value of our services.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className={styles.cards}>
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`${styles.card} ${
                plan.active ? styles.activeCard : ""
              }`}
            >
              <img
                src={plan.icon}
                alt={plan.name}
                className={styles.planIcon}
              />
              <div className={styles.priceRow}>
                <span className={styles.price}>{plan.price}</span>
                <span className={styles.month}>/month</span>
              </div>

              <h3>{plan.name}</h3>

              <ul className={styles.features}>
                {features.map((feature) => (
                  <li key={feature}>
                    <img src={checkTick} alt="" className={styles.checkIcon} />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`${styles.button} ${
                  plan.active ? styles.activeButton : ""
                }`}
              >
                Purchase Now
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Features */}
        <div className={styles.bottom}>
          <div>
            <PiCalendarCheck size={20} />
            <span>Get 30 day free trial</span>
          </div>

          <div>
            <FaMoneyBillWave size={20} />
            <span>No any hidden fees pay</span>
          </div>

          <div>
            <SlClock size={20} />
            <span>You can cancel anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
}
