import { useEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import { useFading } from "./context/LanguageContext";
import AIAssistant from "./components/AIAssistant";
import { applyPageSeo } from "./seo";

// Sections below the first screen load in separate files, so less JS is needed for first view.
const Services = lazy(() => import("./components/Services"));
const MissionVision = lazy(() => import("./components/MissionVision"));
const Credentials = lazy(() => import("./components/Credentials"));
const Gallery = lazy(() => import("./components/Gallery"));
const ProjectRecords = lazy(() => import("./components/ProjectRecords"));
const Contact = lazy(() => import("./components/Contact"));
const ServiceDetail = lazy(() => import("./components/ServiceDetail"));

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Suspense fallback={null}>
        <Services />
        <MissionVision />
        <Credentials />
        <Gallery />
        <ProjectRecords />
        <Contact />
      </Suspense>
    </>
  );
}

// Small wrapper so the fade state change re-renders only this <main>, not the whole app.
function FadeMain({ children }) {
  const fading = useFading();
  return (
    <main
      className={`transition-opacity duration-200 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      {children}
    </main>
  );
}

export default function App() {
  const location = useLocation();

  // Set title, description, canonical and social tags for the current page.
  useEffect(() => {
    applyPageSeo(location.pathname);
  }, [location.pathname]);

  // Scroll to top on page change, and smooth scroll to section when URL has a hash (#about, #services, etc.)
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (!location.hash) return;
    const id = location.hash.slice(1);
    let tries = 0;
    let timer;
    // Sections below the first screen load in separate files, so retry until the section exists.
    const jump = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (tries < 30) {
        tries += 1;
        timer = setTimeout(jump, 100);
      }
    };
    timer = setTimeout(jump, 50);
    return () => clearTimeout(timer);
  }, [location.hash, location.pathname]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <FadeMain>
        <Routes>
          <Route path="/" element={<Navigate to="/en" replace />} />
          <Route path="/en" element={<HomePage />} />
          <Route path="/bm" element={<HomePage />} />
          <Route
            path="/en/services/:service"
            element={
              <Suspense fallback={<div className="min-h-screen" />}>
                <ServiceDetail />
              </Suspense>
            }
          />
          <Route
            path="/bm/services/:service"
            element={
              <Suspense fallback={<div className="min-h-screen" />}>
                <ServiceDetail />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/en" replace />} />
        </Routes>
      </FadeMain>
      <Footer />
      <WhatsAppButton />
      <AIAssistant />
    </div>
  );
}