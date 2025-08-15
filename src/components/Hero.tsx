import { Download, Github, Linkedin, Mail } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback"; // Assuming this path is correct
import './Hero.css'

export function Hero() {
  return (
    <section className="py-5 m-5">
      <div className="container">
        <div className="row align-items-center">
          {/* Text Section */}
          <div className="col-lg-6 mb-4 mb-lg-0">
            <div className="mb-4">
              <p className="text-dark">Hello, I'm</p>
              <h1 className="display-4 fw-bold">Fiable MUNEZERO</h1>
              <h2 className="h4 text-muted">Frontend Developer</h2>
              <p className="lead text-muted">
                I create beautiful and functional web applications using modern technologies.
                Passionate about clean code, user experience, and continuous learning.
              </p>
            </div>

            {/* Buttons */}
            <div className="d-flex flex-column flex-sm-row gap-3 mb-4">
              <a href="#contact" className="btn btn-dark btn-lg d-flex align-items-center">
                <Mail className="me-2" size={20} />
                Contact Me
              </a>
              <a href="/resume.pdf" download className="btn btn-outline-dark btn-lg d-flex align-items-center">
                <Download className="me-2" size={20} />
                Download CV
              </a>
            </div>

            {/* Social Icons */}
            <div className="d-flex gap-3">
              <a href="https://github.com/Fiable1" target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary btn-lg rounded-circle">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/munezero-fiable-66531831a/" target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary btn-lg rounded-circle">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Image Section */}
          <div className="col-lg-6 text-center position-relative">
            <div className="position-relative z-1">
              <ImageWithFallback
                src="/profile.jpg"
                //https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face
                alt="John Developer"
                className="rounded-circle shadow-lg img-fluid image-float" // The image-float class is still here
                style={{ width: "320px", height: "320px", objectFit: "cover" }}
              />
            </div>
            <div
              className="position-absolute top-50 start-50 translate-middle rounded-circle"
              style={{
                width: "360px",
                height: "360px",
                background: "linear-gradient(to right, rgba(0,123,255,0.2), rgba(108,117,125,0.2))",
                filter: "blur(60px)",
                zIndex: 0,
              }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}