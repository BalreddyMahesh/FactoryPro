import PageHeader from "../components/PageHeader/PageHeader";
import aboutPagebackground from "../assets/aboutPagebackground.png";
import Pricing from "../components/Pricing/Pricing";
import WhatWeDo from "../components/WhatWeDo/WhatWeDo";
import Testimonials from "../components/Testimonials/Testimonials";
import Footer from "../components/Footer/Footer";

import styles from "./PricingPage.module.css";

export function PricingPage() {
  return (
    <>
      <div style={{ backgroundColor: "#f5f5f5" }}>
        <PageHeader
          title="Pricing"
          breadcrumb="Pricing"
          backgroundImage={aboutPagebackground}
          heading="Pricing Plans"
        />
      </div>
      <div className={styles.pricing}>
        <Pricing />
      </div>

      <WhatWeDo />
      <Testimonials />
      <Footer />
    </>
  );
}
