import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { type FormData, initialFormData, handleFormSubmit } from "../utils/contact";

export function Contact() {
  const [formData, setFormData] = useState<FormData>(initialFormData);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleFormSubmit(formData);
    setFormData(initialFormData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 mb-3">Get In Touch</h2>
          <p className="lead text-muted mx-auto" style={{ maxWidth: "720px" }}>
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </div>

        <div className="row gy-5">
          {/* Contact Info */}
          <div className="col-lg-6">
            <h4 className="mb-3">Let's start a conversation</h4>
            <p className="text-muted">
              I'm always open to discussing new opportunities, interesting projects,
              or just having a chat about technology and development.
            </p>

            <div className="d-flex flex-column gap-3 mt-4">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-primary bg-opacity-10 rounded d-flex align-items-center justify-content-center" style={{ width: "40px", height: "40px" }}>
                  <Mail className="text-primary" size={20} />
                </div>
                <div>
                  <p className="fw-medium mb-0">Email</p>
                  <p className="text-muted mb-0">fiablemunezero@gmail.com@email.com</p>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <div className="bg-primary bg-opacity-10 rounded d-flex align-items-center justify-content-center" style={{ width: "40px", height: "40px" }}>
                  <Phone className="text-primary" size={20} />
                </div>
                <div>
                  <p className="fw-medium mb-0">Phone</p>
                  <a href={`tel:+250795125508`} className="text-muted mb-0">+250 (795) 125-508</a>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <div className="bg-primary bg-opacity-10 rounded d-flex align-items-center justify-content-center" style={{ width: "40px", height: "40px" }}>
                  <MapPin className="text-primary" size={20} />
                </div>
                <div>
                  <p className="fw-medium mb-0">Location</p>
                  <p className="text-muted mb-0">Kanombe ,Kigali , Rwanda</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-6">
            <div className="card shadow-sm">
              <div className="card-header">
                <h5 className="mb-1">Send me a message</h5>
                <p className="text-muted mb-0">
                  Fill out the form below and I'll get back to you as soon as possible.
                </p>
              </div>
              <div className="card-body">
                <form onSubmit={onSubmit} className="row g-3">
                  <div className="col-sm-6">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="form-control"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-sm-6">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-control"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="subject" className="form-label">Subject</label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      className="form-control"
                      placeholder="Project inquiry, collaboration, etc."
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      className="form-control"
                      rows={5}
                      placeholder="Tell me about your project or what you'd like to discuss..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-dark w-100">
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
