import { useEffect, useRef } from 'react';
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
    name: 'Backend',
    tags: ['Python', 'Go', 'Django', 'REST API', 'PostgreSQL'],
  },
  {
    number: '02`',
    name: 'Frontend',
    tags: ['React', 'TailwindCSS'],
  },
  {
    number: '03',
    name: 'CI/CD & GitOps',
    tags: ['Azure DevOps', 'ArgoCD', 'GitHub Actions', 'Docker', 'Kubernetes'],
  },
  {
    number: '04',
    name: 'Automation',
    tags: ['Terraform', 'Boto3', 'Bash'],
  },
  {
    number: '05',
    name: 'Cloud Infrastructure',
    tags: ['Azure', 'AWS', 'AKS', 'SQS', 'Cloudfront', 'ECS', 'RDS'],
  },
  {
    number: '06',
    name: 'Systems & Tooling',
    tags: ['Linux', 'Docker', 'Git', 'Shell Scripting'],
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

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.skills__label',
        { opacity: 0, y: 20 },
        { scrollTrigger: { trigger: '.skills__label', start: 'top 90%', toggleActions: 'play none none reverse' }, opacity: 1, y: 0, duration: 0.6 }
      );
      gsap.fromTo('.skills__card',
        { opacity: 0, y: 30 },
        { scrollTrigger: { trigger: '.skills__grid', start: 'top 90%', toggleActions: 'play none none reverse' }, opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section skills" id="capabilities" ref={sectionRef}>
      <div className="section-number">02</div>
      <span className="section-label skills__label">// tech stack</span>

      <div className="skills__grid">
        {skillDomains.map((domain, i) => (
          <div key={domain.number} className="skills__card">
            
            <div className="skills__card-name">{domain.name}</div>
            <div className="skills__card-tags">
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
