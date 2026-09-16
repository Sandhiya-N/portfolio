const roles = [
  {
    period: "Feb 2026 – June 2026",
    role: "Python Developer Trainee",
    org: "Rupeynet Payments",
    points: [
      "Built and maintained backend applications and REST APIs using Python, Django, and FastAPI.",
      "Developed an AI-powered voice agent, integrating LLM/AI APIs for natural conversational responses.",
      "Worked on data-driven features — cleaning, processing, and serving data through API endpoints.",
      "Collaborated with the team on debugging, code reviews, and deploying features to production.",
    ],
  },
  {
    period: "Aug 2024 – May 2025",
    role: "Project Trainee",
    org: "Micro Digital Solution",
    points: [
      "Worked on Microsoft UHRS data validation and search relevance tasks to support high-quality datasets.",
      "Maintained a 98%+ task approval rate throughout the 10-month tenure.",
      "Validated search relevance outputs and contributed to a 20% improvement in dataset quality.",
      "Consistently completed tasks with high accuracy while meeting turnaround requirements.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-inner">
        <span className="mono-tag">Experience</span>
        <h2 className="section-heading" style={{ marginTop: "10px" }}>
          Where I&apos;ve applied it.
        </h2>

        <div>
          {roles.map((item) => (
            <div className="timeline-item" key={item.role}>
              <span className="timeline-period">{item.period}</span>
              <div>
                <h3 className="timeline-role">{item.role}</h3>
                <span className="timeline-org">{item.org}</span>
                <ul className="timeline-list">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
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
