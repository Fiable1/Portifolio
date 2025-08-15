import { Calendar } from "lucide-react";
import { experiences } from "../data/experiences";

export function Experience() {
  return (
    <section id="experience" className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 mb-3">Work Experience</h2>
          <p className="lead text-muted mx-auto" style={{ maxWidth: "720px" }}>
            My professional journey and the experiences that shaped my expertise
          </p>
        </div>

        <div className="d-flex flex-column gap-4">
          {experiences.map((experience, index) => (
            <div key={index} className="card position-relative shadow-sm">
              <div className="card-header">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2">
                  <div>
                    <h5 className="mb-1">{experience.title}</h5>
                    <p className="text-primary mb-0">{experience.company}</p>
                  </div>
                  <div className="d-flex align-items-center text-muted">
                    <Calendar size={16} className="me-2" />
                    <span>{experience.period}</span>
                  </div>
                </div>
              </div>

              <div className="card-body">
                <p className="mb-3">{experience.description}</p>
                <div className="d-flex flex-wrap gap-2">
                  {experience.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="badge bg-secondary text-light text-xs px-2 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Vertical connector line (optional visual cue) */}
              {index < experiences.length - 1 && (
                <div
                  className="position-absolute start-0 bottom-0 translate-middle-x d-none d-md-block"
                  style={{
                    left: "24px",
                    height: "32px",
                    width: "1px",
                    backgroundColor: "#dee2e6",
                  }}
                ></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
