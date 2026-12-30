import { useEffect, useState } from "react";
import About from "./About";
import Services from "./Services";
import MissionVision from "./MissionVision";
import Credentials from "./Credentials";
import Gallery from "./Gallery";
import ProjectRecords from "./ProjectRecords";
import Contact from "./Contact";

// All below-fold sections load in one file. The first three mount at once.
// The rest mount in a second, idle pass, so one render is shorter and does not
// block a tap on the page while it loads.
export default function BelowFold() {
  const [showRest, setShowRest] = useState(false);

  useEffect(() => {
    const run = () => setShowRest(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(run, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(run, 60);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <>
      <About />
      <Services />
      <MissionVision />
      {showRest && (
        <>
          <Credentials />
          <Gallery />
          <ProjectRecords />
          <Contact />
        </>
      )}
    </>
  );
}
