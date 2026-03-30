import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about__label',
        { opacity: 0, y: 20 },
        { scrollTrigger: { trigger: '.about__label', start: 'top 90%', toggleActions: 'play none none reverse' }, opacity: 1, y: 0, duration: 0.6 }
      );
      gsap.fromTo('.about__bio p',
        { opacity: 0, y: 30 },
        { scrollTrigger: { trigger: '.about__bio', start: 'top 90%', toggleActions: 'play none none reverse' }, opacity: 1, y: 0, duration: 0.7, stagger: 0.15 }
      );
      gsap.fromTo('.about__terminal',
        { opacity: 0, x: 40 },
        { scrollTrigger: { trigger: '.about__terminal', start: 'top 90%', toggleActions: 'play none none reverse' }, opacity: 1, x: 0, duration: 0.8 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section about" id="about" ref={sectionRef}>
      <div className="section-number">01</div>

      <div className="about__grid">
        <div className="about__left">
          <span className="section-label about__label">// about</span>

          <div className="about__bio">
            <p>
              I'm a final-year CS student at VIT Vellore. I build backends that scale,
              pipelines that ship, and cloud infrastructure that stays up. My flagship
              project, Structra, is a full production SaaS — Django REST API, multi-tenant
              workspaces, AI evaluation engine, Razorpay billing, async workers.
            </p>
            <p>
              I work at the bottom of the stack — the part most people don't see. That's
              exactly where I want to be.
            </p>
            <p>
              Outside of code, I watch too many movies and think about DevOps at
              2am. Sometimes both at once.
            </p>
          </div>
        </div>

        <div className="about__right">
          <div className="about__terminal">
            <div className="about__terminal-header">
              <span className="about__terminal-dot about__terminal-dot--red" />
              <span className="about__terminal-dot about__terminal-dot--yellow" />
              <span className="about__terminal-dot about__terminal-dot--green" />
              <span className="about__terminal-title">sarth@portfolio:~</span>
            </div>
            <div className="about__terminal-body">
              <div className="about__terminal-line">
                <span className="about__terminal-key">&gt; NAME</span>
                <span className="about__terminal-val">Sarth Shaha</span>
              </div>
              <div className="about__terminal-line">
                <span className="about__terminal-key">&gt; LOCATION</span>
                <span className="about__terminal-val">Pune, IN</span>
              </div>
              <div className="about__terminal-line">
                <span className="about__terminal-key">&gt; INSTITUTE</span>
                <span className="about__terminal-val">VIT Vellore</span>
              </div>
              <div className="about__terminal-line">
                <span className="about__terminal-key">&gt; STACK</span>
                <span className="about__terminal-val">Python · Go · Django</span>
              </div>
              <div className="about__terminal-line">
                <span className="about__terminal-key">&gt; CLOUD</span>
                <span className="about__terminal-val">Azure · AWS</span>
              </div>
              <div className="about__terminal-line">
                <span className="about__terminal-key">&gt; STATUS</span>
                <span className="about__terminal-val about__terminal-val--status">
                  <span className="about__terminal-status-dot" />
                  BUILDING THE INVISIBLE PART
                </span>
              </div>
              <div className="about__terminal-line">
                <span className="about__terminal-key">&gt; UPTIME</span>
                <span className="about__terminal-val about__terminal-val--uptime">99.9%</span>
              </div>
              <div className="about__terminal-cursor">█</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
