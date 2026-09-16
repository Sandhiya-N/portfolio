const projects = [
  {
    
    title: "PulseRoom",
    image: "/projects/pulseroom.png",
    description:
      "A real-time collaboration / chat room application with live updates, built with a focus on responsive UI and a clean backend API.",
    tags: ["React", "Node.js", "REST API", "WebSockets"],
    code: "https://github.com/Sandhiya-N/pulseroom",
  },
  {
    
    title: "AI-CRM — AI-Powered Healthcare CRM",
    image: "/projects/skill-gap.png",
    description:
      "An AI-powered healthcare CRM that uses LLMs and LangGraph to transform natural-language HCP interactions into structured CRM data, with a FastAPI backend and React frontend.",
    tags: ["FastAPI", "React", "LangGraph", "LLM APIs", "Sentiment Analysis"],
    code: "https://github.com/Sandhiya-N/ai-crm",
  },
  {
    
    title: "AI Voice Agent",
    image: "/projects/ai-voice-agent.png",
    description:
      "An AI-powered voice agent that understands spoken queries and responds conversationally, built using FastAPI and LLM/AI APIs.",
    tags: ["FastAPI", "Python", "AI / LLM APIs", "Speech-to-Text"],
    code: "https://github.com/Sandhiya-N/ai-voice-agent",
  },
  {
    
    title: "Skill Gap Analyzer",
    image: "/projects/skill-gap.png",
    description:
      "A data-driven web app that compares a user's skills against a target role and highlights the gaps, with recommendations to close them.",
    tags: ["Python", "React", "Data Analysis", "REST API"],
    code: "https://github.com/Sandhiya-N/skill-gap-analyzer",
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-inner">
        <span className="mono-tag">Projects</span>
        <h2 className="section-heading" style={{ marginTop: "10px" }}>
          Things I&apos;ve built end to end.
        </h2>

        <div className="projects-list">
          {projects.map((project) => (
            <div className="project-row" key={project.title}>
              <div className="project-thumb">
                <img src={project.image} alt={`${project.title} preview`} />
              </div>
              <div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                {project.details && (
                  <ul className="project-details">
                    {project.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                )}
                <ul className="project-tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="project-links">
                  <a href={project.code} target="_blank" rel="noreferrer">
                    Source code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
