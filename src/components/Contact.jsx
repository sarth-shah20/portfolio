import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaLinkedin } from 'react-icons/fa';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact__headline',
        { opacity: 0, y: 40 },
        { scrollTrigger: { trigger: '.contact__headline', start: 'top 90%', toggleActions: 'play none none reverse' }, opacity: 1, y: 0, duration: 0.8 }
      );
      gsap.fromTo('.contact__sub',
        { opacity: 0, y: 20 },
        { scrollTrigger: { trigger: '.contact__sub', start: 'top 90%', toggleActions: 'play none none reverse' }, opacity: 1, y: 0, duration: 0.6, delay: 0.2 }
      );
      gsap.fromTo('.contact__links',
        { opacity: 0, y: 20 },
        { scrollTrigger: { trigger: '.contact__links', start: 'top 90%', toggleActions: 'play none none reverse' }, opacity: 1, y: 0, duration: 0.6, delay: 0.3 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="contact" id="contact" ref={sectionRef}>

      <span className="section-label contact__label">// contact</span>

      <div className="contact__body">
        <h2 className="contact__headline">
          Let's build something<br />that stays up.
        </h2>

        <p className="contact__sub">
          Open to backend & DevOps roles. Let's connect.
        </p>

        <div className="contact__links">
          <a href="mailto:sarthshah333@gmail.com" className="contact__link">
            sarthshah333@gmail.com
          </a>
          <span className="contact__divider">·</span>
          <a
            href="https://linkedin.com/in/sarth-shah20"
            target="_blank"
            rel="noopener noreferrer"
            className="contact__link"
          >
            <FaLinkedin size={14} /> LinkedIn ↗
          </a>
        </div>
      </div>

      <footer className="contact__footer">
        <span className="contact__footer-left">© 2026 Sarth Shaha</span>
        <span className="contact__footer-right">
          <span className="contact__footer-dot" />
          [ ALL SYSTEMS OPERATIONAL ]
        </span>
      </footer>
    </section>
  );
}
