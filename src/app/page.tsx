
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import {
  GitBranch,
  Mail,
  ExternalLink,
  Server,
  Database,
  Zap,
  Code2,
  Share2,
  ArrowUpRight,
  ShieldCheck,
  Search,
} from 'lucide-react';

/* ─── Data ──────────────────────────────────────────────────── */
const projects = [
  {
    index: '01',
    title: 'Typesense Search & Geospatial Serviceability',
    description:
      'Architected a distributed Typesense search infrastructure delivering <100ms product discovery. Added faceted filtering, SKU-level grouping, typo tolerance, and geo-based filtering. Designed a multipolygon geospatial serviceability engine using KML for accurate delivery zone validation.',
    tech: ['Typesense', 'Django', 'KML', 'PostgreSQL', 'Redis'],
  },
  {
    index: '02',
    title: 'ONDC Buyer–Seller Integration',
    description:
      'Led full ONDC integration enabling seamless interoperability across buyer/seller networks. Built /search → /on_search flows, scalable catalog ingestion pipelines with 50%+ faster sync, schema transformation layers, and async workflows for /on_confirm, /on_status improving reliability by 30%+.',
    tech: ['ONDC', 'Kafka', 'FastAPI', 'Django', 'REST APIs'],
  },
  {
    index: '03',
    title: 'Shipper Logistics Orchestration',
    description:
      'Designed a scalable logistics platform supporting shipment creation, tracking, reverse logistics, and dropshipping. Integrated Shiprocket and ShipFast via webhook pipelines, automated lifecycle processes with Celery workers, and built audit logs for end-to-end shipment visibility.',
    tech: ['Django', 'Celery', 'Webhooks', 'PostgreSQL', 'FastAPI'],
  },
  {
    index: '04',
    title: 'CMS-Driven Catalog & Configuration',
    description:
      'Built a centralized CMS platform managing products, variants, pricing, taxation, and facility-level inventory. Enabled dynamic store config updates without redeployment. Designed SKU hierarchies, bundle configs, and warehouse-aligned inventory models.',
    tech: ['Django', 'PostgreSQL', 'Redis', 'Spring Boot'],
  },
];

const skills = [
  {
    category: 'Languages',
    items: ['Java (Core & Advanced)', 'Python', 'SQL'],
    icon: Code2,
  },
  {
    category: 'Frameworks',
    items: ['Spring Boot', 'Django', 'FastAPI', 'Hibernate / JPA'],
    icon: Server,
  },
  {
    category: 'Data & Messaging',
    items: ['PostgreSQL', 'Redis', 'Kafka', 'ClickHouse'],
    icon: Database,
  },
  {
    category: 'Search & DevOps',
    items: ['Typesense', 'Docker', 'CI/CD', 'Git / GitHub'],
    icon: Search,
  },
  {
    category: 'Architecture',
    items: ['Microservices', 'RESTful APIs', 'API Gateway', 'Event-Driven'],
    icon: Zap,
  },
  {
    category: 'Testing & Security',
    items: ['JUnit', 'Playwright', 'Appium', 'JWT / Spring Security'],
    icon: ShieldCheck,
  },
];

const stats = [
  { value: '2.7+', label: 'Years experience' },
  { value: '50%+', label: 'Faster catalog sync' },
  { value: '<100ms', label: 'Search latency' },
];

const experience = [
  {
    period: 'Oct 2025 — Present',
    role: 'Software Engineer',
    company: 'Rozana Rural Commerce Pvt Ltd',
    location: 'Bangalore',
    bullets: [
      'Engineered scalable backend microservices for a high-traffic quick-commerce platform using Django and FastAPI.',
      'Architected Typesense-based distributed search delivering <100ms product discovery across large-scale catalogs.',
      'Led full ONDC integration — catalog sync, order orchestration, and real-time status propagation — improving async reliability by 30%+.',
      'Designed a logistics orchestration system integrating Shiprocket & ShipFast via webhook pipelines with Celery workers.',
      'Built Kafka-based event-driven pipelines for product and inventory sync, proactively resolving production incidents via deep RCA.',
    ],
  },
  {
    period: 'Jun 2023 — Aug 2025',
    role: 'Associate Software Engineer',
    company: 'T-Machine Software Solutions Pvt Ltd',
    location: 'Chennai',
    bullets: [
      'Developed scalable backend microservices using Java and Spring Boot for enterprise-grade distributed systems.',
      'Optimized Kafka-based data pipelines, increasing system throughput by 40%.',
      'Reduced query latency by 40% and database load by 30% through Redis caching strategies.',
      'Implemented Spring Security with JWT-based authentication and role-based access control (RBAC).',
      'Configured API Gateway for centralized routing, authentication, and load balancing.',
    ],
  },
];

/* ─── Sub-components ─────────────────────────────────────────── */
function Tag({ label }: { label: string }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 10px',
        fontSize: '11px',
        fontFamily: '"DM Mono", monospace',
        letterSpacing: '0.08em',
        textTransform: 'uppercase' as const,
        border: '1px solid #252525',
        background: '#111',
        color: '#555',
        borderRadius: '3px',
      }}
    >
      {label}
    </span>
  );
}

/* ─── Page ───────────────────────────────────────────────────── */
export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const fadeVariants = (i: number = 0) => ({
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as any },
    },
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=Syne:wght@400;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --accent: #e8ff6e;
          --surface: #0a0a0a;
          --border: #1e1e1e;
          --text: #f0f0f0;
          --muted: #555;
        }
        html { scroll-behavior: smooth; }
        body {
          background: var(--surface);
          color: var(--text);
          font-family: 'Syne', sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        .dm-serif { font-family: 'DM Serif Display', serif; }
        .dm-mono  { font-family: 'DM Mono', monospace; }
        body::before {
          content: '';
          position: fixed; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E");
          pointer-events: none; z-index: 9999; opacity: 0.4;
        }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: var(--surface); }
        ::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 2px; }
        .sec-label {
          font-family: 'DM Mono', monospace;
          font-size: 10px; letter-spacing: 0.2em;
          text-transform: uppercase; color: var(--accent);
        }
        .sec-divider {
          display: grid; grid-template-columns: auto 1fr;
          align-items: center; gap: 1.25rem; margin-bottom: 3.5rem;
        }
        .sec-line {
          height: 1px;
          background: linear-gradient(to right, #252525, transparent);
        }
        a { text-decoration: none; }
      `}</style>

      <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>

        {/* NAV */}
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'fixed', top: 0, width: '100%', zIndex: 50,
            borderBottom: '1px solid #161616',
            backdropFilter: 'blur(20px)',
            background: 'rgba(10,10,10,0.88)',
          }}
        >
          <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 2rem', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="dm-mono" style={{ fontSize: '13px', color: 'var(--accent)', letterSpacing: '0.12em' }}>DK_</span>
            <div style={{ display: 'flex', gap: '2.5rem' }}>
              {['about', 'projects', 'experience', 'contact'].map((s) => (
                <a key={s} href={`#${s}`} className="dm-mono"
                  style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#444', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#ccc')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#444')}>
                  {s}
                </a>
              ))}
            </div>
          </div>
        </motion.nav>

        {/* HERO */}
        <div ref={heroRef} style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.03,
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }} />
          <div style={{
            position: 'absolute', top: '35%', left: '45%', transform: 'translate(-50%,-50%)',
            width: '800px', height: '500px', borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(232,255,110,0.055) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <motion.div style={{ y: heroY, opacity: heroOpacity, width: '100%' }}>
            <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 2rem', paddingTop: '7rem' }}>

              <motion.div custom={0} variants={fadeVariants(0)} initial="hidden" animate="visible"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '5px 14px', border: '1px solid #222', borderRadius: '999px', marginBottom: '2.5rem' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80aa' }} />
                <span className="dm-mono" style={{ fontSize: '10px', color: '#555', letterSpacing: '0.12em' }}>AVAILABLE FOR OPPORTUNITIES</span>
              </motion.div>

              <motion.h1 custom={1} variants={fadeVariants(1)} initial="hidden" animate="visible"
                className="dm-serif"
                style={{ fontSize: 'clamp(4rem, 9.5vw, 8.5rem)', lineHeight: 0.95, letterSpacing: '-0.025em', color: '#f0f0f0', marginBottom: '0.15rem' }}>
                Dinesh
              </motion.h1>
              <motion.h1 custom={2} variants={fadeVariants(2)} initial="hidden" animate="visible"
                className="dm-serif"
                style={{ fontSize: 'clamp(4rem, 9.5vw, 8.5rem)', lineHeight: 0.95, letterSpacing: '-0.025em', fontStyle: 'italic', color: 'var(--accent)', marginBottom: '3rem' }}>
                Keerthipati.
              </motion.h1>

              <motion.div custom={3} variants={fadeVariants(3)} initial="hidden" animate="visible"
                style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '4rem', alignItems: 'end', maxWidth: '920px', marginBottom: '3.5rem' }}>
                <div>
                  <p className="dm-mono" style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>
                    Backend Engineer · Bangalore, India
                  </p>
                  <p style={{ fontSize: '17px', lineHeight: 1.8, color: '#555', maxWidth: '540px' }}>
                    2.7+ years building scalable microservices, event-driven architectures, and
                    high-performance search systems with Spring Boot, Django, FastAPI, Kafka, and PostgreSQL.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '3rem', flexShrink: 0 }}>
                  {stats.map((s, i) => (
                    <div key={i} style={{ textAlign: 'right' }}>
                      <div className="dm-serif" style={{ fontSize: '2.2rem', lineHeight: 1, color: '#f0f0f0', letterSpacing: '-0.02em' }}>{s.value}</div>
                      <div className="dm-mono" style={{ fontSize: '9px', color: '#333', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: '5px', whiteSpace: 'nowrap' }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div custom={4} variants={fadeVariants(4)} initial="hidden" animate="visible"
                style={{ display: 'flex', gap: '1rem', paddingBottom: '7rem' }}>
                <a href="#contact"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 26px', background: 'var(--accent)', color: '#0a0a0a', borderRadius: '5px', fontWeight: 700, fontSize: '13px', letterSpacing: '0.05em', transition: 'opacity 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = '0.82')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                  Get in Touch <ArrowUpRight size={15} />
                </a>
                <a href="#projects"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 26px', border: '1px solid #222', color: '#666', borderRadius: '5px', fontSize: '13px', letterSpacing: '0.05em', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#444'; e.currentTarget.style.color = '#ccc'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#222'; e.currentTarget.style.color = '#666'; }}>
                  View Projects
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ABOUT */}
        <motion.section id="about"
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} viewport={{ once: true }}
          style={{ maxWidth: '1120px', margin: '0 auto', padding: '7rem 2rem' }}>
          <div className="sec-divider">
            <span className="sec-label">About</span>
            <div className="sec-line" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'start' }}>
            <h3 className="dm-serif" style={{ fontSize: '2.9rem', lineHeight: 1.12, letterSpacing: '-0.02em', color: '#f0f0f0' }}>
              Solving complex<br /><span style={{ fontStyle: 'italic', color: '#666' }}>distributed systems</span><br />problems.
            </h3>
            <div>
              <p style={{ fontSize: '15.5px', lineHeight: 1.85, color: '#555', marginBottom: '1.25rem' }}>
                Backend Developer with <strong style={{ color: '#888', fontWeight: 600 }}>2.7+ years</strong> of experience building scalable, high-performance microservices using Spring Boot, Django, and FastAPI. Proven expertise in event-driven architectures with Kafka, Redis caching, and PostgreSQL.
              </p>
              <p style={{ fontSize: '15.5px', lineHeight: 1.85, color: '#555', marginBottom: '1.25rem' }}>
                Hands-on with ONDC integrations, shipper services, and CMS-driven dynamic configuration in quick-commerce platforms. Strong focus on performance, scalability, and secure authentication using JWT.
              </p>
              <p style={{ fontSize: '15.5px', lineHeight: 1.85, color: '#555' }}>
                B.Tech in Electrical & Electronics Engineering from <strong style={{ color: '#777', fontWeight: 600 }}>Siddharth Institute of Engineering and Technology</strong> — CGPA 7.7/10.
              </p>
            </div>
          </div>
        </motion.section>

        {/* SKILLS */}
        <section style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 2rem 7rem' }}>
          <div className="sec-divider">
            <span className="sec-label">Technical Skills</span>
            <div className="sec-line" />
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1px', border: '1px solid #1e1e1e', borderRadius: '8px',
            overflow: 'hidden', background: '#1a1a1a',
          }}>
            {skills.map((g, i) => {
              const Icon = g.icon;
              return (
                <motion.div key={i}
                  initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.07 }} viewport={{ once: true }}
                  style={{ background: '#0c0c0c', padding: '2rem 1.75rem', transition: 'background 0.25s', cursor: 'default' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#111')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#0c0c0c')}>
                  <Icon size={18} style={{ color: 'var(--accent)', marginBottom: '1rem', opacity: 0.85 }} />
                  <div className="dm-mono" style={{ fontSize: '9px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#333', marginBottom: '0.85rem' }}>{g.category}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {g.items.map((item, j) => (
                      <span key={j} style={{ fontSize: '14px', color: '#666' }}>{item}</span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 2rem 7rem' }}>
          <div className="sec-divider">
            <span className="sec-label">Featured Projects</span>
            <div className="sec-line" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', border: '1px solid #1e1e1e', borderRadius: '8px', overflow: 'hidden', background: '#1a1a1a' }}>
            {projects.map((p, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }} viewport={{ once: true }}
                style={{ background: '#0c0c0c', padding: '2.25rem 2.5rem', display: 'grid', gridTemplateColumns: '40px 1fr auto', gap: '2rem', alignItems: 'start', transition: 'background 0.25s' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#101010')}
                onMouseLeave={e => (e.currentTarget.style.background = '#0c0c0c')}>
                <div className="dm-mono" style={{ fontSize: '10px', color: '#2a2a2a', paddingTop: '5px', letterSpacing: '0.08em' }}>{p.index}</div>
                <div>
                  <h3 className="dm-serif" style={{ fontSize: '1.5rem', color: '#e8e8e8', marginBottom: '0.65rem', letterSpacing: '-0.01em' }}>{p.title}</h3>
                  <p style={{ fontSize: '14px', lineHeight: 1.8, color: '#4a4a4a', marginBottom: '1.25rem', maxWidth: '640px' }}>{p.description}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {p.tech.map((t, j) => <Tag key={j} label={t} />)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 2rem 7rem' }}>
          <div className="sec-divider">
            <span className="sec-label">Experience</span>
            <div className="sec-line" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', border: '1px solid #1e1e1e', borderRadius: '8px', overflow: 'hidden', background: '#1a1a1a' }}>
            {experience.map((exp, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.1 }} viewport={{ once: true }}
                style={{ background: '#0c0c0c', padding: '3rem 2.5rem', display: 'grid', gridTemplateColumns: '260px 1fr', gap: '4rem', transition: 'background 0.25s' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#0f0f0f')}
                onMouseLeave={e => (e.currentTarget.style.background = '#0c0c0c')}>
                <div>
                  <div className="dm-mono" style={{ fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#333', marginBottom: '1.25rem' }}>{exp.period}</div>
                  <h3 className="dm-serif" style={{ fontSize: '1.65rem', color: '#e8e8e8', lineHeight: 1.15, letterSpacing: '-0.01em', marginBottom: '0.5rem' }}>{exp.role}</h3>
                  <div style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.04em', marginBottom: '4px' }}>{exp.company}</div>
                  <div className="dm-mono" style={{ fontSize: '10px', color: '#333', letterSpacing: '0.08em' }}>{exp.location}</div>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem', paddingTop: '2px' }}>
                  {exp.bullets.map((b, j) => (
                    <li key={j} style={{ display: 'flex', gap: '0.85rem', alignItems: 'start', fontSize: '14px', color: '#4a4a4a', lineHeight: 1.75 }}>
                      <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--accent)', marginTop: '10px', flexShrink: 0, opacity: 0.6 }} />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <motion.section id="contact"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }} viewport={{ once: true }}
          style={{ borderTop: '1px solid #161616' }}>
          <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '8rem 2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
            <div>
              <div className="sec-label" style={{ display: 'block', marginBottom: '1.5rem' }}>Contact</div>
              <h2 className="dm-serif" style={{ fontSize: '3.4rem', lineHeight: 1.08, letterSpacing: '-0.02em', color: '#f0f0f0', marginBottom: '1.5rem' }}>
                Let's build<br /><span style={{ fontStyle: 'italic', color: '#666' }}>something great.</span>
              </h2>
              <p style={{ fontSize: '15px', color: '#444', lineHeight: 1.8 }}>
                Open to new opportunities, challenging engineering problems, and teams building things that matter.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { href: 'mailto:keerthipatidinesh1512@gmail.com', icon: Mail, label: 'Email', sub: 'keerthipatidinesh1512@gmail.com' },
                { href: 'https://github.com/KeerthipatiDinesh', icon: GitBranch, label: 'GitHub', sub: 'KeerthipatiDinesh' },
                { href: 'https://www.linkedin.com/in/keerthipati-dinesh/', icon: Share2, label: 'LinkedIn', sub: 'keerthipati-dinesh' },
              ].map(({ href, icon: Icon, label, sub }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.1rem 1.4rem', border: '1px solid #1e1e1e', borderRadius: '7px', background: '#0c0c0c', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#2e2e2e'; e.currentTarget.style.background = '#111'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e1e1e'; e.currentTarget.style.background = '#0c0c0c'; }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Icon size={15} style={{ color: 'var(--accent)' }} />
                    <div>
                      <div style={{ fontSize: '13px', color: '#bbb', fontWeight: 600 }}>{label}</div>
                      <div className="dm-mono" style={{ fontSize: '10px', color: '#333', marginTop: '2px' }}>{sub}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={13} style={{ color: '#2a2a2a' }} />
                </a>
              ))}
            </div>
          </div>
        </motion.section>

        {/* FOOTER */}
        <footer style={{ borderTop: '1px solid #131313', padding: '2rem', maxWidth: '1120px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="dm-mono" style={{ fontSize: '10px', color: '#222', letterSpacing: '0.12em' }}>© 2025 DINESH KEERTHIPATI</span>
          <span className="dm-mono" style={{ fontSize: '10px', color: '#222', letterSpacing: '0.12em' }}>BACKEND ENGINEER · BANGALORE</span>
        </footer>

      </div>
    </>
  );
}