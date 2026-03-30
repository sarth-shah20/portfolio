import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Hero.css';
import "@fontsource/intel-one-mono";

export default function Hero() {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const mousePos = useRef({ x: -1000, y: -1000 });

  // Infrastructure topology canvas system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let startTime = Date.now();

    const isMobile = window.innerWidth < 768;
    const NODE_COUNT = isMobile ? 20 : 38;
    const PACKET_COUNT = isMobile ? 4 : 7;
    const CONNECTION_DIST = 180;
    const MOUSE_RADIUS = 150;

    let nodes = [];
    let edges = [];
    let packets = [];
    let scanLineY = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initNodes();
    };

    const initNodes = () => {
      nodes = [];
      const w = canvas.width;
      const h = canvas.height;
      const cols = isMobile ? 4 : 7;
      const rows = isMobile ? 5 : 6;
      const cellW = w / cols;
      const cellH = h / rows;

      for (let i = 0; i < NODE_COUNT; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols) % rows;
        nodes.push({
          x: cellW * col + cellW * 0.2 + Math.random() * cellW * 0.6,
          y: cellH * row + cellH * 0.2 + Math.random() * cellH * 0.6,
          radius: 2 + Math.random() * 1,
          phase: Math.random() * Math.PI * 2,
          baseOpacity: 0.35 + Math.random() * 0.15,
        });
      }

      // Build edges
      edges = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            edges.push({ from: i, to: j, dist });
          }
        }
      }

      // Init packets
      packets = [];
      for (let i = 0; i < PACKET_COUNT; i++) {
        packets.push(createPacket());
      }
    };

    const createPacket = () => {
      if (edges.length === 0) return { active: false };
      const edge = edges[Math.floor(Math.random() * edges.length)];
      const reverse = Math.random() > 0.5;
      return {
        active: true,
        edge,
        progress: 0,
        speed: 0.003 + Math.random() * 0.004,
        fromNode: reverse ? edge.to : edge.from,
        toNode: reverse ? edge.from : edge.to,
        trail: [],
      };
    };

    const animate = () => {
      const now = Date.now();
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Scan lines
      const scanPeriod = 3;
      const scanY = ((elapsed % scanPeriod) / scanPeriod) * canvas.height;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(canvas.width, scanY);
      ctx.strokeStyle = 'rgba(79, 142, 247, 0.08)';
      ctx.lineWidth = 0.5;
      ctx.stroke();

      // Second scan line offset
      const scanY2 = (((elapsed + scanPeriod / 2) % scanPeriod) / scanPeriod) * canvas.height;
      ctx.beginPath();
      ctx.moveTo(0, scanY2);
      ctx.lineTo(canvas.width, scanY2);
      ctx.stroke();

      // Mouse position
      const mx = mousePos.current.x;
      const my = mousePos.current.y;

      // Draw edges
      for (const edge of edges) {
        const a = nodes[edge.from];
        const b = nodes[edge.to];
        let edgeOpacity = 0.14;

        // Brighten if near mouse
        if (!isMobile) {
          const midX = (a.x + b.x) / 2;
          const midY = (a.y + b.y) / 2;
          const dxm = mx - midX;
          const dym = my - midY;
          const distM = Math.sqrt(dxm * dxm + dym * dym);
          if (distM < MOUSE_RADIUS) {
            edgeOpacity = 0.45;
          }
        }

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(79, 142, 247, ${edgeOpacity})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Draw nodes
      for (const node of nodes) {
        let opacity = node.baseOpacity + Math.sin(elapsed * 1.5 + node.phase) * 0.12;
        opacity = Math.max(0.25, Math.min(0.55, opacity));

        // Brighten if near mouse
        if (!isMobile) {
          const dx = mx - node.x;
          const dy = my - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MOUSE_RADIUS) {
            opacity = 0.9;
          }
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(79, 142, 247, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw and update packets
      for (let i = 0; i < packets.length; i++) {
        const p = packets[i];
        if (!p.active) continue;

        p.progress += p.speed;

        const fromN = nodes[p.fromNode];
        const toN = nodes[p.toNode];
        const px = fromN.x + (toN.x - fromN.x) * p.progress;
        const py = fromN.y + (toN.y - fromN.y) * p.progress;

        // Add to trail
        p.trail.push({ x: px, y: py });
        if (p.trail.length > 4) p.trail.shift();

        // Draw trail
        for (let t = 0; t < p.trail.length; t++) {
          const trailOpacity = ((t + 1) / p.trail.length) * 0.5;
          ctx.beginPath();
          ctx.arc(p.trail[t].x, p.trail[t].y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 212, 255, ${trailOpacity})`;
          ctx.fill();
        }

        // Draw main packet
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 212, 255, 0.8)';
        ctx.fill();
        ctx.shadowColor = 'rgba(0, 212, 255, 0.4)';
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Packet reached destination
        if (p.progress >= 1) {
          // Pick a new edge from the destination node
          const connectedEdges = edges.filter(
            e => e.from === p.toNode || e.to === p.toNode
          );
          if (connectedEdges.length > 0) {
            const nextEdge = connectedEdges[Math.floor(Math.random() * connectedEdges.length)];
            const nextFrom = p.toNode;
            const nextTo = nextEdge.from === nextFrom ? nextEdge.to : nextEdge.from;
            packets[i] = {
              active: true,
              edge: nextEdge,
              progress: 0,
              speed: 0.003 + Math.random() * 0.004,
              fromNode: nextFrom,
              toNode: nextTo,
              trail: [],
            };
          } else {
            packets[i] = createPacket();
          }
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    resize();
    animate();

    window.addEventListener('resize', resize);
    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove);
    }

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
        .from('.hero__name-label', { opacity: 0, y: 10, duration: 0.4 }, '-=0.2')
        .fromTo('.hero__name', 
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'expo.out' },
          '-=0.2'
        )
        .from('.hero__name-divider', { scaleX: 0, duration: 0.5 }, '-=0.3')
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

        <span className="hero__name-label">// hi, i am</span>
        <div className="hero__name">SARTH SHAHA</div>
        <div className="hero__name-divider" />

        <h1>
          <span className="hero__headline-1">The stack has a bottom.</span>
          <span className="hero__headline-2">I build it, ship it, and keep it alive.</span>
        </h1>

        <p className="hero__subtitle">Backend · DevOps · Cloud</p>

        <div className="hero__cta">
          <a href="#work" className="hero__btn hero__btn--primary" onClick={(e) => {
            e.preventDefault();
            document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            View Projects
          </a>
          <a href="https://github.com/sarth-shah20" target="_blank" rel="noopener noreferrer" className="hero__btn hero__btn--ghost">
            <FaGithub size={14} /> GitHub ↗
          </a>
          <a href="https://www.linkedin.com/in/sarth-shah20/" target="_blank" rel="noopener noreferrer" className="hero__btn hero__btn--ghost">
            <FaLinkedin size={14} /> LinkedIn ↗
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
