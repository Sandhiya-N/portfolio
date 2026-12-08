import ScrollType from "./ScrollType";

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
    name: "Python",
    issuer: "Infosys Springboard",
    year: "2025",
    link: "https://drive.google.com/file/d/1XsKVDPEpcnxGGEESMo2a_tdkqD9M2anZ/view?usp=drivesdk",

  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2024",
    link: "https://drive.google.com/file/d/1yOMAB9nHLwPz3t7k-lbqBhMGX70unvRm/view?usp=drivesdk",

  },
];


export default function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="section-inner">
        <span className="mono-tag"><ScrollType>Certifications</ScrollType></span>
        <h2 className="section-heading" style={{ marginTop: "10px" }}>
          <ScrollType>Continued learning, on record.</ScrollType>
        </h2>

        <div className="cert-list">
          {certifications.map((cert) => (
            <div className="cert-item" key={cert.name}>
              <div>
                <span className="cert-name"><ScrollType>{cert.name}</ScrollType></span>
                <span className="cert-issuer"><ScrollType>{cert.issuer}</ScrollType></span>
              </div>
              <div className="cert-meta">
                <span className="cert-year"><ScrollType>{cert.year}</ScrollType></span>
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
