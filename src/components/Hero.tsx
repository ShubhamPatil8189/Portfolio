import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Terminal,
  Database,
  Cpu,
  Layers,
  ChevronDown,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { HeroCanvas } from './HeroCanvas';
import { TiltCard } from './TiltCard';

const ROTATING_SPECIALTIES = [
  'Backend Architecture & REST APIs',
  'Real-Time WebSockets & Event Streams',
  'Security & Dependency Risk Tooling',
  'Full-Stack Systems & Cloud Automation',
];

const CONSOLE_TABS = [
  {
    id: 'architecture',
    label: 'systems.ts',
    icon: Layers,
    title: 'Backend & Real-Time Architecture',
    lines: [
      { key: 'runtime', val: 'Node.js · Express 5 · FastAPI · Flask' },
      { key: 'realtime', val: 'Socket.IO Rooms · Server-Sent Events (SSE) · WebSockets' },
      { key: 'storage', val: 'PostgreSQL 17 · MySQL / TiDB · MongoDB · ChromaDB' },
      { key: 'security', val: 'JWT · OAuth2 (Google/MS) · AES-256-GCM · RBAC' },
    ],
    footer: '17 modular POS routes · 249k+ local CVE index',
  },
  {
    id: 'ml',
    label: 'pipelines.py',
    icon: Cpu,
    title: 'Automation & ML Pipelines',
    lines: [
      { key: 'orchestration', val: 'LangGraph 5-node RCA · Google Gemini 2.5 Flash' },
      { key: 'ml_detection', val: 'Isolation Forest · DBSCAN Event Clustering' },
      { key: 'embeddings', val: 'all-MiniLM-L6-v2 · ChromaDB Vector Retrieval' },
      { key: 'triage', val: 'Email Urgency Classification · Spend DNA Simulation' },
    ],
    footer: 'From unstructured telemetry to actionable decisions',
  },
  {
    id: 'metrics',
    label: 'profile.json',
    icon: Database,
    title: 'Engineering Profile',
    lines: [
      { key: 'institution', val: 'PICT Pune — B.Tech IT (9.69 CGPA)' },
      { key: 'diploma', val: 'GP Nashik — 96.06% (State Rank 129)' },
      { key: 'fundamentals', val: 'OS · DBMS · Computer Networks · OOP · Linux' },
      { key: 'hackathons', val: 'MindSpark ’26 Runner-Up · Odoo Finalist' },
    ],
    footer: 'Seeking SWE Internships & Full-Time Roles',
  },
];

export function Hero() {
  const [activeTab, setActiveTab] = useState(CONSOLE_TABS[0].id);
  const [userInteracted, setUserInteracted] = useState(false);
  const [specialtyIdx, setSpecialtyIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 600], [0, 90]);

  const currentTab = CONSOLE_TABS.find((t) => t.id === activeTab) ?? CONSOLE_TABS[0];

  useEffect(() => {
    if (prefersReducedMotion) return;
    const specTimer = window.setInterval(() => {
      setSpecialtyIdx((i) => (i + 1) % ROTATING_SPECIALTIES.length);
    }, 2800);
    return () => window.clearInterval(specTimer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || userInteracted) return;
    const tabTimer = window.setInterval(() => {
      setActiveTab((prev) => {
        const idx = CONSOLE_TABS.findIndex((t) => t.id === prev);
        return CONSOLE_TABS[(idx + 1) % CONSOLE_TABS.length].id;
      });
    }, 5200);
    return () => window.clearInterval(tabTimer);
  }, [prefersReducedMotion, userInteracted]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      {/* Background architectural grid, animated canvas pulses & drifting aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid [mask-image:radial-gradient(ellipse_78%_65%_at_50%_35%,#000_55%,transparent_100%)]"
      />
      <HeroCanvas />
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: parallaxY }}
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [-24, 24, -24], scale: [1, 1.07, 1] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 h-[560px] w-[920px] rounded-full bg-gradient-to-b from-indigo-500/[0.16] via-cyan-500/[0.08] to-transparent blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1600px] w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          {/* Left Column — Editorial Introduction */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            <motion.div variants={itemVariants} className="mb-5 sm:mb-6">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-mono text-zinc-300 backdrop-blur-sm max-w-full">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="leading-snug">B.Tech IT @ PICT Pune · 9.69 CGPA · Open to SWE Roles</span>
              </span>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <p className="font-mono text-sm sm:text-base text-indigo-300/90 tracking-wide">
                  {PROFILE.name}
                </p>
                <span className="text-zinc-600 hidden sm:inline">/</span>
                <div className="h-6 overflow-hidden flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROTATING_SPECIALTIES[specialtyIdx]}
                      initial={prefersReducedMotion ? undefined : { y: 14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { y: -14, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="font-mono text-xs sm:text-sm text-cyan-300/90"
                    >
                      {ROTATING_SPECIALTIES[specialtyIdx]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold tracking-[-0.025em] leading-[1.1] sm:leading-[1.08] text-white overflow-hidden">
                <motion.span
                  initial={prefersReducedMotion ? undefined : { y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  {PROFILE.roleHeadline.split('resilient software.')[0]}
                  <span className="bg-gradient-to-r from-indigo-300 via-cyan-200 to-indigo-400 bg-clip-text text-transparent">
                    resilient software.
                  </span>
                </motion.span>
              </h1>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-2xl text-base sm:text-lg xl:text-xl leading-relaxed text-zinc-300/90"
            >
              {PROFILE.subHeadline}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-3.5"
            >
              <MagneticButton
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-slate-950 transition-all hover:bg-zinc-100 shadow-[0_0_24px_rgba(255,255,255,0.12)]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumeUrl}
                download="Shubham_Patil_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-medium text-zinc-100 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/[0.07]"
              >
                <Download className="h-4 w-4 text-indigo-300" />
                <span>Download Resume</span>
              </MagneticButton>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shubham Patil on GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-zinc-300 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shubham Patil on LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-zinc-300 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column — Interactive Software Engineering Architecture Inspector */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 28, scale: prefersReducedMotion ? 1 : 0.98 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 1, y: [0, -7, 0], scale: 1 }
            }
            transition={{
              opacity: { duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 6, delay: 0.9, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative lg:col-span-5"
          >
            {/* Subtle rotating architectural rings behind console */}
            {!prefersReducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:flex items-center justify-center absolute -inset-12 -z-10"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
                  className="h-[420px] w-[420px] rounded-full border border-dashed border-indigo-400/[0.12]"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 58, repeat: Infinity, ease: 'linear' }}
                  className="absolute h-[510px] w-[510px] rounded-full border border-cyan-400/[0.08]"
                />
              </div>
            )}

            <TiltCard
              maxTilt={3.5}
              spotlightColor="rgba(99, 102, 241, 0.16)"
              className="rounded-2xl border border-white/[0.12] bg-[#0c0e14]/92 shadow-[0_24px_80px_rgba(0,0,0,0.68)] backdrop-blur-xl transition-colors hover:border-white/[0.2]"
            >
              {/* Animated specular sweep line */}
              <div className="relative h-px w-full bg-white/[0.08] overflow-hidden">
                <div className="animate-border-beam h-full w-1/2 bg-gradient-to-r from-transparent via-indigo-400 to-cyan-300 opacity-85" />
              </div>

              {/* Window chrome & tabs */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] px-3.5 sm:px-4 py-3 bg-white/[0.015]">
                <div className="hidden sm:flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                </div>
                <div className="flex flex-wrap items-center gap-1 font-mono text-xs">
                  {CONSOLE_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setUserInteracted(true);
                          setActiveTab(tab.id);
                        }}
                        className={`relative inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors ${
                          active ? 'text-indigo-200' : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="heroConsoleTab"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            className="absolute inset-0 rounded-md bg-indigo-500/15 border border-indigo-400/30"
                          />
                        )}
                        <Icon className="relative z-10 h-3 w-3" />
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab body */}
              <div className="relative z-10 p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-zinc-300">
                    <Terminal className="h-4 w-4 text-cyan-400 shrink-0" />
                    <span>{currentTab.title}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-emerald-400/90 bg-emerald-500/10 border border-emerald-500/20 rounded px-2 py-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    active
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-3 font-mono text-xs sm:text-sm"
                  >
                    {currentTab.lines.map((line, idx) => (
                      <motion.div
                        key={line.key}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.22, delay: idx * 0.04 }}
                        className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 sm:px-4 py-2.5 sm:py-3 transition-colors hover:border-white/[0.14]"
                      >
                        <div className="flex items-center gap-2 text-xs text-zinc-500 mb-1">
                          <span className="text-zinc-600">0{idx + 1}</span>
                          <span className="text-indigo-300/90">{line.key}</span>
                        </div>
                        <div className="text-zinc-200 leading-relaxed break-words">{line.val}</div>
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 pt-3.5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400">
                  <span>{currentTab.footer}</span>
                  <span className="text-zinc-400">git:main</span>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Minimalist scroll indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.5 }}
          aria-label="Scroll to About section"
          className="hidden lg:inline-flex items-center gap-2 mt-14 font-mono text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/[0.1]"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </motion.span>
          <span>Scroll to explore</span>
        </motion.a>
      </div>
    </section>
  );
}
