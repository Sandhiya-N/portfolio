const certifications = [
  {
    name: "Software Engineer Intern",
    issuer: "HackerRank",
    year: "2025",
    link: "https://drive.google.com/file/d/1faU3jcN0WfefNBB_hP1SMmCAwssR175h/view?usp=drivesdk",

  },
  {
    name: "Cyber Job Simulation",
    issuer: "Deloitte",
    year: "2025",
    link: "https://drive.google.com/file/d/1QfqMWhgrogJte17IKpeFzqwVqvHHBM30/view?usp=drivesdk",

  },
  {
    name: "Basics of Python",
    issuer: "infosys Springboard",
    year: "2025",
    link: "https://drive.google.com/file/d/1XsKVDPEpcnxGGEESMo2a_tdkqD9M2anZ/view?usp=drivesdk",

  },
  {
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2023",
    link: "https://drive.google.com/file/d/1yOMAB9nHLwPz3t7k-lbqBhMGX70unvRm/view?usp=drivesdk",

  },
];


export default function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="section-inner">
        <span className="mono-tag">Certifications</span>
        <h2 className="section-heading" style={{ marginTop: "10px" }}>
          Continued learning, on record.
        </h2>

        <div className="cert-list">
          {certifications.map((cert) => (
            <div className="cert-item" key={cert.name}>
              <div>
                <span className="cert-name">{cert.name}</span>
                <span className="cert-issuer">{cert.issuer}</span>
              </div>
              <div className="cert-meta">
                <span className="cert-year">{cert.year}</span>
                <a
                  className="cert-link"
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View certificate
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
