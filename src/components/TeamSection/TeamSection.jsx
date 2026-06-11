import styles from "./TeamSection.module.css";
import { FiArrowUpRight } from "react-icons/fi";

import team1 from "../../assets/team1.png";
import team2 from "../../assets/team2.png";
import team3 from "../../assets/team3.png";
import team4 from "../../assets/team4.png";
import { HiOutlineCog6Tooth } from "react-icons/hi2";

const teamMembers = [
  {
    image: team1,
    name: "Ronald Richards",
    role: "Manufacturing Executive",
  },
  {
    image: team2,
    name: "Brooklyn Simmons",
    role: "Industrial Engineer",
  },
  {
    image: team3,
    name: "Cameron Williamson",
    role: "Production Supervisor",
  },
  {
    image: team4,
    name: "Darlene Robertson",
    role: "Manufacturing Executive",
  },
];

const TeamSection = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Header */}

        <div className={styles.top}>
          <div>
            <span className={styles.tag}>
              <span className={styles.icon}><HiOutlineCog6Tooth /></span>
              OUR TEAM
            </span>

            <h2 className={styles.heading}>
              Core strengths in
              <strong>industrial innovation</strong>
            </h2>
          </div>

          <button className={styles.allMembersBtn}>
            All Member
            <span>
              <FiArrowUpRight />
            </span>
          </button>
        </div>

        {/* Team Grid */}

        <div className={styles.grid}>
          {teamMembers.map((member) => (
            <div key={member.name} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={member.image} alt={member.name} />
              </div>

              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
