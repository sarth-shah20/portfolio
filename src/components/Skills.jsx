import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  SiPython, SiGo, SiDjango, SiReact, SiTailwindcss, SiPostgresql,
  SiGithubactions, SiDocker, SiKubernetes, SiArgo,
  SiLinux, SiGnubash, SiGit, SiTerraform,
} from 'react-icons/si';
import { VscAzure, VscAzureDevops } from 'react-icons/vsc';
import { FaAws } from 'react-icons/fa';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  'Python': SiPython,
  'Go': SiGo,
  'Django': SiDjango,
  'REST API': SiDjango,
  'React': SiReact,
  'TailwindCSS': SiTailwindcss,
  'PostgreSQL': SiPostgresql,
  'Azure DevOps': VscAzureDevops,
  'ArgoCD': SiArgo,
  'GitHub Actions': SiGithubactions,
  'Docker': SiDocker,
  'Kubernetes': SiKubernetes,
  'Terraform': SiTerraform,
  'Azure': VscAzure,
  'AWS': FaAws,
  'AKS': VscAzure,
  'EC2': FaAws,
  'IAM': FaAws,
  'SQS': FaAws,
  'Cloudfront': FaAws,
  'S3': FaAws,
  'ECS': FaAws,
  'RDS': FaAws,
  'Boto3': FaAws,
  'Linux': SiLinux,
  'Bash': SiGnubash,
  'Git': SiGit,
  'Shell Scripting': SiGnubash,
};

const skillDomains = [
  {
    number: '01',
    name: 'Backend Development',
    tags: ['Python', 'Go', 'Django', 'REST API', 'React', 'TailwindCSS', 'PostgreSQL'],
  },
  {
    number: '02',
    name: 'CI/CD & GitOps',
    tags: ['Azure DevOps', 'ArgoCD', 'GitHub Actions', 'Docker', 'Kubernetes'],
  },
  {
    number: '03',
    name: 'Cloud Infrastructure',
    tags: ['Azure', 'AWS', 'AKS', 'EC2', 'IAM', 'SQS', 'Cloudfront', 'S3', 'ECS', 'RDS'],
  },
  {
    number: '04',
    name: 'Systems & Tooling',
    tags: ['Linux', 'Docker', 'Git', 'Shell Scripting'],
  },
  {
    number: '05',
    name: 'Automation',
    tags: ['Terraform', 'Boto3', 'Bash'],
  },
];

function TagIcon({ name }) {
  const Icon = iconMap[name];
  if (!Icon) return null;
  try {
    return <Icon size={12} />;
  } catch {
    return null;
  }
}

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
      <span className="section-label skills__label">// tech stack</span>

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
                <span key={tag} className="skills__tag">
                  <TagIcon name={tag} />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
