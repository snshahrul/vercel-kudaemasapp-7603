import { useEffect, useState } from "react";
import About from "./About";
import Services from "./Services";
import MissionVision from "./MissionVision";
import Credentials from "./Credentials";
import Gallery from "./Gallery";
import ProjectRecords from "./ProjectRecords";
import Contact from "./Contact";

// All below-fold sections load in one file. The first three mount at once.
// The lower four mount in a second, idle pass, so the first render is shorter.
// The 1200 ms deadline keeps them well inside the 3 s hash-scroll retry window.
export default function BelowFold() {
  const [showRest, setShowRest] = useState(false);

  useEffect(() => {
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setShowRest(true), { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(() => setShowRest(true), 60);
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
