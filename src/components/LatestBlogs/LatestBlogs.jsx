import styles from "./LatestBlogs.module.css";
import { FiArrowUpRight } from "react-icons/fi";





const LatestBlogs = ({ blogData }) => {
  return (
    <section className={styles.blogSection}>
      <div className={styles.container}>
        {/* Top Content */}
        <div className={styles.headingWrapper}>
          <div className={styles.leftContent}>
            <div className={styles.subTitle}>
              <span className={styles.icon}>⚙</span>
              <span>LATEST BLOG</span>
            </div>

            <h2 className={styles.heading}>
              Insights from our <br />
              <span>latest blogs</span>
            </h2>
          </div>

          <div className={styles.rightContent}>
            <p>
              Stay updated with the latest trends, innovations, and expert
              insights in the manufacturing and industrial sectors
            </p>
          </div>
        </div>

        {/* Blog Cards */}
        <div className={styles.blogGrid}>
          {blogData?.map((blog) => (
            <div key={blog.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={blog.image} alt={blog.title} />
              </div>

              <div className={styles.cardFooter}>
                <h3>{blog.title}</h3>

                <button className={styles.arrowBtn}>
                  <FiArrowUpRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestBlogs;
