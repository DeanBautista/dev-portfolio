import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Experience from "./components/sections/Experience";
import Capstone from "./components/sections/Capstone";
import Projects from "./components/sections/Projects";

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <Experience />
        <Capstone />
        <Projects />
      </main>
    </>
  );
}