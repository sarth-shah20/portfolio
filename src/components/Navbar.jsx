import { useState, useEffect } from 'react';
import { FaGithub } from 'react-icons/fa';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#" className="navbar__logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          SS<span className="navbar__logo-underscore">_</span>
        </a>

        <div className={`navbar__links ${mobileOpen ? 'navbar__links--open' : ''}`}>
          <div></div><div></div><div></div>
          <a href="#about" onClick={(e) => handleNavClick(e, 'about')}>About</a>
          <a href="#capabilities" onClick={(e) => handleNavClick(e, 'capabilities')}>Skills</a>
          <a href="#work" onClick={(e) => handleNavClick(e, 'work')}>Work</a>
          <a href="#certified" onClick={(e) => handleNavClick(e, 'certified')}>Certs</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a>
        </div>

        <div className="navbar__right">
          <a
            href="https://github.com/sarth-shah20"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__github"
            aria-label="GitHub"
          >
            <FaGithub size={16} />
          </a>

          <a
            href="/resume.pdf"
            download="Sarth_Resume.pdf"
            className="navbar__resume-btn"
          >
            Resume ↓
          </a>

          <button
            className={`navbar__hamburger ${mobileOpen ? 'navbar__hamburger--open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {mobileOpen && <div className="navbar__overlay" onClick={() => setMobileOpen(false)} />}
    </nav>
  );
}
