import useScrollReveal from "../hooks/useScrollReveal";

export default function About() {
  const reveal = useScrollReveal();
  return (
    <section
      id="about"
      className="container section about-grid"
      ref={reveal}
    >
      <div>
        <p className="eyebrow">About</p>
        <h2 className="about-title">
          A backend engineer who works across the stack.
        </h2>
      </div>
      <div className="about-copy">
        <p>
          I’m Aung Zaw Myo, a full-stack software engineer based in Bangkok. My
          foundation is backend work with .NET: APIs, data flows, and systems
          that need to be correct every day.
        </p>
        <p>
          I’ve built APIs for a mobile wallet at a bank and recruitment websites
          on Umbraco. I also work across the frontend with React and Next.js,
          and handle deployment on AWS and IIS.
        </p>
        <p>
          I care about clear structure, useful interfaces, and code that is easy
          to maintain.
        </p>
        <div className="about-facts">
          <div className="about-fact">
            <strong>4+</strong>
            <span>Years of experience</span>
          </div>
          <div className="about-fact">
            <strong>.NET</strong>
            <span>Main backend stack</span>
          </div>
          <div className="about-fact">
            <strong>Bangkok</strong>
            <span>Based in Thailand</span>
          </div>
        </div>
      </div>
    </section>
  );
}
