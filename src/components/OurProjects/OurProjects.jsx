import styles from "./OurProjects.module.css";

// import project1 from "../../assets/project-1.png";
// import project2 from "../../assets/project-2.png";
// import project3 from "../../assets/project-3.png";
// import project4 from "../../assets/project-4.png";



const Projects = ({ projects, filters }) => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.top}>
          <div>
            <span className={styles.tag}>
              {" "}
              <span className={styles.icon}> ⚙</span> OUR WORK
            </span>

            <h2 className={styles.heading}>
              Our successful project
              <strong>initiatives</strong>
            </h2>
          </div>

          <p className={styles.description}>
            Our successful project initiatives showcase our commitment to
            excellence and innovation across various industries.
          </p>
        </div>

        {/* Filters */}
        <div className={styles.filters}>
          {filters?.map((item, index) => (
            <button key={item} className={index === 0 ? styles.active : ""}>
              {item}
            </button>
          ))}
        </div>

        {/* Projects */}
        <div className={styles.projectsGrid}>
          {projects?.map((project) => (
            <div key={project.title} className={styles.projectCard}>
              <div className={styles.imageWrapper}>
                <img src={project.image} alt={project.title} />

                <span className={styles.badge}>{project.category}</span>
              </div>

              <h3 className={styles.projectTitle}>{project.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
