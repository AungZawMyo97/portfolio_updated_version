import ArrowIcon from "./ArrowIcon";
import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>
            Aung Zaw Myo<span>.</span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-meta">
            <span>{profile.location}</span>
            <span className="hero-availability">
              <span className="availability-dot" aria-hidden="true" />
              {profile.availability}
            </span>
          </p>
          <p className="hero-description">
            I build backend APIs and web applications with .NET, SQL Server,
            AWS, React, and Next.js.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">
              Contact me <ArrowIcon />
            </a>
            <a className="button button-secondary" href="#projects">
              View projects
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame">
            <img
              className="hero-portrait"
              src="/profile/profile-2d.jpg"
              alt={`Illustrated portrait of ${profile.name} wearing glasses`}
              width={1254}
              height={1254}
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
