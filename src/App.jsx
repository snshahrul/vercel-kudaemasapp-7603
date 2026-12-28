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
import { useLanguage } from "./context/LanguageContext";
import AIAssistant from "./components/AIAssistant";
import ServiceDetail from "./components/ServiceDetail";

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

export default function App() {
  const { fading } = useLanguage();
  const location = useLocation();

  // Scroll to top on page change, and smooth scroll to section when URL has a hash (#about, #services, etc.)
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.hash, location.pathname]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main
        className={`transition-opacity duration-200 ${
          fading ? "opacity-0" : "opacity-100"
        }`}
      >
        <Routes>
          <Route path="/" element={<Navigate to="/en" replace />} />
          <Route path="/en" element={<HomePage />} />
          <Route path="/bm" element={<HomePage />} />
          <Route path="/en/services/:service" element={<ServiceDetail />} />
          <Route path="/bm/services/:service" element={<ServiceDetail />} />
          <Route path="*" element={<Navigate to="/en" replace />} />
        </Routes>
      </main>  
      <Footer />
      <WhatsAppButton />
      <AIAssistant />
    </div>
  );
}