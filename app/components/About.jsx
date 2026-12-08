import ScrollType from "./ScrollType";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-inner">
        <span className="mono-tag">
          <ScrollType>About</ScrollType>
        </span>
        <h2 className="section-heading" style={{ marginTop: "10px" }}>
          <ScrollType>Hi, I&apos;m Sandhiya N.</ScrollType>
        </h2>

        <div className="about-grid">
          <div className="about-body">
            <p>
              <ScrollType>
                I&apos;m a <strong>Full Stack Python Developer</strong> with hands-on
                experience building <strong>LLM-powered voice agents, REST APIs,
                and database-driven Django applications</strong>. My work spans
                Django, FastAPI, NLP, machine learning, and modern frontend
                development, backed by MySQL and MongoDB.
              </ScrollType>
            </p>
            <p>
              <ScrollType>
                I&apos;m also an AWS Certified Cloud Practitioner.
              </ScrollType>
            </p>
           
            
          </div>

          <dl className="about-facts">
            <div className="about-fact">
              <dt>
                <ScrollType>Background</ScrollType>
              </dt>
              <dd>
                <ScrollType>Mailam Engineering College · 2020–2024 · CGPA 8.47/10</ScrollType>
              </dd>
            </div>
            <div className="about-fact">
              <dt>
                <ScrollType>Experience</ScrollType>
              </dt>
              <dd>
                <ScrollType>Python Developer Intern · Feb–Jun 2026</ScrollType>
              </dd>
            </div>
            <div className="about-fact">
              <dt>
                <ScrollType>Focus areas</ScrollType>
              </dt>
              <dd>
                <ScrollType>LLM applications, NLP, APIs, ML</ScrollType>
              </dd>
            </div>
            <div className="about-fact">
              <dt>
                <ScrollType>Core stack</ScrollType>
              </dt>
              <dd>
                <ScrollType>Python, Django, FastAPI, MySQL, MongoDB</ScrollType>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
