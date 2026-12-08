import ScrollType from "./ScrollType";

const projects = [
  {
    title: "AI-CRM",
    description:
      "A full-stack CRM with authentication, lead management, follow-up tracking, and dashboards.",
    details: [
      "Built 2 REST API modules with JSON responses and live dashboards for pipeline visibility.",
      "Designed 5+ relational tables with Django ORM and implemented CRUD operations and session-based authentication.",
      "Integrated AI-generated lead insights to prioritize high-value leads, reducing manual review effort by approximately 30%.",
    ],
    tags: ["Python", "Django", "MySQL", "REST APIs"],
  },
  {
    title: "Mira Health AI Prediction",
    description:
      "A machine-learning web application that delivers health-risk predictions in under 2 seconds.",
    details: [
      "Compared 3 supervised classification algorithms using accuracy, precision, and recall.",
      "Cleaned and preprocessed data, engineered 8+ features with Pandas, and validated with an 80/20 train-test split.",
    ],
    tags: ["Python", "Scikit-learn", "Pandas"],
  },
  {
    title: "Skill Gap Checker",
    description:
      "Analyzes resumes and job descriptions to identify and report role-specific skill gaps.",
    details: [
      "Analyzed 10+ resumes and job descriptions, extracting keywords across 50+ skills.",
      "Ranked the top 10 missing skills for each job and generated a skill-gap report.",
    ],
    tags: ["Python", "Pandas", "Text Processing"],
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-inner">
        <span className="mono-tag">
          <ScrollType>Projects</ScrollType>
        </span>
        <h2 className="section-heading" style={{ marginTop: "10px" }}>
          <ScrollType>Things I&apos;ve built end to end.</ScrollType>
        </h2>

        <div className="projects-list">
          {projects.map((project) => (
            <div className="project-row" key={project.title}>
              <div>
                <h3 className="project-title">
                  <ScrollType>{project.title}</ScrollType>
                </h3>
                <p className="project-desc">
                  <ScrollType>{project.description}</ScrollType>
                </p>
                {project.details && (
                  <ul className="project-details">
                    {project.details.map((detail) => (
                      <li key={detail}>
                        <ScrollType>{detail}</ScrollType>
                      </li>
                    ))}
                  </ul>
                )}
                <ul className="project-tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>
                      <ScrollType>{tag}</ScrollType>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
