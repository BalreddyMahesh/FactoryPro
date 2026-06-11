import PageHeader from "../components/PageHeader/PageHeader";
import aboutPagebackground from "../assets/aboutPagebackground.png";
import Projects from "../components/OurProjects/OurProjects";

import project1 from "../assets/project-1.png";
import project2 from "../assets/project-2.png";
import project3 from "../assets/project-3.png";
import project4 from "../assets/project-4.png";
import project5 from "../assets/ourstory1.png";
import project6 from "../assets/ourstory2.png";
import Footer from "../components/Footer/Footer";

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
  {
    image: project5,
    category: "Development",
    title: "Energy-Efficient Manufacturing Systems",
  },
  {
    image: project6,
    category: "Development",
    title: "Redesigning Factory Layouts for Efficiency",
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
export function ProjectsPage() {
  return (
    <>
      <div style={{ backgroundColor: "#f5f5f5" }}>
        <PageHeader
          title="Projects"
          breadcrumb="Projects"
          backgroundImage={aboutPagebackground}
          heading="Our Projects"
        />
      </div>
      <Projects filters={filters} projects={projects} />
      <Footer />
    </>
  );
}
