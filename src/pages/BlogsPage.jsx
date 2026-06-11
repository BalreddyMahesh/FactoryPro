import PageHeader from "../components/PageHeader/PageHeader";
import aboutPagebackground from "../assets/aboutPagebackground.png";
import styles from "./BlogsPage.module.css";
import { FiArrowUpRight } from "react-icons/fi";

import blog1 from "../assets/Blog1.png";
import blog2 from "../assets/Blog2.png";
import Footer from "../components/Footer/Footer";

const blogs = [
  {
    image: blog1,
    title: "Sustainable Practices Reducing Waste in Industrial Production",
  },
  {
    image: blog2,
    title: "Advanced Robotics Revolutionizing Industrial Workflows",
  },
  {
    image: blog1,
    title: "Top Benefits of the Robotics in Manufacturing",
  },
  {
    image: blog2,
    title: "Leveraging Data Analytics for Smarter Production",
  },
  {
    image: blog1,
    title: "Reducing Operational Costs Through Automation",
  },
  {
    image: blog2,
    title: "The Advantages of Customized Manufacturing Solutions",
  },
];
export function BlogsPage() {
  return (
    <div style={{ backgroundColor: "#f5f5f5" }}>
      <PageHeader
        title="Blogs"
        breadcrumb="Blogs"
        backgroundImage={aboutPagebackground}
        heading="Latest Posts"
      />
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {blogs.map((blog, index) => (
              <div className={styles.card} key={index}>
                <div className={styles.imageWrapper}>
                  <img src={blog.image} alt={blog.title} />
                </div>

                <h3>{blog.title}</h3>

                <a href="/" className={styles.readMore}>
                  Read More
                  <FiArrowUpRight />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
