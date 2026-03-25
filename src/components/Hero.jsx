import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Hero.css';

export default function Hero() {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });

  // Particle canvas system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];

    const isMobile = window.innerWidth < 768;
    const PARTICLE_COUNT = isMobile ? 60 : 140;
    const CONNECTION_DIST = isMobile ? 100 : 150;
    const MOUSE_RADIUS = 200;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 1.5 + 0.5;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        // Mouse influence
        const dx = mousePos.current.x - this.x;
        const dy = mousePos.current.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_RADIUS && dist > 0) {
          const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS * 0.015;
          this.vx += dx * force / dist;
          this.vy += dy * force / dist;
        }

        // Damping
        this.vx *= 0.99;
        this.vy *= 0.99;

        this.x += this.vx;
        this.y += this.vy;

        // Wrap around
        if (this.x < -10) this.x = canvas.width + 10;
        if (this.x > canvas.width + 10) this.x = -10;
        if (this.y < -10) this.y = canvas.height + 10;
        if (this.y > canvas.height + 10) this.y = -10;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(79, 142, 247, ${this.opacity})`;
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
      }
    };

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const opacity = (1 - dist / CONNECTION_DIST) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(79, 142, 247, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      drawConnections();
      animationId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      // Parallax shift on canvas
      if (canvas) {
        const shiftX = (e.clientX / window.innerWidth - 0.5) * -4;
        const shiftY = (e.clientY / window.innerHeight - 0.5) * -4;
        canvas.style.transform = `translate(${shiftX}px, ${shiftY}px)`;
      }
    };

    resize();
    init();
    animate();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // GSAP entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      tl.from('.hero__status', { opacity: 0, y: 20, duration: 0.6 })
        .from('.hero__headline-1', { opacity: 0, y: 30, duration: 0.7 }, '-=0.3')
        .from('.hero__headline-2', { opacity: 0, y: 30, duration: 0.7 }, '-=0.4')
        .from('.hero__subtitle', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
        .from('.hero__cta', { opacity: 0, y: 20, duration: 0.5 }, '-=0.2')
        .from('.hero__scroll-indicator', { opacity: 0, duration: 0.8 }, '-=0.1');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <canvas ref={canvasRef} className="hero__canvas" />
      <div className="hero__overlay" />

      <div className="hero__content">
        <div className="hero__status">
          <span className="hero__status-dot" />
          <span className="hero__status-text">[ SYSTEM ONLINE ]</span>
        </div>

        <h1>
          <span className="hero__headline-1">The stack has a bottom.</span>
          <span className="hero__headline-2">I build it, ship it, and keep it alive.</span>
        </h1>

        <p className="hero__subtitle">Sarth Shaha — Backend · DevOps · Cloud</p>

        <div className="hero__cta">
          <a href="#work" className="hero__btn hero__btn--primary" onClick={(e) => {
            e.preventDefault();
            document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            View Projects
          </a>
          <a href="https://github.com/sarth-shah20" target="_blank" rel="noopener noreferrer" className="hero__btn hero__btn--ghost">
            GitHub ↗
          </a>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <div className="hero__scroll-line">
          <div className="hero__scroll-dot" />
        </div>
      </div>
    </section>
  );
}
