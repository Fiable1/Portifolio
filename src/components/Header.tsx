import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "../data/navigation";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="position-fixed top-0 w-100 bg-white bg-opacity-75 border-bottom shadow-sm z-3">
      <nav className="container py-3">
        <div className="d-flex justify-content-between align-items-center">
          {/* Logo */}
          <h1 className="h5 mb-0">F Developer</h1>

          {/* Desktop Navigation */}
          <div className="d-none d-md-flex align-items-center gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-dark text-decoration-none px-3 py-2 rounded transition-purple"
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" className="btn btn-dark ms-3">
              Get In Touch
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="btn btn-outline-dark d-md-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="d-md-none mt-3 border-top pt-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="d-block text-dark text-decoration-none px-3 py-2 rounded transition"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" className="btn btn-dark w-100 mt-3">
              Get In Touch
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
