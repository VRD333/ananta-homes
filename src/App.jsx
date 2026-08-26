import { useEffect } from "react";

import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import VillaShowcase from "./components/sections/VillaShowcase";
import FloorPlans from "./components/sections/FloorPlans";
import OurApproach from "./components/sections/OurApproach";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";

function App() {
  useEffect(() => {
    window.history.replaceState(null, "", window.location.pathname);
    window.history.scrollRestoration = "manual";

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  return (
    <div className="animate-page-load">
      <Navbar />
      <Hero />
      <About />
      <VillaShowcase />
      <FloorPlans />
      <OurApproach />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
