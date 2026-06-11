import PageHeader from "../components/PageHeader/PageHeader";
import servicesBackground from "../assets/aboutPagebackground.png";

import ServiceSidebar from "../components/ServiceSidebar/ServiceSidebar";
import ServiceContent from "../components/ServiceContent/ServiceContent";
import PlanningStrategy from "../components/PlanningStrategy/PlanningStrategy";
import FAQSection from "../components/FAQSection/FAQSection";
import styles from "./ServiceDetails.module.css";
import Footer from "../components/Footer/Footer";

export function ServicesPage() {
  return (
    <div>
      <PageHeader
        title="Services"
        breadcrumb="Services"
        backgroundImage={servicesBackground}
        heading="Custom Manufacturing Solution"
      />
      <section className={styles.section}>
        <div className={styles.container}>
          <ServiceSidebar />

          <div className={styles.right}>
            <ServiceContent />
            <PlanningStrategy />
            <FAQSection />
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
