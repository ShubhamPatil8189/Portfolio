import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Maximize2,
  X,
  Activity,
  GitBranch,
  Terminal,
  UtensilsCrossed,
  Mail,
  Sparkles,
  CheckCircle2,
  Clock,
  ShieldAlert,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

export function SagePreview({ project }: { project: ProjectItem }) {
  const screenshots = project.screenshots ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const current = screenshots[activeIndex] ?? screenshots[0];

  useEffect(() => {
    if (prefersReducedMotion || paused || lightboxOpen || screenshots.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % screenshots.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, paused, lightboxOpen, screenshots.length]);

  if (!current) return null;

  return (
    <>
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="rounded-2xl border border-white/[0.1] bg-[#090b10] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.6)]"
      >
        {/* Top bar with real screenshot tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-2.5 bg-white/[0.02]">
          <div className="flex flex-wrap items-center gap-1">
            {screenshots.map((shot, i) => (
              <button
                key={shot.label}
                type="button"
                onClick={() => {
                  setPaused(true);
                  setActiveIndex(i);
                }}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-mono transition-colors ${
                  i === activeIndex ? 'text-indigo-200' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {i === activeIndex && (
                  <motion.span
                    layoutId="sageShotTab"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-indigo-500/20 border border-indigo-400/35"
                  />
                )}
                <span className="relative z-10">{shot.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Expand screenshot"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
          >
            <Maximize2 className="h-3 w-3" />
            <span className="hidden sm:inline">Expand</span>
          </button>
        </div>

        {/* Screenshot viewport */}
        <div
          onClick={() => setLightboxOpen(true)}
          className="relative aspect-[16/10] w-full bg-[#06070a] cursor-zoom-in group overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={current.src}
              src={current.src}
              alt={`${project.title} — ${current.label}`}
              loading="lazy"
              initial={{ opacity: 0.4, scale: 1.01 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.25 }}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </AnimatePresence>
        </div>

        {/* Caption bar */}
        <div className="border-t border-white/[0.07] px-4 py-3 flex items-start sm:items-center justify-between gap-3 bg-white/[0.015]">
          <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 sm:truncate">{current.caption}</p>
          <span className="font-mono text-xs text-zinc-500 shrink-0">
            {activeIndex + 1} / {screenshots.length}
          </span>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-2xl border border-white/15 bg-[#0c0e14] overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <span className="font-mono text-xs text-zinc-300">
                  {project.title} — {current.label}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close preview"
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={current.src}
                alt={`${project.title} — ${current.label}`}
                className="w-full max-h-[78vh] object-contain bg-[#06070a]"
              />
              <div className="border-t border-white/10 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-zinc-400">{current.caption}</p>
                <div className="flex flex-wrap gap-1.5">
                  {screenshots.map((s, idx) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`px-2.5 py-1 rounded text-[11px] font-mono ${
                        idx === activeIndex
                          ? 'bg-indigo-500/25 text-indigo-200 border border-indigo-400/40'
                          : 'text-zinc-400 hover:text-white border border-white/10'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function FinSensePreview() {
  const [tab, setTab] = useState<'dna' | 'twin' | 'split'>('dna');

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-[#0a0c12] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-2.5 bg-white/[0.02]">
        <div className="flex items-center gap-1.5 font-mono text-xs text-cyan-300">
          <Sparkles className="h-4 w-4" />
          <span>Gemini 2.5 Flash Engine</span>
        </div>
        <div className="flex flex-wrap gap-1 font-mono text-xs">
          {[
            { id: 'dna', label: 'Spend DNA' },
            { id: 'twin', label: 'Financial Twin' },
            { id: 'split', label: 'Group Split' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as 'dna' | 'twin' | 'split')}
              className={`relative rounded-md px-2.5 py-1 transition-colors ${
                tab === item.id ? 'text-cyan-200' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {tab === item.id && (
                <motion.span
                  layoutId="finsenseTab"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-cyan-500/15 border border-cyan-400/35"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <AnimatePresence mode="wait">
          {tab === 'dna' && (
            <motion.div
              key="dna"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-5 gap-4 items-center"
            >
              <div className="sm:col-span-2 overflow-hidden rounded-xl border border-white/[0.08] bg-black">
                <img
                  src="/projects/finsense-spend-dna.png"
                  alt="FinSense Spend DNA visual"
                  loading="lazy"
                  className="h-44 w-full object-cover"
                />
              </div>
              <div className="sm:col-span-3 space-y-2.5">
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                  <div className="text-xs font-mono text-zinc-500">Behavioral Classification</div>
                  <div className="mt-1 text-base font-semibold text-white">
                    Mood-Tagged Expense Correlation
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                    Profiles habits across Frugal Saver, Frequent Buyer, Big Spender, and Emotional
                    Spender archetypes.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-zinc-300">
                    Waste Scanner: <span className="text-amber-300">Recurring &amp; Dupes</span>
                  </div>
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-zinc-300">
                    Auth: <span className="text-emerald-300">JWT + OTP</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {tab === 'twin' && (
            <motion.div
              key="twin"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                <span>Simulation Horizon: 3 – 24 Months</span>
                <span className="text-cyan-300">What-If Cashflow</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { horizon: '3 Mo', desc: 'Short-term buffer' },
                  { horizon: '12 Mo', desc: 'Goal milestone' },
                  { horizon: '24 Mo', desc: 'Long-term runway' },
                ].map((h) => (
                  <div
                    key={h.horizon}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3"
                  >
                    <div className="font-mono text-xs text-cyan-300">{h.horizon}</div>
                    <div className="mt-1 text-xs text-zinc-300">{h.desc}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-black/30 px-3 py-2">
                <svg viewBox="0 0 260 44" className="w-full h-10 overflow-visible" aria-hidden="true">
                  <motion.path
                    d="M 4 36 C 48 34, 72 22, 120 24 C 165 26, 200 10, 256 6"
                    fill="none"
                    stroke="url(#twinGrad)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.3 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <defs>
                    <linearGradient id="twinGrad" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#818CF8" />
                      <stop offset="1" stopColor="#22D3EE" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="rounded-xl border border-indigo-400/20 bg-indigo-500/[0.06] p-3 text-xs text-zinc-300">
                Models income changes, major purchases, and daily budget nudges via{' '}
                <code className="font-mono text-indigo-200">simulation.service.js</code>.
              </div>
            </motion.div>
          )}

          {tab === 'split' && (
            <motion.div
              key="split"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <div className="text-xs font-mono text-zinc-400">
                Minimum-Transaction Group Settlement Engine
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 space-y-2 font-mono text-xs">
                <div className="flex items-center justify-between text-zinc-300">
                  <span>Controller</span>
                  <span className="text-indigo-300">group.controller.js</span>
                </div>
                <div className="flex items-center justify-between text-zinc-300">
                  <span>Algorithm</span>
                  <span className="text-emerald-300">Net-balance greedy matching</span>
                </div>
                <div className="text-[11px] text-zinc-400 pt-1 border-t border-white/[0.06]">
                  Reduces multi-party group IOUs into the minimum number of transfers required to
                  settle balances.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const LOG_STAGES = [
  {
    id: 'parse',
    label: '1. Parse',
    module: 'processing/parser.py',
    detail: 'Normalizes JSON, Syslog, Apache/Nginx, and regex-extracted generic logs.',
  },
  {
    id: 'anomaly',
    label: '2. Anomaly ML',
    module: 'ml/anomaly.py',
    detail: 'Scikit-learn Isolation Forest scores anomalous bursts alongside MiniLM-L6-v2 embeddings.',
  },
  {
    id: 'cluster',
    label: '3. Correlate',
    module: 'correlation/correlator.py',
    detail: 'Groups co-occurring anomalies across configurable time windows using DBSCAN clustering.',
  },
  {
    id: 'vector',
    label: '4. ChromaDB',
    module: 'vector_store/chroma_store.py',
    detail: 'Retrieves semantically similar historical incidents for grounded troubleshooting context.',
  },
  {
    id: 'rca',
    label: '5. LangGraph',
    module: 'agent/rca_agent.py',
    detail: '5-node LangGraph reasoning workflow generates structured RCA reports via Ollama or OpenAI.',
  },
];

export function LogAgentPreview() {
  const [stageIdx, setStageIdx] = useState(0);
  const [manual, setManual] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const current = LOG_STAGES[stageIdx];

  useEffect(() => {
    if (prefersReducedMotion || manual) return;
    const timer = window.setInterval(() => {
      setStageIdx((i) => (i + 1) % LOG_STAGES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, manual]);

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-[#0a0c12] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-2.5 bg-white/[0.02]">
        <div className="flex items-center gap-2 font-mono text-xs text-indigo-300">
          <Activity className="h-4 w-4 animate-pulse" />
          <span>FastAPI + LangGraph RCA Pipeline</span>
        </div>
        <span className="font-mono text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded px-2 py-0.5">
          WS /progress
        </span>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {LOG_STAGES.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => {
                setManual(true);
                setStageIdx(idx);
              }}
              className={`relative rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                idx === stageIdx ? 'text-indigo-100' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {idx === stageIdx && (
                <motion.span
                  layoutId="logAgentStageTab"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-lg border border-indigo-400/45 bg-indigo-500/20"
                />
              )}
              <span className="relative z-10">{st.label}</span>
            </button>
          ))}
        </div>

        {/* Animated stage progress bar */}
        <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
            animate={{ width: `${((stageIdx + 1) / LOG_STAGES.length) * 100}%` }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 space-y-2.5"
          >
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 text-cyan-300">
                <Terminal className="h-3.5 w-3.5" />
                {current.module}
              </span>
              <span className="text-zinc-500">Stage {stageIdx + 1}/5</span>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">{current.detail}</p>
          </motion.div>
        </AnimatePresence>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-xs">
          <div className="rounded-lg border border-white/[0.06] bg-white/[0.015] px-3 py-2 text-zinc-400">
            DB: <span className="text-zinc-200">Motor Mongo</span>
          </div>
          <div className="rounded-lg border border-white/[0.06] bg-white/[0.015] px-3 py-2 text-zinc-400">
            Vector: <span className="text-zinc-200">ChromaDB</span>
          </div>
          <div className="rounded-lg border border-white/[0.06] bg-white/[0.015] px-3 py-2 text-zinc-400">
            Infra: <span className="text-zinc-200">Docker Compose</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const POS_MODES = [
  {
    id: 'pos',
    label: 'Cashier POS',
    route: '/api/orders + /api/payments',
    points: [
      'Modular catalog with product variants, custom extras, and tax calculation',
      'Interactive floor grid (Available, Reserved, Self-Order, Occupied) with auto-release worker',
      'Razorpay SDK signature verification + dynamic UPI QR checkout',
    ],
  },
  {
    id: 'kds',
    label: 'Kitchen Display (KDS)',
    route: '/api/kitchen + Socket.IO',
    points: [
      'Sub-second WebSocket ticket dispatch directly from cashier and QR self-orders',
      'Per-item prep progress synced live back to front-of-house terminals',
      'Category-based station routing across Ground & First Floor sessions',
    ],
  },
  {
    id: 'cfd',
    label: 'Customer Display (CFD)',
    route: '/api/customer-display + Reports',
    points: [
      'Dedicated socket-driven customer screen showing live cart & payment QR',
      'Real-time order readiness status transitions',
      'PDFKit invoices & ExcelJS compiled sales spreadsheets for admins',
    ],
  },
];

export function PosCafePreview() {
  const [mode, setMode] = useState(POS_MODES[0].id);
  const current = POS_MODES.find((m) => m.id === mode) ?? POS_MODES[0];

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-[#0a0c12] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-2.5 bg-white/[0.02]">
        <div className="flex items-center gap-2 font-mono text-xs text-amber-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-65" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
          </span>
          <UtensilsCrossed className="h-4 w-4" />
          <span>Socket.IO 3-Interface Sync</span>
        </div>
        <div className="flex gap-1 font-mono text-xs">
          {POS_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`relative rounded-md px-2.5 py-1 transition-colors ${
                m.id === mode ? 'text-amber-200' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {m.id === mode && (
                <motion.span
                  layoutId="posModeTab"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-amber-500/15 border border-amber-400/35"
                />
              )}
              <span className="relative z-10">{m.label.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <h4 className="text-base font-semibold text-white">{current.label}</h4>
              <span className="font-mono text-xs text-zinc-400 break-all">{current.route}</span>
            </div>
            <ul className="space-y-2">
              {current.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2 text-sm text-zinc-300 leading-relaxed">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zinc-400">
          <span>17 REST Route Groups · Prisma ORM</span>
          <span className="text-indigo-300">MySQL / TiDB Cloud</span>
        </div>
      </div>
    </div>
  );
}

const INBOX_THREADS = [
  {
    provider: 'Gmail API',
    priority: 'URGENT',
    color: 'text-rose-300 border-rose-400/30 bg-rose-500/10',
    subject: 'Production deployment review & API key rotation',
    extracted: 'Extracted Task: Confirm rollout checklist before 5:00 PM',
  },
  {
    provider: 'Microsoft Graph',
    priority: 'IMPORTANT',
    color: 'text-amber-300 border-amber-400/30 bg-amber-500/10',
    subject: 'Architecture sync invite — Cloud Club sprint',
    extracted: 'Extracted Event: Calendar invite parsed automatically',
  },
  {
    provider: 'Gmail API',
    priority: 'LOW',
    color: 'text-zinc-400 border-white/10 bg-white/[0.03]',
    subject: 'Weekly developer digest newsletter',
    extracted: 'Rule Match: Scheduled for auto-retention cleanup daemon',
  },
];

export function InboxIQPreview() {
  const [selected, setSelected] = useState(0);

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-[#0a0c12] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-2.5 bg-white/[0.02]">
        <div className="flex items-center gap-2 font-mono text-xs text-indigo-300">
          <Mail className="h-4 w-4" />
          <span>InBox_IQ · Unified SSE Stream</span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-65" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          AES-256-GCM OAuth2
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-2.5">
        {INBOX_THREADS.map((item, idx) => (
          <motion.button
            key={item.subject}
            type="button"
            onClick={() => setSelected(idx)}
            whileHover={{ x: 4 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className={`w-full text-left rounded-xl border p-3 transition-colors ${
              selected === idx
                ? 'border-indigo-400/40 bg-indigo-500/[0.07]'
                : 'border-white/[0.07] bg-white/[0.02] hover:border-white/15'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className={`rounded px-2 py-0.5 font-mono text-[11px] border ${item.color}`}>
                {item.priority}
              </span>
              <span className="font-mono text-xs text-zinc-500">{item.provider}</span>
            </div>
            <div className="text-sm font-medium text-zinc-100">{item.subject}</div>
            <div className="mt-1.5 flex items-center gap-1.5 text-xs text-zinc-400">
              {idx === 0 ? (
                <ShieldAlert className="h-3 w-3 text-rose-300 shrink-0" />
              ) : idx === 1 ? (
                <Clock className="h-3 w-3 text-amber-300 shrink-0" />
              ) : (
                <GitBranch className="h-3 w-3 text-zinc-500 shrink-0" />
              )}
              <span>{item.extracted}</span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
