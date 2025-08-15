import { highlights } from "../data/about";

export function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 mb-3">About Me</h2>
          <p className="lead text-muted mx-auto" style={{ maxWidth: "720px" }}>
            I'm a passionate full-stack developer with 2+ years of experience creating web applications.
            I love turning complex problems into simple, beautiful solutions.
          </p>
        </div>

        <div className="row align-items-center gy-5">
          {/* Text Section */}
          <div className="col-lg-6">
            <p className="fs-5">
              My journey in software development started during my software development studies,
              where I discovered my passion for creating digital solutions that make a real impact.
              Since then, I've worked with startups and established companies, helping them build
              robust webs.
            </p>
            <p className="fs-5">
              I specialize in React, Node.js, and modern web technologies. When I'm not coding,
              you can find me exploring new frameworks, contributing to open-source projects,
              or mentoring other developers.
            </p>
          </div>

          {/* Highlights Section */}
          <div className="col-lg-6">
            <div className="row g-4">
              {highlights.map((item, index) => (
                <div key={index} className="col-sm-6">
                  <div className="card text-center h-100 shadow-sm">
                    <div className="card-body pt-4">
                      <div
                        className="d-flex align-items-center justify-content-center bg-primary bg-opacity-10 rounded mb-3 mx-auto"
                        style={{ width: "48px", height: "48px" }}
                      >
                        <item.icon className="text-primary" size={24} />
                      </div>
                      <h5 className="card-title mb-2">{item.title}</h5>
                      <p className="card-text text-muted small">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
