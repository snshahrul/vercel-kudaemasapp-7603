import { useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import MissionVision from "./components/MissionVision";
import Credentials from "./components/Credentials";
import Gallery from "./components/Gallery";
import ProjectRecords from "./components/ProjectRecords";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import { useFading } from "./context/LanguageContext";
import AIAssistant from "./components/AIAssistant";
import ServiceDetail from "./components/ServiceDetail";
import { applyPageSeo } from "./seo";

function HomePage() {
  return (
    <>
      <Hero />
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
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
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
          <Route path="/en/services/:service" element={<ServiceDetail />} />
          <Route path="/bm/services/:service" element={<ServiceDetail />} />
          <Route path="*" element={<Navigate to="/en" replace />} />
        </Routes>
      </FadeMain>
      <Footer />
      <WhatsAppButton />
      <AIAssistant />
    </div>
  );
}