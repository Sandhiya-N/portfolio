import Image from "next/image";
import ScrollType from "./ScrollType";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div>
          <span className="hero-eyebrow">
            <ScrollType immediate>
              Python Developer | Full Stack | AI/ML &amp; LLM Applications
            </ScrollType>
          </span>
          <h1>
            <ScrollType immediate>Hi, I&apos;m Sandhiya N —</ScrollType>
            <br />
            <em className="hero-static-emphasis">
              Building voice agents, REST APIs &amp; data-driven applications.
            </em>
          </h1>
          <p className="hero-role">
            <ScrollType immediate>
              Python · Django · FastAPI · NLP · Machine Learning
            </ScrollType>
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a
              href="https://github.com/Sandhiya-N"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/sandhiya-nallan-3322ab286"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              LinkedIn
            </a>
            <a
              href="/sandhiya-python.pdf"
              download="Sandhiya_N_Resume.pdf"
              className="btn btn-ghost"
            >
              Download Resume
            </a>
          </div>
        </div>
        <div className="hero-portrait-frame">
          <Image
            src="/sandhiya-portrait.png"
            alt="Portrait of Sandhiya N"
            width={1241}
            height={1268}
            priority
            className="hero-portrait"
          />
        </div>
      </div>
    </section>
  );
}
