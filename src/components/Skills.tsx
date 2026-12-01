import SectionHeading from "./SectionHeading";
import TechStack from "./TechStack";
import Tools from "./Tools";
import { skillGroups } from "../data/skills";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Skills() {
  const reveal = useScrollReveal();
  return (
    <section id="skills" className="section container">
      <SectionHeading
        eyebrow="Skills"
        title="Tools I work with."
        description="Grouped by where I use them. No ratings, just the stack I know."
      />
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <article
            ref={reveal}
            data-reveal-delay={index * 80}
            className="skill-card"
            key={group.title}
          >
            <h3>{group.title}</h3>
            <TechStack items={group.items} />
          </article>
        ))}
      </div>
      <Tools />
    </section>
  );
}
