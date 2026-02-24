'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Menu,
  X,
  Github,
  Linkedin,
  Twitter,
  Mail,
  ExternalLink,
  ChevronDown,
  Download,
  Smartphone,
  Globe,
  Code2,
  Database,
  Wrench,
  ArrowUpRight,
  Terminal,
  Zap,
  Layers,
  Shield,
  Wifi,
  CreditCard,
  MapPin,
  Users,
  MonitorSmartphone,
  Moon,
  Sun,
} from 'lucide-react';

/* ============================================
   DATA
   ============================================ */

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const PROJECTS = [
  {
    title: 'Carrot Suite Retail App',
    tagline: 'ERP for Retail SMEs',
    description:
      'Cross-platform ERP mobile application for retail SMEs to manage inventory, track financials, and monitor transactions in real-time with offline-first functionality.',
    tech: ['React Native', 'Redux', 'SQLite', 'Node.js', 'JWT'],
    features: [
      {
        icon: Wifi,
        text: 'Hybrid offline sync with conflict resolution',
      },
      {
        icon: Layers,
        text: 'Pagination & lazy loading for large datasets',
      },
      {
        icon: Shield,
        text: 'Production-grade crash reduction',
      },
    ],
    status: 'Live on iOS & Android',
    statusColor: 'text-emerald-400',
    accentFrom: 'from-cyan-500',
    accentTo: 'to-blue-600',
    glowColor: 'rgba(6,182,212,0.12)',
  },
  {
    title: 'BussBuzzer App',
    tagline: 'School Transport Platform',
    description:
      'Real-time school transportation platform enabling parents to monitor journeys and drivers to receive optimized pick-up routes with live tracking.',
    tech: ['React Native', 'Redux RTK Query', 'Google Maps API', 'JWT'],
    features: [
      {
        icon: MapPin,
        text: 'Real-time journey tracking with Google Maps',
      },
      {
        icon: Users,
        text: 'Multi-user workflows (schools, parents, drivers)',
      },
      {
        icon: MonitorSmartphone,
        text: 'Responsive cross-platform interface',
      },
    ],
    status: 'Live on iOS & Android',
    statusColor: 'text-emerald-400',
    accentFrom: 'from-purple-500',
    accentTo: 'to-violet-600',
    glowColor: 'rgba(147,51,234,0.12)',
  },
  {
    title: 'TradeBanta Mobile',
    tagline: 'Social Prediction Marketplace',
    description:
      'Social prediction marketplace where users stake on real-world events with community interaction. Full mobile app with light/dark mode parity and real-time WebSocket updates.',
    tech: ['React Native', 'Expo Router', 'WebSockets', 'Paystack', 'Node.js'],
    features: [
      {
        icon: Sun,
        text: 'Full light/dark mode with feature parity',
      },
      {
        icon: Zap,
        text: 'Real-time event streaming via WebSockets',
      },
      {
        icon: CreditCard,
        text: 'Wallet system with Paystack integration',
      },
    ],
    status: 'Mobile in development, web live',
    statusColor: 'text-amber-400',
    accentFrom: 'from-pink-500',
    accentTo: 'to-rose-600',
    glowColor: 'rgba(236,72,153,0.12)',
  },
];

const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    icon: Code2,
    color: '#06b6d4',
    skills: [
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "Redux",
      "RTK Query",
      "Tailwind CSS",
      "TypeScript",            // Added from your languages
      "AsyncStorage",          // Frontend/mobile-related storage
      "i18n (Internationalization)" // UI formatting for currency/date
    ],
  },
  {
    title: 'Backend',
    icon: Database,
    color: '#9333ea',
    skills: [
      "Node.js",
      "Express",
      "Python",
      "Flask",                // Added
      "JWT Auth",
      "REST API Design",
      "WebSockets",
      "SQL (PostgreSQL, SQLite)", // Added for completeness
      "NoSQL (MongoDB)",      // Added
      "Secure Data Handling"  // Added
    ],
  },
  {
    title: 'Mobile',
    icon: Smartphone,
    color: '#ec4899',
    skills: [
      "React Native",
      "Expo",
      "iOS",
      "Android",
      "Offline-First",
      "Push Notifications",
      "Hermes",               // Added
      "Expo Router",          // Added
      "React Navigation"      // Added
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    color: '#f59e0b',
    skills: [
      "Git",
      "GitHub",
      "Bitbucket",            // Added
      "Docker",               // Added
      "Nginx",                // Added
      "App Store Publishing",
      "VS Code",
      "Trello",
      "Google Maps API",
      "Paystack",
      "SQLite",
      "PostgreSQL",
      "Unit Testing",
      "TDD Concepts",
      "Expo EAS Builds"       // Added
    ],
  },
];

const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/IfeBusola263',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/busola02',
    icon: Linkedin,
  },
  {
    label: 'Twitter / X',
    href: 'https://twitter.com/patrickabbey8',
    icon: Twitter,
  },
  {
    label: 'Email',
    href: 'mailto:ifebusolaj95@gmail.com',
    icon: Mail,
  },
];

/* ============================================
   INTERSECTION OBSERVER HOOK
   ============================================ */

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/* ============================================
   MAIN COMPONENT
   ============================================ */

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  /* Scroll handler for navbar background */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Active section tracker */
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  return (
    <>
      {/* Background layers */}
      <div className="cyber-grid" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />
      <div className="scan-line" aria-hidden="true" />

      {/* Navigation */}
      <Navbar
        scrolled={scrolled}
        activeSection={activeSection}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobile={() => setMobileMenuOpen((p) => !p)}
        onCloseMobile={closeMobileMenu}
      />

      <main className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}

/* ============================================
   NAVBAR
   ============================================ */

function Navbar({
  scrolled,
  activeSection,
  mobileMenuOpen,
  onToggleMobile,
  onCloseMobile,
}: {
  scrolled: boolean;
  activeSection: string;
  mobileMenuOpen: boolean;
  onToggleMobile: () => void;
  onCloseMobile: () => void;
}) {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/70 backdrop-blur-xl border-b border-cyber-border/50'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#about"
            className="font-display text-lg md:text-xl font-bold tracking-wider group"
            onClick={onCloseMobile}
          >
            <span className="text-cyber-cyan group-hover:neon-text-cyan transition-all duration-300">
              B
            </span>
            <span className="text-white/80 group-hover:text-white transition-colors duration-300">
              .OGun
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 font-body text-sm font-medium tracking-wide uppercase transition-colors duration-300
                  ${
                    activeSection === link.href.slice(1)
                      ? 'text-cyber-cyan'
                      : 'text-white/50 hover:text-white/90'
                  }`}
              >
                {link.label}
                {activeSection === link.href.slice(1) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-cyber-cyan rounded-full" />
                )}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download
              className="ml-4 flex items-center gap-2 px-4 py-2 text-sm font-body font-semibold tracking-wide uppercase border border-cyber-cyan/40 text-cyber-cyan rounded-lg hover:bg-cyber-cyan/10 transition-all duration-300"
            >
              <Download size={14} />
              Resume
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white/70 hover:text-white transition-colors p-2"
            onClick={onToggleMobile}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mobile-nav-enter pb-6 border-t border-cyber-border/30">
            <div className="flex flex-col gap-1 pt-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={onCloseMobile}
                  className={`px-4 py-3 font-body text-sm font-medium tracking-wide uppercase rounded-lg transition-colors duration-200
                    ${
                      activeSection === link.href.slice(1)
                        ? 'text-cyber-cyan bg-cyber-cyan/5'
                        : 'text-white/50 hover:text-white/90 hover:bg-white/5'
                    }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/resume.pdf"
                download
                onClick={onCloseMobile}
                className="mx-4 mt-2 flex items-center justify-center gap-2 px-4 py-3 text-sm font-body font-semibold tracking-wide uppercase border border-cyber-cyan/40 text-cyber-cyan rounded-lg hover:bg-cyber-cyan/10 transition-all duration-300"
              >
                <Download size={14} />
                Resume
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

/* ============================================
   HERO / ABOUT SECTION
   ============================================ */

function HeroSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      id="about"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Decorative orbs */}
      <div
        className="hero-orb hero-orb-cyan w-[500px] h-[500px] -top-40 -left-40 animate-glow-pulse"
        aria-hidden="true"
      />
      <div
        className="hero-orb hero-orb-purple w-[400px] h-[400px] top-1/3 -right-32 animate-glow-pulse"
        style={{ animationDelay: '2s' }}
        aria-hidden="true"
      />
      <div
        className="hero-orb hero-orb-pink w-[300px] h-[300px] bottom-20 left-1/4 animate-glow-pulse"
        style={{ animationDelay: '4s' }}
        aria-hidden="true"
      />

      {/* Diagonal accent line */}
      <div
        className="absolute top-0 right-0 w-px h-[140%] bg-gradient-to-b from-transparent via-cyber-cyan/20 to-transparent rotate-[25deg] origin-top-right"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-[1fr,auto] gap-12 lg:gap-20 items-center">
          {/* Left content */}
          <div
            className={`space-y-8 ${
              inView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            {/* Kicker */}
            <div className="flex items-center gap-3">
              <span className="w-12 h-[2px] bg-cyber-cyan" />
              <span className="font-mono text-xs tracking-[0.25em] uppercase text-cyber-cyan/80">
                Full-Stack Engineer & AI Platform Builder
              </span>
            </div>

            {/* Name */}
            <h1 className="font-display font-black text-hero leading-none">
              <span className="block text-white">Busola</span>
              <span className="block gradient-text">Ogunbayo</span>
            </h1>

            {/* Bio */}
            <p className="font-body text-lg md:text-xl text-white/60 max-w-xl leading-relaxed">
              I architect and ship{' '}
              <span className="text-cyber-cyan/90">cross-platform mobile apps</span>{' '}
              and{' '}
              <span className="text-cyber-purple/90">scalable backend systems</span>{' '}
              that solve real problems for real people — from retail ERP
              platforms to real-time transport trackers.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#projects"
                className="btn-cyber relative z-10 inline-flex items-center gap-2 px-7 py-3.5 font-body font-semibold text-sm tracking-wide uppercase bg-gradient-to-r from-cyber-cyan/20 to-cyber-purple/20 border border-cyber-cyan/40 text-cyber-cyan rounded-lg hover:border-cyber-cyan/70 transition-all duration-300"
              >
                View Projects
                <ArrowUpRight size={16} />
              </a>
              <a
                href="#contact"
                className="btn-cyber relative z-10 inline-flex items-center gap-2 px-7 py-3.5 font-body font-semibold text-sm tracking-wide uppercase border border-white/15 text-white/70 rounded-lg hover:border-white/30 hover:text-white transition-all duration-300"
              >
                Get in Touch
                <Mail size={16} />
              </a>
            </div>

            {/* Quick stats */}
            <div className="flex gap-8 pt-4">
              {[
                { value: '2+', label: 'Years Exp.' },
                { value: '3', label: 'Live Apps' },
                { value: '4+', label: 'Platforms' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-display text-2xl md:text-3xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-white/40">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right decorative element */}
          <div
            className={`hidden lg:flex items-center justify-center ${
              inView ? 'animate-fade-in-right' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.3s' }}
          >
            <div className="relative w-72 h-72">
              {/* Spinning border ring */}
              <div className="absolute inset-0 rounded-full border border-cyber-cyan/20 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-3 rounded-full border border-cyber-purple/15 animate-[spin_25s_linear_infinite_reverse]" />
              <div className="absolute inset-6 rounded-full border border-cyber-pink/10 animate-[spin_30s_linear_infinite]" />

              {/* Center terminal block */}
              <div className="absolute inset-10 rounded-2xl bg-cyber-card/80 backdrop-blur-sm border border-cyber-border/50 flex flex-col items-start justify-center p-6 overflow-hidden">
                <div className="flex gap-1.5 mb-4">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                </div>
                <code className="font-mono text-[11px] text-white/40 leading-relaxed">
                  <span className="text-cyber-cyan/70">const</span>{' '}
                  <span className="text-cyber-purple/80">dev</span>{' '}
                  <span className="text-white/30">=</span> {'{\n'}
                  {'  '}
                  <span className="text-cyber-pink/70">stack</span>
                  <span className="text-white/30">:</span>{' '}
                  <span className="text-emerald-400/70">&quot;full&quot;</span>
                  {',\n'}
                  {'  '}
                  <span className="text-cyber-pink/70">mode</span>
                  <span className="text-white/30">:</span>{' '}
                  <span className="text-emerald-400/70">&quot;build&quot;</span>
                  {',\n'}
                  {'  '}
                  <span className="text-cyber-pink/70">focus</span>
                  <span className="text-white/30">:</span>{' '}
                  <span className="text-emerald-400/70">&quot;ship&quot;</span>
                  {'\n'}
                  {'};'}
                </code>
              </div>

              {/* Floating icons */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-xl bg-cyber-card border border-cyber-border/40 flex items-center justify-center animate-float">
                <Terminal size={18} className="text-cyber-cyan/60" />
              </div>
              <div
                className="absolute top-1/2 -right-3 -translate-y-1/2 w-10 h-10 rounded-xl bg-cyber-card border border-cyber-border/40 flex items-center justify-center animate-float"
                style={{ animationDelay: '2s' }}
              >
                <Smartphone size={18} className="text-cyber-purple/60" />
              </div>
              <div
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-xl bg-cyber-card border border-cyber-border/40 flex items-center justify-center animate-float"
                style={{ animationDelay: '4s' }}
              >
                <Globe size={18} className="text-cyber-pink/60" />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="font-mono text-[10px] tracking-widest uppercase text-white/30">
            Scroll
          </span>
          <ChevronDown size={16} className="text-white/30" />
        </div>
      </div>
    </section>
  );
}

/* ============================================
   PROJECTS SECTION
   ============================================ */

function ProjectsSection() {
  const { ref, inView } = useInView(0.08);

  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="section-divider mb-28" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <div
          className={`mb-16 md:mb-20 ${
            inView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-12 h-[2px] bg-cyber-purple" />
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-cyber-purple/80">
              Featured Work
            </span>
          </div>
          <h2 className="font-display font-bold text-section text-white">
            Projects
          </h2>
          <p className="mt-4 font-body text-base md:text-lg text-white/40 max-w-2xl">
            Production apps solving real-world problems — from retail inventory
            management to real-time school transportation tracking.
          </p>
        </div>

        {/* Project cards */}
        <div className="space-y-8 md:space-y-12">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  inView,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
  inView: boolean;
}) {
  const isEven = index % 2 === 0;

  return (
    <div
      className={`group relative glass-card rounded-2xl overflow-hidden gradient-border ${
        inView ? 'animate-fade-in-up' : 'opacity-0'
      }`}
      style={{
        animationDelay: `${0.15 * (index + 1)}s`,
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${project.glowColor}, transparent 60%)`,
        }}
      />

      <div
        className={`relative z-10 p-6 md:p-10 grid md:grid-cols-[1fr,1fr] gap-8 md:gap-12 items-start`}
      >
        {/* Info side */}
        <div className={`space-y-5 ${!isEven ? 'md:order-2' : ''}`}>
          {/* Title & tagline */}
          <div>
            <span
              className={`inline-block font-mono text-[10px] tracking-[0.2em] uppercase px-3 py-1 rounded-full border mb-3 ${
                index === 0
                  ? 'text-cyber-cyan border-cyber-cyan/30 bg-cyber-cyan/5'
                  : index === 1
                  ? 'text-cyber-purple border-cyber-purple/30 bg-cyber-purple/5'
                  : 'text-cyber-pink border-cyber-pink/30 bg-cyber-pink/5'
              }`}
            >
              {project.tagline}
            </span>
            <h3 className="font-display text-xl md:text-2xl font-bold text-white group-hover:text-cyber-cyan transition-colors duration-300">
              {project.title}
            </h3>
          </div>

          <p className="font-body text-sm md:text-base text-white/50 leading-relaxed">
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/5 text-white/50 border border-white/5"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Status */}
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                project.statusColor === 'text-emerald-400'
                  ? 'bg-emerald-400'
                  : 'bg-amber-400'
              } animate-pulse`}
            />
            <span
              className={`font-mono text-xs tracking-wide ${project.statusColor}`}
            >
              {project.status}
            </span>
          </div>
        </div>

        {/* Features side */}
        <div className={`space-y-4 ${!isEven ? 'md:order-1' : ''}`}>
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/30">
            Key Features
          </span>
          {project.features.map((feat, fi) => (
            <div
              key={fi}
              className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] group-hover:border-white/[0.08] transition-colors duration-300"
            >
              <div
                className={`flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-br ${project.accentFrom} ${project.accentTo} bg-opacity-10`}
                style={{ background: `linear-gradient(135deg, ${project.glowColor}, transparent)` }}
              >
                <feat.icon size={16} className="text-white/70" />
              </div>
              <span className="font-body text-sm text-white/60 leading-relaxed pt-1.5">
                {feat.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom accent bar */}
      <div className="project-card-accent" />
    </div>
  );
}

/* ============================================
   SKILLS SECTION
   ============================================ */

function SkillsSection() {
  const { ref, inView } = useInView(0.08);

  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="section-divider mb-28" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <div
          className={`mb-16 md:mb-20 ${
            inView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-12 h-[2px] bg-cyber-pink" />
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-cyber-pink/80">
              Tech Arsenal
            </span>
          </div>
          <h2 className="font-display font-bold text-section text-white">
            Skills & Stack
          </h2>
          <p className="mt-4 font-body text-base md:text-lg text-white/40 max-w-2xl">
            Technologies I work with daily to deliver
            production-grade software across the full stack.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_CATEGORIES.map((cat, ci) => (
            <div
              key={cat.title}
              className={`glass-card rounded-2xl p-6 gradient-border ${
                inView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${0.1 * (ci + 1)}s` }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${cat.color}15, ${cat.color}05)`,
                    border: `1px solid ${cat.color}25`,
                  }}
                >
                  <cat.icon size={18} style={{ color: cat.color }} />
                </div>
                <h3
                  className="font-display text-sm font-bold tracking-wider uppercase"
                  style={{ color: cat.color }}
                >
                  {cat.title}
                </h3>
              </div>

              {/* Skill tags */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-tag font-mono text-[11px] px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-white/60 hover:text-white/90 hover:border-white/15 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   CONTACT SECTION
   ============================================ */

function ContactSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="section-divider mb-28" />

      {/* Background orb */}
      <div
        className="hero-orb hero-orb-cyan w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-glow-pulse"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10" ref={ref}>
        <div
          className={`${inView ? 'animate-fade-in-up' : 'opacity-0'}`}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-12 h-[2px] bg-cyber-cyan" />
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-cyber-cyan/80">
              Get in Touch
            </span>
            <span className="w-12 h-[2px] bg-cyber-cyan" />
          </div>

          <h2 className="font-display font-bold text-section text-white mb-6">
            Let&apos;s Build <span className="gradient-text">Something</span>
          </h2>

          <p className="font-body text-base md:text-lg text-white/40 max-w-xl mx-auto mb-12 leading-relaxed">
            I&apos;m always open to new opportunities, collaborations, and
            interesting conversations. Whether you have a project idea or just
            want to say hello — reach out.
          </p>

          {/* Email CTA */}
          <a
            href="mailto:ifebusolaj95@gmail.com"
            className="btn-cyber relative z-10 inline-flex items-center gap-3 px-8 py-4 font-body font-semibold text-base tracking-wide bg-gradient-to-r from-cyber-cyan/20 via-cyber-purple/20 to-cyber-pink/20 border border-cyber-cyan/40 text-cyber-cyan rounded-xl hover:border-cyber-cyan/70 transition-all duration-300 group"
          >
            <Mail size={18} />
            ifebusolaj95@gmail.com
            <ExternalLink
              size={14}
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          </a>

          {/* Social links */}
          <div className="flex items-center justify-center gap-4 mt-12">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={
                  social.href.startsWith('http')
                    ? 'noopener noreferrer'
                    : undefined
                }
                className="group/social w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:border-cyber-cyan/30 hover:bg-cyber-cyan/5 transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon
                  size={18}
                  className="text-white/40 group-hover/social:text-cyber-cyan transition-colors duration-300"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   FOOTER
   ============================================ */

function Footer() {
  return (
    <footer className="relative z-10 border-t border-cyber-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-white/30">
            &copy; {new Date().getFullYear()} Busola Ogunbayo. Designed &
            built with purpose.
          </p>
          <div className="flex items-center gap-6">
            {SOCIALS.filter((s) => s.label !== 'Email').map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-white/30 hover:text-cyber-cyan transition-colors duration-300"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
