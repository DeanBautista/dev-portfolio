import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Experience from "./components/sections/Experience";
import Capstone from "./components/sections/Capstone";
import Projects from "./components/sections/Projects";
import TechStack from "./components/sections/TechStack";
import Contact from "./components/sections/Contact";
import SideRail from "./components/layout/SideRail";

export default function App() {
  return (
    <>
      <SideRail />
      <Hero />
      <main>
        <About />
        <Experience />
        <Capstone />
        <Projects />
        <TechStack />
      </main>
      <Contact />
    </>
  );
}