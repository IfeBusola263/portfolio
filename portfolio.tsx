'use client';

import { useState, useEffect, useRef, useCallback, type MouseEvent } from 'react';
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
  Sun,
  Cpu,
  Sparkles,
  Briefcase,
  GraduationCap,
  Music,
  CloudUpload,
  LayoutDashboard,
  Building2,
  Bell,
  BarChart3,
  Map,
  Sliders,
  QrCode,
  Receipt,
  Rocket,
  Server,
  Heart,
  FolderLock,
  Home,
  type LucideIcon,
} from 'lucide-react';

/* ============================================
   TYPES & DATA
   ============================================ */

type ProjectFilter = 'all' | 'featured' | 'ios' | 'systems';

interface ProjectFeature {
  icon: LucideIcon;
  text: string;
}

interface FeaturedProject {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  features: ProjectFeature[];
  status: string;
  statusTone: 'emerald' | 'amber' | 'cyan';
  badgeClass: string;
  accentFrom: string;
  accentTo: string;
  glowColor: string;
}

interface NativeIOSProject {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  icon: LucideIcon;
}

interface SecondaryProject {
  title: string;
  category: string;
  description: string;
  tech: string[];
  icon: LucideIcon;
}

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  type: string;
  highlights: string[];
  accent: string;
}

interface EducationItem {
  title: string;
  institution: string;
  period: string;
  detail: string;
  accent: string;
}

interface SkillCategory {
  title: string;
  icon: LucideIcon;
  color: string;
  skills: string[];
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const PROJECT_FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'featured', label: 'Full-Stack & Mobile' },
  { id: 'ios', label: 'Native iOS (SwiftUI)' },
  { id: 'systems', label: 'Backend & Systems' },
];

const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    title: 'TuneN2 Music Marketplace',
    tagline: 'Full-Stack Monorepo · Independent Product',
    description:
      'End-to-end music marketplace where artists publish tracks and fans discover, preview, purchase, and download music. Architected as a TypeScript monorepo (Turborepo + pnpm workspaces) spanning an Expo React Native app, React/Vite admin dashboard, and Express/Prisma/PostgreSQL API.',
    tech: [
      'TypeScript',
      'Turborepo',
      'React Native',
      'Expo Router',
      'React Query',
      'Zustand',
      'TrackPlayer',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Redis / BullMQ',
      'AWS S3 & CloudFront',
      'ffmpeg',
      'Stripe Connect',
      'Zod',
    ],
    features: [
      {
        icon: CloudUpload,
        text: 'S3 presigned uploads, CloudFront delivery & BullMQ/ffmpeg AAC transcoding with 30s previews',
      },
      {
        icon: CreditCard,
        text: 'Stripe Connect destination charges, artist wallets, withdrawals & idempotent webhooks',
      },
      {
        icon: Music,
        text: 'Fan discovery feed, purchases, offline downloads, likes, comments & native sharing',
      },
      {
        icon: LayoutDashboard,
        text: 'React/Vite admin dashboard for content moderation, financial reporting & payouts',
      },
    ],
    status: 'Pre-Launch · Full-Stack Monorepo',
    statusTone: 'amber',
    badgeClass: 'text-cyber-cyan border-cyber-cyan/30 bg-cyber-cyan/5',
    accentFrom: 'from-cyan-500',
    accentTo: 'to-blue-600',
    glowColor: 'rgba(6,182,212,0.14)',
  },
  {
    title: 'Carrot Suite ERP Ecosystem',
    tagline: 'ERP Suite for Retail & Enterprise SMEs',
    description:
      'Cross-platform ERP mobile suite — including Carrot Suite Retail, Approval, Space, and Construction apps — empowering SMEs to manage inventory, track financials, process requisitions, and run visitor/event check-ins in real-time with offline-first reliability.',
    tech: [
      'React Native',
      'Expo',
      'Hermes',
      'Redux',
      'SQLite',
      'Node.js',
      'JWT',
      'i18n',
      'Push Notifications',
    ],
    features: [
      {
        icon: Wifi,
        text: 'Hybrid offline sync with conflict resolution & persistent data sync across devices',
      },
      {
        icon: Layers,
        text: 'Pagination & lazy loading for large datasets with production-grade crash reduction',
      },
      {
        icon: Building2,
        text: 'Multi-app ERP suite: Retail POS, Approval requisitions & Space i18n check-in/out',
      },
      {
        icon: Shield,
        text: 'JWT-secured APIs and end-to-end App Store & Play Store release management',
      },
    ],
    status: '3 Apps Live on iOS & Android',
    statusTone: 'emerald',
    badgeClass: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/5',
    accentFrom: 'from-emerald-500',
    accentTo: 'to-cyan-600',
    glowColor: 'rgba(16,185,129,0.12)',
  },
  {
    title: 'Yetu App',
    tagline: 'Pan-African Community Mega-Platform',
    description:
      'Bold, community-owned Pan-African digital ecosystem built to connect, empower, and reward Africans everywhere. Engineered across mobile and web as Lead Software Engineer at Tayari.live using React Native, Next.js, and Firebase.',
    tech: [
      'React Native',
      'Next.js',
      'Firebase',
      'TypeScript',
      'Push Notifications',
      'Firebase Analytics',
      'Google Analytics',
    ],
    features: [
      {
        icon: Globe,
        text: 'Full-stack cross-platform features spanning iOS, Android, and Next.js web',
      },
      {
        icon: Bell,
        text: 'Interactive registration, content sharing, push notifications & community tools',
      },
      {
        icon: BarChart3,
        text: 'Performance, accessibility, UAT & analytics-driven optimization',
      },
    ],
    status: 'In Development · iOS, Android & Web',
    statusTone: 'amber',
    badgeClass: 'text-amber-400 border-amber-400/30 bg-amber-400/5',
    accentFrom: 'from-amber-500',
    accentTo: 'to-orange-600',
    glowColor: 'rgba(245,158,11,0.12)',
  },
  {
    title: 'BussBuzzer App',
    tagline: 'School Transport & Ride-Hailing Platform',
    description:
      'Real-time school transportation and ride-hailing platform enabling parents to monitor journeys and drivers to receive optimized pick-up routes with live tracking.',
    tech: ['React Native', 'Expo', 'Redux RTK Query', 'Google Maps API', 'Node.js', 'JWT'],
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
    statusTone: 'emerald',
    badgeClass: 'text-cyber-purple border-cyber-purple/30 bg-cyber-purple/5',
    accentFrom: 'from-purple-500',
    accentTo: 'to-violet-600',
    glowColor: 'rgba(147,51,234,0.12)',
  },
  {
    title: 'TradeBanta Mobile',
    tagline: 'Social Prediction Marketplace',
    description:
      'Social prediction marketplace where users stake on real-world events — from trending news and entertainment to politics and sports — featuring full light/dark mode parity and real-time WebSocket updates.',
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
    status: 'Live on Store & Web',
    statusTone: 'emerald',
    badgeClass: 'text-cyber-pink border-cyber-pink/30 bg-cyber-pink/5',
    accentFrom: 'from-pink-500',
    accentTo: 'to-rose-600',
    glowColor: 'rgba(236,72,153,0.12)',
  },
];

const NATIVE_IOS_PROJECTS: NativeIOSProject[] = [
  {
    title: 'Bucketlist',
    subtitle: 'Location-Aware Travel Wishlist',
    description:
      'Interactive MapKit travel wishlist built with SwiftData, MVVM architecture, and Face ID / Touch ID biometric security via LocalAuthentication.',
    tech: ['SwiftUI', 'MapKit', 'SwiftData', 'MVVM', 'LocalAuthentication'],
    icon: Map,
  },
  {
    title: 'Instafilter',
    subtitle: 'Real-Time Core Image Editor',
    description:
      'Photo editing app integrating Core Image filters with SwiftUI via UIViewRepresentable, PhotosUI selection, and live interactive filter sliders.',
    tech: ['SwiftUI', 'Core Image', 'PhotosUI', 'UIKit Interop'],
    icon: Sliders,
  },
  {
    title: 'Hot Prospects',
    subtitle: 'Conference Lead Tracker',
    description:
      'Networking & lead-tracking app featuring QR code scanning, tab-based navigation, @Observable shared state, local notifications, and context actions.',
    tech: ['SwiftUI', '@Observable', 'QR Scanning', 'Local Notifications'],
    icon: QrCode,
  },
  {
    title: 'iExpense',
    subtitle: 'Personal Finance Tracker',
    description:
      'Categorized expense tracker using SwiftUI, SwiftData persistent storage, @Observable state management, and dynamic list rendering.',
    tech: ['SwiftUI', 'SwiftData', '@Observable', 'Swift'],
    icon: Receipt,
  },
  {
    title: 'Moonshot',
    subtitle: 'NASA Mission Explorer',
    description:
      'Rich ScrollView and adaptive grid explorer powered by NavigationStack, Codable JSON decoding, and deep-linked astronaut & mission detail views.',
    tech: ['SwiftUI', 'NavigationStack', 'Codable', 'Adaptive Grids'],
    icon: Rocket,
  },
];

const SECONDARY_PROJECTS: SecondaryProject[] = [
  {
    title: 'Donation App',
    category: 'Mobile · Payments',
    description:
      'Mobile donation platform integrating Stripe and Firebase for real-time payment processing and live data sync.',
    tech: ['React Native', 'Stripe', 'Firebase'],
    icon: Heart,
  },
  {
    title: 'ALX File Manager API',
    category: 'Backend · REST API',
    description:
      'Node.js + Express file storage API with MongoDB, JWT authentication, Redis background queues, and secure endpoints.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Redis', 'JWT'],
    icon: FolderLock,
  },
  {
    title: 'Airbnb Clone v4',
    category: 'Full-Stack · Python',
    description:
      'Full-stack web application built with Python, Flask, and SQLAlchemy featuring RESTful API routes and user/place/review management.',
    tech: ['Python', 'Flask', 'SQLAlchemy', 'REST API'],
    icon: Home,
  },
  {
    title: 'Simple Shell (C)',
    category: 'Systems · Unix',
    description:
      'Custom Unix command interpreter written in C supporting built-in commands, process control, memory management, and signal handling.',
    tech: ['C', 'POSIX', 'Unix Processes', 'Signals'],
    icon: Server,
  },
];

const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'TuneN2',
    role: 'Full-Stack Software Engineer / Product Builder (Independent Product)',
    period: 'Apr 2026 – Present',
    type: 'Monorepo · Mobile · Cloud · Payments',
    accent: '#06b6d4',
    highlights: [
      'Architected a TypeScript monorepo with pnpm workspaces and Turborepo across an Expo React Native mobile app, React/Vite admin dashboard, Express API, Prisma/PostgreSQL data layer, Redis queues, and shared Zod contracts.',
      'Engineered the music upload and playback pipeline with AWS S3 presigned uploads, CloudFront CDN delivery, BullMQ/Redis jobs, ffmpeg AAC transcoding, and 30-second preview clip generation.',
      'Built Stripe Connect destination charges, webhook signature verification, idempotency guards, artist wallets, withdrawals, financial reporting, and moderation queues.',
    ],
  },
  {
    company: 'Tayari.live',
    role: 'Lead Software Engineer',
    period: 'Aug 2024 – Present',
    type: 'Leadership · Architecture · Full-Stack',
    accent: '#9333ea',
    highlights: [
      'Leading core platform development, technical architecture, and engineering strategy across the group’s rollout of web and mobile products.',
      'Built full-stack features for Yetu App (Pan-African social mega-platform) using Next.js, React Native, and Firebase across iOS, Android, and Web.',
      'Improved app performance, scalability, accessibility, and release quality using manual/automated testing, UAT, Firebase Analytics, and Google Analytics.',
    ],
  },
  {
    company: 'CarrotsuiteERP',
    role: 'Software Developer (Mobile)',
    period: 'Dec 2024 – May 2025',
    type: 'Enterprise ERP · React Native · Expo',
    accent: '#10b981',
    highlights: [
      'Developed and maintained 4 cross-platform ERP mobile apps — Carrot Suite Retail, Approval, Space, and Construction — with 3 live on iOS & Android stores.',
      'Delivered performant UI, Hermes-optimized navigation, offline-first sync, RESTful API integrations, and App Store / Play Store release submissions.',
    ],
  },
  {
    company: 'Comeriver',
    role: 'React Native Developer',
    period: 'Oct 2024 – Nov 2024',
    type: 'Real-Time Mobility · React Native',
    accent: '#ec4899',
    highlights: [
      'Contributed to the design and development of BussBuzzer App, a live iOS & Android ride-hailing and real-time school transport tracking platform.',
      'Delivered clean cross-platform UI, Google Maps API integration, and performance testing using Expo, React Native, and GitHub.',
    ],
  },
];

const EDUCATION: EducationItem[] = [
  {
    title: '100 Days of SwiftUI',
    institution: 'Paul Hudson (Hacking with Swift)',
    period: '2025 – 2026',
    detail:
      'Completed all 100 days; built 20+ native iOS projects covering SwiftUI, SwiftData, MapKit, Core Image, Core ML, accessibility, and modern Swift concurrency.',
    accent: '#38bdf8',
  },
  {
    title: 'Full-Stack Software Engineering (Backend)',
    institution: 'ALX Africa, Nigeria',
    period: 'Feb 2023 – Apr 2024',
    detail:
      'Intensive backend & systems engineering training covering Python, Flask, Node.js, REST APIs, Docker, TDD, and C systems programming.',
    accent: '#9333ea',
  },
  {
    title: 'B.Tech. Mechanical Engineering',
    institution: 'Federal University of Technology, Akure (FUTA)',
    period: 'Oct 2011 – Sep 2016',
    detail:
      'Engineering degree grounded in systems thinking and analytical problem-solving, complemented by React Native Mobile App Development training (2024).',
    accent: '#06b6d4',
  },
];

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend',
    icon: Code2,
    color: '#06b6d4',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Vite',
      'Tailwind CSS',
      'Redux',
      'RTK Query',
      'TanStack Query',
      'Zustand',
      'Zod',
      'AsyncStorage',
      'i18n (Internationalization)',
    ],
  },
  {
    title: 'Backend & Cloud',
    icon: Database,
    color: '#9333ea',
    skills: [
      'Node.js',
      'Express',
      'Python',
      'Flask',
      'C',
      'Prisma ORM',
      'SQLAlchemy',
      'PostgreSQL',
      'SQLite',
      'MongoDB',
      'Redis',
      'BullMQ',
      'JWT Auth',
      'REST API Design',
      'WebSockets',
      'AWS S3 & CloudFront',
      'ffmpeg',
      'Stripe Connect',
      'Firebase',
      'Secure Data Handling',
    ],
  },
  {
    title: 'Cross-Platform Mobile',
    icon: Smartphone,
    color: '#ec4899',
    skills: [
      'React Native',
      'Expo',
      'Expo Router',
      'React Navigation',
      'Hermes',
      'iOS',
      'Android',
      'Offline-First',
      'Push Notifications',
      'React Native Track Player',
      'SecureStore',
      'Expo EAS Builds',
      'App Store Publishing',
    ],
  },
  {
    title: 'Native iOS (SwiftUI)',
    icon: Cpu,
    color: '#38bdf8',
    skills: [
      'Swift',
      'SwiftUI',
      'SwiftData',
      'Swift Concurrency',
      '@Observable',
      'MapKit',
      'Core Image',
      'Core ML',
      'PhotosUI',
      'LocalAuthentication',
      'UIKit Interop',
      'Xcode',
    ],
  },
  {
    title: 'AI, LLMs & Intelligent Systems',
    icon: Sparkles,
    color: '#10b981',
    skills: [
      'LLM & App SDKs',
      'MCP (Model Context Protocol)',
      'Structured Outputs (Zod + LLMs)',
      'Tool / Function Calling',
      'Streaming AI UIs',
      'Ollama (Local LLMs)',
      'Qwen Model Variants',
      'Claude',
      'Core ML (On-Device AI)',
      'AI-Native Engineering',
      'Agentic Workflows',
      'Prompt Engineering',
      'RAG & AI Data Layer',
      'Cursor',
      'GitHub Copilot',
      'Antigravity (AGY)',
    ],
  },
  {
    title: 'DevOps, Architecture & Tools',
    icon: Wrench,
    color: '#f59e0b',
    skills: [
      'Turborepo',
      'pnpm Workspaces',
      'Git',
      'GitHub',
      'Bitbucket',
      'Docker',
      'Nginx',
      'Linux Servers (UFW)',
      'CI/CD',
      'Google Maps API',
      'Paystack',
      'Stripe',
      'Unit Testing',
      'TDD Concepts',
      'Jest',
      'VS Code',
      'Android Studio',
      'Trello',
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

function useInView(threshold = 0.12) {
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
      { rootMargin: '-35% 0px -55% 0px' }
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
        <ExperienceSection />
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
          ? 'bg-black/75 backdrop-blur-xl border-b border-cyber-border/50'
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
          <div className="md:hidden mobile-nav-enter pb-6 border-t border-cyber-border/30 bg-black/90 backdrop-blur-xl rounded-b-2xl">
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
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16"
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
              <span className="font-mono text-xs tracking-[0.22em] uppercase text-cyber-cyan/85">
                Lead Full-Stack Engineer · Mobile, Native iOS &amp; AI Builder
              </span>
            </div>

            {/* Name */}
            <h1 className="font-display font-black text-hero leading-none">
              <span className="block text-white">Busola</span>
              <span className="block gradient-text">Ogunbayo</span>
            </h1>

            {/* Bio */}
            <p className="font-body text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed">
              I architect and ship{' '}
              <span className="text-cyber-cyan/90">
                cross-platform &amp; native iOS apps
              </span>
              ,{' '}
              <span className="text-cyber-purple/90">
                scalable full-stack systems
              </span>
              , and{' '}
              <span className="text-emerald-400/90">
                AI-native &amp; structured LLM solutions
              </span>{' '}
              — from retail ERP ecosystems and real-time transport trackers to
              end-to-end music marketplaces, MCP integrations, on-device Core ML,
              and local LLM workflows with Ollama.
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
                href="#experience"
                className="btn-cyber relative z-10 inline-flex items-center gap-2 px-7 py-3.5 font-body font-semibold text-sm tracking-wide uppercase border border-white/15 text-white/70 rounded-lg hover:border-white/30 hover:text-white transition-all duration-300"
              >
                Experience
                <Briefcase size={15} />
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
            <div className="flex flex-wrap gap-8 pt-4">
              {[
                { value: '3+', label: 'Years Building' },
                { value: '5+', label: 'Live Store Apps' },
                { value: '20+', label: 'SwiftUI Builds' },
                { value: 'Lead', label: 'Eng. Scope' },
              ].map((stat) => (
                <div key={stat.label} className="text-left sm:text-center">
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
            <div className="relative w-80 h-80">
              {/* Spinning border rings */}
              <div className="absolute inset-0 rounded-full border border-cyber-cyan/20 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-3 rounded-full border border-cyber-purple/15 animate-[spin_25s_linear_infinite_reverse]" />
              <div className="absolute inset-6 rounded-full border border-cyber-pink/10 animate-[spin_30s_linear_infinite]" />

              {/* Center terminal block */}
              <div className="absolute inset-9 rounded-2xl bg-cyber-card/85 backdrop-blur-sm border border-cyber-border/60 flex flex-col items-start justify-center p-5 overflow-hidden">
                <div className="flex gap-1.5 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                </div>
                <pre className="font-mono text-[10.5px] text-white/50 leading-relaxed whitespace-pre">
                  <code>
                    <span className="text-cyber-cyan/80">const</span>{' '}
                    <span className="text-cyber-purple/90">dev</span>{' '}
                    <span className="text-white/30">=</span> {'{\n'}
                    {'  '}
                    <span className="text-cyber-pink/80">role</span>
                    <span className="text-white/30">:</span>{' '}
                    <span className="text-emerald-400/80">&quot;lead&quot;</span>
                    {',\n'}
                    {'  '}
                    <span className="text-cyber-pink/80">mobile</span>
                    <span className="text-white/30">: [</span>
                    <span className="text-emerald-400/80">&quot;RN&quot;</span>
                    <span className="text-white/30">, </span>
                    <span className="text-sky-400/80">&quot;SwiftUI&quot;</span>
                    <span className="text-white/30">],</span>
                    {'\n'}
                    {'  '}
                    <span className="text-cyber-pink/80">stack</span>
                    <span className="text-white/30">: [</span>
                    <span className="text-emerald-400/80">&quot;TS&quot;</span>
                    <span className="text-white/30">, </span>
                    <span className="text-emerald-400/80">&quot;Node&quot;</span>
                    <span className="text-white/30">, </span>
                    <span className="text-emerald-400/80">&quot;Py&quot;</span>
                    <span className="text-white/30">],</span>
                    {'\n'}
                    {'  '}
                    <span className="text-cyber-pink/80">ai</span>
                    <span className="text-white/30">: [</span>
                    <span className="text-amber-300/80">&quot;MCP&quot;</span>
                    <span className="text-white/30">, </span>
                    <span className="text-amber-300/80">&quot;LLMs&quot;</span>
                    <span className="text-white/30">, </span>
                    <span className="text-amber-300/80">&quot;Ollama&quot;</span>
                    <span className="text-white/30">],</span>
                    {'\n'}
                    {'  '}
                    <span className="text-cyber-pink/80">focus</span>
                    <span className="text-white/30">:</span>{' '}
                    <span className="text-emerald-400/80">&quot;ship&quot;</span>
                    {'\n'}
                    {'};'}
                  </code>
                </pre>
              </div>

              {/* Floating icons */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-xl bg-cyber-card border border-cyber-border/50 flex items-center justify-center animate-float">
                <Terminal size={18} className="text-cyber-cyan/70" />
              </div>
              <div
                className="absolute top-1/2 -right-3 -translate-y-1/2 w-10 h-10 rounded-xl bg-cyber-card border border-cyber-border/50 flex items-center justify-center animate-float"
                style={{ animationDelay: '1.5s' }}
              >
                <Smartphone size={18} className="text-cyber-purple/70" />
              </div>
              <div
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-xl bg-cyber-card border border-cyber-border/50 flex items-center justify-center animate-float"
                style={{ animationDelay: '3s' }}
              >
                <Sparkles size={18} className="text-emerald-400/70" />
              </div>
              <div
                className="absolute top-1/2 -left-3 -translate-y-1/2 w-10 h-10 rounded-xl bg-cyber-card border border-cyber-border/50 flex items-center justify-center animate-float"
                style={{ animationDelay: '4.5s' }}
              >
                <Cpu size={18} className="text-sky-400/70" />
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
  const { ref, inView } = useInView(0.05);
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const showFeatured = filter === 'all' || filter === 'featured';
  const showIOS = filter === 'all' || filter === 'ios';
  const showSystems = filter === 'all' || filter === 'systems';

  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="section-divider mb-28" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <div
          className={`mb-12 md:mb-16 ${
            inView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-12 h-[2px] bg-cyber-purple" />
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-cyber-purple/80">
              Featured Work
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h2 className="font-display font-bold text-section text-white">
                Projects
              </h2>
              <p className="mt-4 font-body text-base md:text-lg text-white/45 max-w-2xl">
                Production platforms, cross-platform mobile ecosystems, native
                SwiftUI builds, and backend systems engineered end-to-end.
              </p>
            </div>

            {/* Category filter tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {PROJECT_FILTERS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`px-4 py-2 rounded-lg font-mono text-xs tracking-wide uppercase transition-all duration-300 border ${
                      active
                        ? 'bg-cyber-cyan/15 border-cyber-cyan/50 text-cyber-cyan shadow-[0_0_15px_rgba(6,182,212,0.18)]'
                        : 'bg-white/[0.02] border-white/10 text-white/50 hover:text-white/85 hover:border-white/25'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Featured full-stack & mobile cards */}
        {showFeatured && (
          <div className="space-y-8 md:space-y-12">
            {FEATURED_PROJECTS.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={i}
                inView={inView}
              />
            ))}
          </div>
        )}

        {/* Native iOS (SwiftUI) showcase */}
        {showIOS && (
          <div className={showFeatured ? 'mt-20 md:mt-24' : ''}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-8 h-[2px] bg-sky-400" />
                  <span className="font-mono text-xs tracking-[0.22em] uppercase text-sky-400/85">
                    Native Apple Ecosystem · 100 Days of SwiftUI
                  </span>
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-white">
                  Native iOS (SwiftUI) Showcase
                </h3>
                <p className="mt-2 font-body text-sm md:text-base text-white/45 max-w-2xl">
                  Highlights from 20+ native iOS builds spanning SwiftData,
                  MapKit, Core Image, Core ML, LocalAuthentication, and modern
                  Swift concurrency.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                <span className="font-mono text-xs tracking-wide text-sky-400">
                  Native Builds · Pre-Store
                </span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {NATIVE_IOS_PROJECTS.map((app, i) => (
                <div
                  key={app.title}
                  className={`group glass-card rounded-2xl p-6 gradient-border flex flex-col justify-between ${
                    inView ? 'animate-fade-in-up' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${0.08 * (i + 1)}s` }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-400/25 flex items-center justify-center">
                        <app.icon size={18} className="text-sky-400" />
                      </div>
                      <span className="font-mono text-[10px] tracking-widest uppercase text-sky-400/70 px-2.5 py-1 rounded-full border border-sky-400/20 bg-sky-400/5">
                        SwiftUI
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-white group-hover:text-sky-400 transition-colors duration-300">
                      {app.title}
                    </h4>
                    <p className="font-mono text-[11px] text-white/40 mt-0.5 mb-3">
                      {app.subtitle}
                    </p>
                    <p className="font-body text-sm text-white/55 leading-relaxed mb-5">
                      {app.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {app.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] px-2 py-1 rounded-md bg-white/[0.04] text-white/55 border border-white/[0.06]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Backend, Payments & Systems strip */}
        {showSystems && (
          <div className={showFeatured || showIOS ? 'mt-20 md:mt-24' : ''}>
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-8 h-[2px] bg-cyber-pink" />
                <span className="font-mono text-xs tracking-[0.22em] uppercase text-cyber-pink/80">
                  APIs, Payments &amp; Low-Level Systems
                </span>
              </div>
              <h3 className="font-display text-xl md:text-2xl font-bold text-white">
                Additional Engineering Builds
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SECONDARY_PROJECTS.map((item, i) => (
                <div
                  key={item.title}
                  className={`group glass-card rounded-2xl p-5 gradient-border flex flex-col justify-between ${
                    inView ? 'animate-fade-in-up' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${0.08 * (i + 1)}s` }}
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center">
                        <item.icon size={15} className="text-cyber-pink/80" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                        {item.category}
                      </span>
                    </div>
                    <h4 className="font-display text-base font-bold text-white group-hover:text-cyber-cyan transition-colors duration-300 mb-2">
                      {item.title}
                    </h4>
                    <p className="font-body text-sm text-white/50 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-white/50 border border-white/[0.06]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  inView,
}: {
  project: FeaturedProject;
  index: number;
  inView: boolean;
}) {
  const isEven = index % 2 === 0;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const statusDotClass =
    project.statusTone === 'emerald'
      ? 'bg-emerald-400'
      : project.statusTone === 'cyan'
      ? 'bg-cyber-cyan'
      : 'bg-amber-400';

  const statusTextClass =
    project.statusTone === 'emerald'
      ? 'text-emerald-400'
      : project.statusTone === 'cyan'
      ? 'text-cyber-cyan'
      : 'text-amber-400';

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative glass-card rounded-2xl overflow-hidden gradient-border ${
        inView ? 'animate-fade-in-up' : 'opacity-0'
      }`}
      style={{
        animationDelay: `${0.12 * (index + 1)}s`,
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${project.glowColor}, transparent 60%)`,
        }}
      />

      <div className="relative z-10 p-6 md:p-10 grid md:grid-cols-[1fr,1fr] gap-8 md:gap-12 items-start">
        {/* Info side */}
        <div className={`space-y-5 ${!isEven ? 'md:order-2' : ''}`}>
          {/* Title & tagline */}
          <div>
            <span
              className={`inline-block font-mono text-[10px] tracking-[0.2em] uppercase px-3 py-1 rounded-full border mb-3 ${project.badgeClass}`}
            >
              {project.tagline}
            </span>
            <h3 className="font-display text-xl md:text-2xl font-bold text-white group-hover:text-cyber-cyan transition-colors duration-300">
              {project.title}
            </h3>
          </div>

          <p className="font-body text-sm md:text-base text-white/55 leading-relaxed">
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/5 text-white/55 border border-white/5"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Status */}
          <div className="flex items-center gap-2 pt-1">
            <span
              className={`w-2 h-2 rounded-full ${statusDotClass} animate-pulse`}
            />
            <span
              className={`font-mono text-xs tracking-wide ${statusTextClass}`}
            >
              {project.status}
            </span>
          </div>
        </div>

        {/* Features side */}
        <div className={`space-y-3.5 ${!isEven ? 'md:order-1' : ''}`}>
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/30">
            Key Highlights
          </span>
          {project.features.map((feat, fi) => (
            <div
              key={fi}
              className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] group-hover:border-white/[0.08] transition-colors duration-300"
            >
              <div
                className={`flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-br ${project.accentFrom} ${project.accentTo} bg-opacity-10`}
                style={{
                  background: `linear-gradient(135deg, ${project.glowColor}, transparent)`,
                }}
              >
                <feat.icon size={16} className="text-white/75" />
              </div>
              <span className="font-body text-sm text-white/65 leading-relaxed pt-1">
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
   EXPERIENCE & EDUCATION SECTION
   ============================================ */

function ExperienceSection() {
  const { ref, inView } = useInView(0.06);

  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="section-divider mb-28" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <div
          className={`mb-16 md:mb-20 ${
            inView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-12 h-[2px] bg-cyber-cyan" />
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-cyber-cyan/80">
              Career Trajectory
            </span>
          </div>
          <h2 className="font-display font-bold text-section text-white">
            Experience &amp; Training
          </h2>
          <p className="mt-4 font-body text-base md:text-lg text-white/45 max-w-2xl">
            From shipping live cross-platform ERP and mobility apps to leading
            full-stack architecture and building end-to-end independent products.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative space-y-8 before:hidden md:before:block before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-cyber-cyan/50 before:via-cyber-purple/40 before:to-cyber-pink/30">
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={`${exp.company}-${exp.period}`}
              className={`relative md:pl-14 ${
                inView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${0.1 * (idx + 1)}s` }}
            >
              {/* Timeline node */}
              <div
                className="hidden md:flex absolute left-0 top-7 w-10 h-10 rounded-xl bg-cyber-card border border-white/15 items-center justify-center"
                style={{
                  boxShadow: `0 0 18px ${exp.accent}30`,
                  borderColor: `${exp.accent}50`,
                }}
              >
                <Briefcase size={16} style={{ color: exp.accent }} />
              </div>

              <div className="glass-card rounded-2xl p-6 md:p-8 gradient-border">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-lg md:text-xl font-bold text-white">
                        {exp.company}
                      </h3>
                      <span
                        className="font-mono text-[10px] tracking-widest uppercase px-2.5 py-0.5 rounded-full border"
                        style={{
                          color: exp.accent,
                          borderColor: `${exp.accent}40`,
                          background: `${exp.accent}10`,
                        }}
                      >
                        {exp.type}
                      </span>
                    </div>
                    <p className="font-body text-base md:text-lg text-white/75 font-medium mt-1">
                      {exp.role}
                    </p>
                  </div>

                  <span className="font-mono text-xs tracking-wide text-white/45 shrink-0">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {exp.highlights.map((bullet, bi) => (
                    <li
                      key={bi}
                      className="flex items-start gap-3 font-body text-sm md:text-base text-white/55 leading-relaxed"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: exp.accent }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Education & Certifications */}
        <div className="mt-16 md:mt-20">
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap size={18} className="text-cyber-purple" />
            <h3 className="font-display text-lg md:text-xl font-bold text-white">
              Education &amp; Specialized Training
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {EDUCATION.map((edu, ei) => (
              <div
                key={edu.title}
                className={`glass-card rounded-2xl p-6 gradient-border flex flex-col justify-between ${
                  inView ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${0.12 * (ei + 1)}s` }}
              >
                <div>
                  <span
                    className="font-mono text-[10px] tracking-widest uppercase"
                    style={{ color: edu.accent }}
                  >
                    {edu.period}
                  </span>
                  <h4 className="font-display text-base font-bold text-white mt-2">
                    {edu.title}
                  </h4>
                  <p className="font-mono text-xs text-white/45 mt-1 mb-3">
                    {edu.institution}
                  </p>
                  <p className="font-body text-sm text-white/55 leading-relaxed">
                    {edu.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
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
            Skills &amp; Stack
          </h2>
          <p className="mt-4 font-body text-base md:text-lg text-white/45 max-w-2xl">
            Technologies, LLM SDKs, MCP integrations, and AI-native workflows I
            use to deliver production-grade software across mobile, native iOS,
            web, and cloud backends.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, ci) => (
            <div
              key={cat.title}
              className={`glass-card rounded-2xl p-6 gradient-border ${
                inView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${0.08 * (ci + 1)}s` }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${cat.color}18, ${cat.color}06)`,
                    border: `1px solid ${cat.color}30`,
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
                    className="skill-tag font-mono text-[11px] px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-white/65 hover:text-white/95 hover:border-white/20 cursor-default"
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

      <div
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10"
        ref={ref}
      >
        <div className={`${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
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

          <p className="font-body text-base md:text-lg text-white/45 max-w-xl mx-auto mb-12 leading-relaxed">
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
            &copy; {new Date().getFullYear()} Busola Ogunbayo. Designed &amp;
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
