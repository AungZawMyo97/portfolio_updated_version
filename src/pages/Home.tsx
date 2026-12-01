import Hero from "../components/Hero";
import Projects from "../components/Projects";
import ExperienceTimeline from "../components/ExperienceTimeline";
import Skills from "../components/Skills";
import About from "../components/About";
import GetInTouch from "../components/GetInTouch";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <ExperienceTimeline />
      <Skills />
      <About />
      <GetInTouch />
    </>
  );
}
