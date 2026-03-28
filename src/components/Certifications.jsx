import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VscAzure } from 'react-icons/vsc';
import './Certifications.css';

gsap.registerPlugin(ScrollTrigger);

const certifications = [
  {
    id: '01',
    name: 'Microsoft Certified: Azure Developer Associate',
    shortName: 'AZ-204',
    issuer: 'Microsoft',
    description: 'Validates expertise in designing, building, testing, and maintaining cloud applications and services on Microsoft Azure.',
    verifyUrl: 'https://learn.microsoft.com/api/credentials/share/en-us/sarth-shah20/373EC746F05C36BE?sharingId=69248E4CE823F700',
    colour: '#0078D4',
  },
  {
    id: '02',
    name: 'Microsoft Certified: Azure Fundamentals',
    shortName: 'AZ-900',
    issuer: 'Microsoft',
    description: 'Demonstrates foundational knowledge of cloud concepts and Azure services, security, privacy, compliance, and trust.',
    verifyUrl: 'https://learn.microsoft.com/api/credentials/share/en-us/sarth-shah20/E127BB37F8137D0F?sharingId=69248E4CE823F700',
    colour: '#0078D4',
  },
];

export default function Certifications() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.certs__label',
        { opacity: 0, y: 20 },
        { scrollTrigger: { trigger: '.certs__label', start: 'top 90%', toggleActions: 'play none none reverse' }, opacity: 1, y: 0, duration: 0.6 }
      );

      gsap.fromTo('.cert-card',
        { opacity: 0, y: 40 },
        {
          scrollTrigger: { trigger: '.certs__grid', start: 'top 90%', toggleActions: 'play none none reverse' },
          opacity: 1, y: 0, duration: 0.7, stagger: 0.1,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section certs" id="certified" ref={sectionRef}>
      <div className="section-number">05</div>
      <span className="section-label certs__label">// certified</span>

      <div className="certs__grid">
        {certifications.map((cert) => (
          <article key={cert.id} className="cert-card">
            <div className="cert-card__top">
              <VscAzure size={24} color={cert.colour} />
              <span className="cert-card__code">{cert.shortName}</span>
            </div>

            <h3 className="cert-card__name">{cert.name}</h3>
            <p className="cert-card__desc">{cert.description}</p>

            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-card__verify"
            >
              Verify ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
