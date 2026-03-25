import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const skillDomains = [
  {
    number: '01',
    name: 'Backend Development',
    tags: ['Python', 'Go', 'Django', 'FastAPI', 'DRF', 'PostgreSQL'],
  },
  {
    number: '02',
    name: 'CI/CD & GitOps',
    tags: ['Azure DevOps', 'ArgoCD', 'GitHub Actions', 'Docker', 'Kubernetes', 'Helm', 'Terraform'],
  },
  {
    number: '03',
    name: 'Cloud Infrastructure',
    tags: ['Azure', 'AWS', 'AKS', 'EC2', 'Boto3', 'SQS', 'Terraform'],
  },
  {
    number: '04',
    name: 'Systems & Tooling',
    tags: ['Linux', 'Bash', 'Docker', 'Git', 'Shell Scripting'],
  },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.skills__label',
        { opacity: 0, y: 20 },
        {
          scrollTrigger: {
            trigger: '.skills__label',
            start: 'top 90%',
          },
          opacity: 1, y: 0, duration: 0.6,
        }
      );

      gsap.fromTo('.skills__row',
        { opacity: 0, y: 30 },
        {
          scrollTrigger: {
            trigger: '.skills__rows',
            start: 'top 90%',
          },
          opacity: 1, y: 0, duration: 0.6, stagger: 0.12,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section skills" id="capabilities" ref={sectionRef}>
      <div className="section-number">02</div>
      <span className="section-label skills__label">// capabilities</span>

      <div className="skills__rows">
        {skillDomains.map((domain, i) => (
          <div
            key={domain.number}
            className={`skills__row ${hoveredIndex === i ? 'skills__row--active' : ''}`}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="skills__row-left">
              <span className="skills__row-number">{domain.number}</span>
              <span className="skills__row-name">{domain.name}</span>
            </div>

            <div className="skills__row-tags">
              {domain.tags.map((tag) => (
                <span key={tag} className="skills__tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
