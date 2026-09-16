export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="section-inner">
        <span className="mono-tag">Contact</span>
        <h2 className="section-heading" style={{ marginTop: "10px" }}>
          Let&apos;s build something.
        </h2>

        <div className="contact-grid">
          <div className="contact-note">
            <p>
              I&apos;m open to Python Developer, Backend, and Full-Stack
              roles — especially teams working on APIs and AI-powered
              products.
            </p>
            <p>Reach out directly, or find me on the platforms below.</p>
          </div>

          <div className="contact-list">
            <a href="mailto:20sandhiyanallan@gmail.com">
              Email <span className="mono-tag">20sandhiyanallan@gmail.com</span>
            </a>
            <a
              href="https://www.linkedin.com/in/sandhiya-nallan-3322ab286/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <span className="mono-tag">/in/sandhiya-nallan-3322ab286</span>
            </a>
            <a
              href="https://github.com/Sandhiya-N"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span className="mono-tag">/Sandhiya-N</span>
            </a>
            <a
              href="https://drive.google.com/file/d/1cYhwTmnwPtiGgMn4nCXFwNob7uJ6coAr/view?usp=drivesdk"
              target="_blank"
              rel="noreferrer"
            >
              Resume <span className="mono-tag">.pdf</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
