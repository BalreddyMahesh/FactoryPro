import About from "../components/About/About";
import Footer from "../components/Footer/Footer";
import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import IndustrySolutions from "../components/IndustrySolutions/IndustrySolutions";
import LatestBlogs from "../components/LatestBlogs/LatestBlogs";
import Projects from "../components/OurProjects/OurProjects";
import OurStory from "../components/OurStory/OurStory";
import Pricing from "../components/Pricing/Pricing";
import Process from "../components/Process/Process";
import Testimonials from "../components/Testimonials/Testimonials";
import WhatWeDo from "../components/WhatWeDo/WhatWeDo";
import project1 from "../assets/project-1.png";
import project2 from "../assets/project-2.png";
import project3 from "../assets/project-3.png";
import project4 from "../assets/project-4.png";

import blog1 from "../assets/blog1.png";
import blog2 from "../assets/blog2.png";

const projects = [
  {
    image: project1,
    category: "Development",
    title: "Total Quality Management Implementation",
  },
  {
    image: project2,
    category: "Automation",
    title: "Advanced Research In Material Science",
  },
  {
    image: project3,
    category: "Infrastructure",
    title: "Workplace Safety Enhancement Initiative",
  },
  {
    image: project4,
    category: "Infrastructure",
    title: "Robotic Process Automation Deployment",
  },
];

const filters = [
  "All",
  "Automation",
  "Development",
  "Infrastructure",
  "Manufacturing",
  "Sustainability",
];

const blogData = [
  {
    id: 1,
    image: blog1,
    title: "Sustainable Practices Reducing Waste in Industrial Production",
  },
  {
    id: 2,
    image: blog2,
    title: "Advanced Robotics Revolutionizing Industrial Workflows",
  },
];

export function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <IndustrySolutions />
      <OurStory />
      <WhatWeDo />
      <Projects filters={filters} projects={projects} />
      <Process />
      <Pricing />
      <Testimonials />
      <LatestBlogs blogData={blogData} />
      <Footer />
    </>
  );
}
