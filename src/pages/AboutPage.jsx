import PageHeader from "../components/PageHeader/PageHeader";
import aboutPagebackground from "../assets/aboutPagebackground.png";
import About from "../components/About/About";
import HistorySection from "../components/OurHistory/OurHistory";
import ApproachSection from "../components/OurApproach/OurApproach";
import MissionVision from "../components/MissionVision/MissionVision";

import Footer from "../components/Footer/Footer";
import WhatWeDo from "../components/WhatWeDo/WhatWeDo";

import styles from "./AboutPage.module.css";
import OurKeyFeatures from "../components/OurKeyFeatures/OurKeyFeatures";
import Process from "../components/Process/Process";
import TeamSection from "../components/TeamSection/TeamSection";
import Testimonials from "../components/Testimonials/Testimonials";

import FAQWithImage from "../components/FAQsection2/FAQWithImage";

export function AboutPage() {
  return (
    <div style={{ backgroundColor: "#f5f5f5" }}>
      <PageHeader
        title="About Us"
        breadcrumb="About Us"
        backgroundImage={aboutPagebackground}
        heading="About Us"
      />
      <About />
      <div className={styles.approachWrapper}>
        <ApproachSection />

        <div className={styles.missionWrapper}>
          <MissionVision />
        </div>
      </div>

      <HistorySection />
      <WhatWeDo />
      <OurKeyFeatures />
      <Process />
      <TeamSection />
      <Testimonials />
      <FAQWithImage />

      <Footer />
    </div>
  );
}
