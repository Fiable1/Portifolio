import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-top mt-5">
      <div className="container py-5">
        <div className="row gy-4">
          {/* Branding */}
          <div className="col-md-4">
            <h5 className="mb-3">F Developer</h5>
            <p className="text-muted">
              Creating beautiful and functional web applications with passion and precision.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4">
            <h6 className="mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="#about" className="text-muted text-decoration-none">About</a></li>
              <li><a href="#skills" className="text-muted text-decoration-none">Skills</a></li>
              <li><a href="#projects" className="text-muted text-decoration-none">Projects</a></li>
              <li><a href="#experience" className="text-muted text-decoration-none">Experience</a></li>
              <li><a href="#contact" className="text-muted text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="col-md-4">
            <h6 className="mb-3">Connect</h6>
            <div className="d-flex gap-2">
              <a href="https://github.com/Fiable1" target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary rounded-circle p-2">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/munezero-fiable-66531831a/" target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary rounded-circle p-2">
                <Linkedin size={20} />
              </a>
              <a href="https://x.com/fiable_munezero" target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary rounded-circle p-2">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-top pt-4 mt-4 text-center">
          <p className="text-muted mb-0">
            © {currentYear} Fiable Developer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
