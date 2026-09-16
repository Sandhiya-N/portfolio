const groups = [
  {
    title: "Languages",
    items: ["Python", "JavaScript", "SQL", "HTML/CSS"],
  },
  {
    title: "Backend",
    items: ["Django", "FastAPI", "Node.js", "Express", "REST APIs"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Data & AI",
    items: ["Pandas", "OpenAI / LLM APIs", "AI Voice Agents"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    title: "Tools",
    items: ["Git & GitHub", "Postman", "Docker", "Linux"],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-inner">
        <span className="mono-tag">Skills</span>
        <h2 className="section-heading" style={{ marginTop: "10px" }}>
          The stack I build with.
        </h2>

        <div className="skills-grid">
          {groups.map((group) => (
            <div className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="skill-tags">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
