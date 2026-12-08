import ScrollType from "./ScrollType";

const roles = [
  {
    period: "Feb 2026 – Jun 2026",
    role: "Python Developer Intern",
    org: "Rupenet Payments Solution",
    overview:
      "Built and delivered 4 impactful projects using Python, LLM APIs, and modern web technologies.",
    projects: [
      {
        title: "AI-Powered EMI Collection Voice Agent",
        description:
          "Developed a cost-effective AI voice calling agent using Python and LLM APIs without relying on paid voice-agent platforms.",
        points: [
          "Stored call conversations in the database.",
          "Automated follow-up call scheduling on specific dates for EMI collection.",
        ],
      },
      {
        title: "AI Voice Fine-Tuning",
        description:
          "Used my own voice as a reference to fine-tune a customized AI voice for conversations.",
        points: [
          "Reduced dependency on expensive third-party AI voice services.",
        ],
      },
      {
        title: "Automated Analytics Reporting Dashboard",
        description:
          "Developed a web-based dashboard to generate and download analytical reports.",
        points: [
          "Ran queries on page refresh to retrieve and display the latest RMS data.",
        ],
      },
      {
        title: "Database Management & Query Optimization",
        description:
          "Worked on data migration and storing reports in the database, and optimized SQL queries.",
        points: [
          "Identified backend issues and coordinated with developers to troubleshoot and resolve technical problems.",
        ],
      },
    ],
  },
  {
    period: "Aug 2024 – May 2025",
    role: "Project Trainee",
    org: "Micro Digital Solution",
    points: [
      "Evaluated search relevance outputs on Microsoft UHRS for 10 months, improving dataset quality by 20%.",
      "Labeled query-result relevance against detailed annotation guidelines, maintaining a 98%+ task approval rate and supporting search quality improvements.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-inner">
        <span className="mono-tag">
          <ScrollType>Experience</ScrollType>
        </span>
        <h2 className="section-heading" style={{ marginTop: "10px" }}>
          <ScrollType>Where I&apos;ve applied it.</ScrollType>
        </h2>

        <div className="experience-entries">
          {roles.map((item) => (
            item.projects ? (
              <article className="experience-featured" key={item.role}>
                <header className="experience-featured-header">
                  <h3 className="experience-company">
                    <ScrollType>{item.org}</ScrollType>
                  </h3>
                  <p className="experience-role-meta">
                    <ScrollType>{item.role}</ScrollType>
                    <span aria-hidden="true"> · </span>
                    <ScrollType>{item.period}</ScrollType>
                  </p>
                  <p className="experience-summary">
                    <ScrollType>{item.overview}</ScrollType>
                  </p>
                </header>

                <div className="experience-project-grid">
                  {item.projects.map((project) => (
                    <article
                      className="experience-project-card"
                      key={project.title}
                    >
                      <h4>
                        <ScrollType>{project.title}</ScrollType>
                      </h4>
                      <p>
                        <ScrollType>{project.description}</ScrollType>
                      </p>
                      <ul>
                        {project.points.map((point) => (
                          <li key={point}>
                            <ScrollType>{point}</ScrollType>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </article>
            ) : (
              <div className="timeline-item" key={item.role}>
                <span className="timeline-period">
                  <ScrollType>{item.period}</ScrollType>
                </span>
                <div>
                  <h3 className="timeline-role">
                    <ScrollType>{item.role}</ScrollType>
                  </h3>
                  <span className="timeline-org">
                    <ScrollType>{item.org}</ScrollType>
                  </span>
                  <ul className="timeline-list">
                    {item.points.map((point) => (
                      <li key={point}>
                        <ScrollType>{point}</ScrollType>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
