import { useState } from "react";
import SectionHeading from "./SectionHeading";
import TechStack from "./TechStack";
import ArrowIcon from "./ArrowIcon";
import { projects } from "../data/portfolio";
import useScrollReveal from "../hooks/useScrollReveal";
import type { Project } from "../types/portfolio";

const hasProjectLink = (link: string) => /^https?:\/\//i.test(link.trim());

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reveal = useScrollReveal((index % 2) * 80);
  return (
    <article ref={reveal} className="project-card">
      <div className="project-image">
        <img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p className="project-problem">{project.problem}</p>
        <p className="project-built">{project.built}</p>
        <TechStack items={project.techStack} />
        {project.demoCredentials ? (
          <details className="demo-credentials">
            <summary>Demo account</summary>
            <p>
              Username: <code>{project.demoCredentials.username}</code>
              <br />
              Password: <code>{project.demoCredentials.password}</code>
            </p>
          </details>
        ) : null}
        <div className="project-links">
          {hasProjectLink(project.githubLink) ? (
            <a
              className="text-link"
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source for ${project.title}`}
            >
              View source <ArrowIcon diagonal />
            </a>
          ) : null}
          {hasProjectLink(project.liveLink) ? (
            <a
              className="text-link"
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo of ${project.title}`}
            >
              Live demo <ArrowIcon diagonal />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 4);
  return (
    <section id="projects" className="projects-section">
      <div className="section container">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects built for real use."
          description="A few projects that show the problem, what I built, and the tools I used."
        />
        <div className="project-grid" id="project-list">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        {projects.length > 4 ? (
          <div className="projects-more">
            <button
              type="button"
              className="button button-secondary"
              aria-expanded={showAll}
              aria-controls="project-list"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll
                ? "Show selected projects"
                : `View all ${projects.length} projects`}
              <span aria-hidden="true">{showAll ? "−" : "+"}</span>
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
