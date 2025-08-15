import { skillCategories } from "../data/skills";

export function Skills() {
  return (
    <section id="skills" className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 mb-3">Skills & Technologies</h2>
          <p className="lead text-muted mx-auto" style={{ maxWidth: "720px" }}>
            Here are the technologies I work with to bring ideas to life
          </p>
        </div>

        <div className="row gy-4">
          {skillCategories.map((category, index) => (
            <div key={index} className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-header text-center">
                  <h5 className="mb-0">{category.title}</h5>
                </div>
                <div className="card-body">
                  <div className="d-flex flex-wrap justify-content-center gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="badge bg-secondary text-light text-sm px-3 py-2"
                      >
                        {skill}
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
