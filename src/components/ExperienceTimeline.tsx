import SectionHeading from "./SectionHeading";
import TechStack from "./TechStack";
import Education from "./Education";
import { experiences } from "../data/portfolio";
import useScrollReveal from "../hooks/useScrollReveal";

export default function ExperienceTimeline() {
  const reveal = useScrollReveal();
  return (
    <section id="experience" className="section container">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've worked."
        description="Short descriptions of the systems I built and the work I owned."
      />
      {experiences.map((experience) => (
        <article ref={reveal} className="experience-row" key={experience.id}>
          <div className="experience-meta">
            <p className="experience-date">{experience.date}</p>
            <p className="experience-company">{experience.company}</p>
          </div>
          <div className="experience-detail">
            <h3>{experience.role}</h3>
            <p className="experience-summary">{experience.description}</p>
            <ul className="responsibilities">
              {experience.keyResponsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <TechStack items={experience.techStack} />
          </div>
        </article>
      ))}
      <Education />
    </section>
  );
}
