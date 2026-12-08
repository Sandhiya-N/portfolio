import ScrollType from "./ScrollType";

const groups = [
  {
    title: "Languages",
    items: ["Python", "JavaScript", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Backend & APIs",
    items: ["Django", "FastAPI", "REST API Design", "CRUD", "ORM", "Authentication", "Session Management"],
  },
  {
    title: "AI/ML & Data",
    items: ["NLP", "LLM APIs", "Conversational AI", "Speech-to-Text", "Text-to-Speech", "Scikit-learn", "Pandas"],
  },
  {
    title: "Databases",
    items: ["MySQL", "MongoDB"],
  },
  {
    title: "Frontend",
    items: ["Tailwind CSS", "Responsive Design", "CSS Animations"],
  },
  {
    title: "Cloud & Tools",
    items: ["Google Cloud", "AWS", "Azure", "Git", "GitHub", "Docker (basic)"],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-inner">
        <span className="mono-tag">
          <ScrollType>Skills</ScrollType>
        </span>
        <h2 className="section-heading" style={{ marginTop: "10px" }}>
          <ScrollType>The stack I build with.</ScrollType>
        </h2>

        <div className="skills-grid">
          {groups.map((group) => (
            <div className="skill-card" key={group.title}>
              <h3>
                <ScrollType>{group.title}</ScrollType>
              </h3>
              <ul className="skill-tags">
                {group.items.map((item) => (
                  <li key={item}>
                    <ScrollType>{item}</ScrollType>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
