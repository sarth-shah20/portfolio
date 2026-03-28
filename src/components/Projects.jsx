import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: '01',
    name: 'Structra',
    systemTag: '[ Django · PostgreSQL · Docker · SaaS ]',
    description:
      'Full production SaaS for system design collaboration. Django REST backend, multi-tenant workspaces, AI-powered evaluation engine, Razorpay billing, async Celery workers, OAuth flows. Built the entire backend from scratch, alone.',
    stack: ['Python', 'Django', 'DRF', 'PostgreSQL', 'Cloudfront', 'Docker', 'AWS SQS', 'Razorpay'],
    link: 'https://github.com/sarth-shah20/structra-backend',
  },
  {
    number: '02',
    name: 'Stasis',
    systemTag: '[ Go · Systems · Concurrency ]',
    description:
      "A Go-based systems project — a deep dive into Go's concurrency model, efficient memory patterns, and low-level thinking. Backend instincts applied to a compiled, lower-level context.",
    stack: ['Go', 'Systems', 'Concurrency'],
    link: 'https://github.com/sarth-shah20/stasis',
  },
  {
    number: '03',
    name: 'Azure GitOps CI/CD Pipeline',
    systemTag: '[ Azure DevOps · ArgoCD · AKS · Terraform ]',
    description:
      'End-to-end GitOps pipeline for a multi-microservice voting app. CI on Azure DevOps, manifest updates via shell script, ArgoCD pull-based sync to AKS, Terraform-provisioned infra. A complete production deployment story.',
    stack: ['Azure DevOps', 'ArgoCD', 'AKS', 'Kubernetes', 'Terraform', 'Docker', 'Helm'],
    link: 'https://github.com/sarth-shah20/Azure-DevOps-CI-CD-Implementation',
  },
];

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.projects__label',
        { opacity: 0, y: 20 },
        { scrollTrigger: { trigger: '.projects__label', start: 'top 90%', toggleActions: 'play none none reverse' }, opacity: 1, y: 0, duration: 0.6 }
      );

      document.querySelectorAll('.project-card').forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 60 },
          {
            scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none reverse' },
            opacity: 1, y: 0, duration: 0.8, delay: i * 0.1, ease: 'power2.out',
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section projects" id="work" ref={sectionRef}>
      <div className="section-number">03</div>
      <span className="section-label projects__label">// projects</span>

      <div className="projects__list">
        {projects.map((project) => (
          <article key={project.number} className="project-card">
            <div className="project-card__accent" />
            <div className="project-card__content">
              <span className="project-card__number">Project {project.number}</span>
              <h3 className="project-card__name">{project.name}</h3>
              <span className="project-card__tag">{project.systemTag}</span>
              <p className="project-card__desc">{project.description}</p>

              <div className="project-card__bottom">
                <div className="project-card__stack">
                  {project.stack.map((tech) => (
                    <span key={tech} className="project-card__pill">{tech}</span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card__link"
                >
                  GitHub <span>↗</span>
                </a>
              </div>
            </div>

            <div className="project-card__signal">
              <span style={{ height: '12px' }} />
              <span style={{ height: '20px' }} />
              <span style={{ height: '8px' }} />
              <span style={{ height: '16px' }} />
              <span style={{ height: '24px' }} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
