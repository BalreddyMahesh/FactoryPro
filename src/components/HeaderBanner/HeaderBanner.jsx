import styles from "./HeaderBanner.module.css";

const HeaderBanner = ({ title, backgroundImage, heading }) => {
  return (
    <section
      className={styles.banner}
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.content}>
          <h1>{heading}</h1>

          <div className={styles.breadcrumb}>
            <span>Home</span>
            <span className={styles.dot}>•</span>
            <span className={styles.active}>{title}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeaderBanner;
