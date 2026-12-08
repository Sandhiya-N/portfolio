import ScrollType from "./ScrollType";

const roles = [
  {
    period: "Feb 2026 – Jun 2026",
    role: "Python Developer Intern",
    org: "Rupenet Payments Solution",
    points: [
      "Developed conversational AI voice agents with NLP, LLM APIs, and speech-to-text/text-to-speech services, achieving 92% intent recognition accuracy.",
      "Automated end-to-end voice workflows through LLM and REST API integration, reducing manual support effort by 70%.",
      "Optimized real-time voice processing with FastAPI, improving response time by 40%.",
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

        <div>
          {roles.map((item) => (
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
          ))}
        </div>
      </div>
    </section>
  );
}
