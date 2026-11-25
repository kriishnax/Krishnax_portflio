import { useState } from "react";
import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Process from "./sections/Process";
import Projects from "./sections/Projects";
import Gallery from "./sections/Gallery";
import FAQ from "./sections/FAQ";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <main
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-[#0A0A0B] text-[#F5F4F0]" : "bg-[#EAE7E0] text-[#121214]"
      }`}
    >
      <SmoothScroll />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero darkMode={darkMode} setDarkMode={setDarkMode} />
      <About darkMode={darkMode} />
      <Services darkMode={darkMode} />
      <Process darkMode={darkMode} />
      <Projects darkMode={darkMode} />
      <Gallery darkMode={darkMode} />
      <FAQ darkMode={darkMode} />
      <Contact darkMode={darkMode} />
      <Footer darkMode={darkMode} />
    </main>
  );
}

export default App;