import ScrollType from "./ScrollType";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="section-inner">
        <span className="mono-tag">
          <ScrollType>Contact</ScrollType>
        </span>
        <h2 className="section-heading" style={{ marginTop: "10px" }}>
          <ScrollType>Let&apos;s build something.</ScrollType>
        </h2>

        <div className="contact-grid">
          <div className="contact-note">
            <p>
              <ScrollType>
                I&apos;m open to Python Developer, Backend, and Full-Stack
                roles — especially teams working on APIs and AI-powered
                products.
              </ScrollType>
            </p>
            <p>
              <ScrollType>Reach out directly, or find me on the platforms below.</ScrollType>
            </p>
          </div>

          <div className="contact-list">
            <a href="mailto:20sandhiyanallan@gmail.com">
              Email <span className="mono-tag">20sandhiyanallan@gmail.com</span>
            </a>
            <a href="tel:+919344363967">
              Phone <span className="mono-tag">+91 93443 63967</span>
            </a>
            <a href="https://maps.google.com/?q=Chennai,+Tamil+Nadu" target="_blank" rel="noreferrer">
              Location <span className="mono-tag">Chennai, Tamil Nadu</span>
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
              href="/sandhiya-python.pdf"
              download="Sandhiya_N_Resume.pdf"
            >
              Resume <span className="mono-tag">.pdf</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
