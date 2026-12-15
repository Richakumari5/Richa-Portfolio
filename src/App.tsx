import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedProjects from "./components/FeaturedProjects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6">
        <Hero />
        <FeaturedProjects />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </MotionConfig>
  );
}

export default App;
