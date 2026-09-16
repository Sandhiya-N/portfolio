export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-inner">
        <span className="mono-tag">About</span>
        <h2 className="section-heading" style={{ marginTop: "10px" }}>
          Hi, I&apos;m Sandhiya N.
        </h2>

        <div className="about-grid">
          <div className="about-body">
            <p>
              I&apos;m a <strong>Electronics and Communication / ECE graduate</strong> and
              Python Developer with hands-on internship experience building{" "}
              <strong>backend applications, REST APIs, AI-powered voice
              agents, and data-driven applications</strong>.
            </p>
           
            
          </div>

          <dl className="about-facts">
            <div className="about-fact">
              <dt>Background</dt>
              <dd>B.E. ECE</dd>
            </div>
            <div className="about-fact">
              <dt>Experience</dt>
              <dd>5-month Python Developer Internship</dd>
            </div>
            <div className="about-fact">
              <dt>Focus areas</dt>
              <dd>Backend systems, REST APIs, AI-powered apps</dd>
            </div>
            <div className="about-fact">
              <dt>Core stack</dt>
              <dd>Python, Django, FastAPI, React, Node.js</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
