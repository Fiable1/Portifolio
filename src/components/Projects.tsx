import { ImageWithFallback } from "./figma/ImageWithFallback";
import { projects } from "../data/projects";
import './projects.css'

export function Projects() {
  return (
    <section id="projects" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 mb-3">Featured Projects</h2>
          <p className="lead text-muted mx-auto" style={{ maxWidth: "720px" }}>
            Here are some of my recent projects that showcase my skills and experience
          </p>
        </div>

        <div className="row gy-4">
          {projects.map((project, index) => (
            <div key={index} className="col-md-6">
              <div className="card h-100 shadow-sm overflow-hidden">
                {/* Image */}
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />

                {/* Card Body */}
                <div className="card-body">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text text-muted">{project.description}</p>

                  {/* Technologies */}
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="badge bg-secondary bg-opacity-25 text-dark text-xs px-2 py-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
