import About from "./About";
import Services from "./Services";
import MissionVision from "./MissionVision";
import Credentials from "./Credentials";
import Gallery from "./Gallery";
import ProjectRecords from "./ProjectRecords";
import Contact from "./Contact";

// One chunk for all below-fold sections, so they mount in one pass and one layout.
export default function BelowFold() {
  return (
    <>
      <About />
      <Services />
      <MissionVision />
      <Credentials />
      <Gallery />
      <ProjectRecords />
      <Contact />
    </>
  );
}
