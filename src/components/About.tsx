import { motion } from 'framer-motion';
import { GraduationCap, Code2, Cpu, Layers } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';
import { AnimatedCounter } from './AnimatedCounter';

const MINDSET_PILLARS = [
  {
    icon: Layers,
    title: 'Systems-First Backend Design',
    detail:
      'Clean relational & document schemas, modular REST routes, WebSocket/SSE event streams, and deterministic error handling.',
  },
  {
    icon: Cpu,
    title: 'Intelligent Systems & ML',
    detail:
      'Combining unsupervised ML (Isolation Forest, DBSCAN) and vector search with automated reasoning workflows where it solves real user friction.',
  },
  {
    icon: Code2,
    title: 'Strong CS Fundamentals',
    detail:
      'Grounded in Operating Systems, DBMS, Computer Networks, OOP, and Linux systems engineering.',
  },
];

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering clarity from database schema to user interface."
          description="I focus on building reliable, maintainable software products that solve measurable problems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Narrative + Mindset */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="rounded-2xl border border-white/[0.08] bg-[#0c0e14] p-6 sm:p-8 space-y-4">
              <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
                I’m an Information Technology undergraduate at{' '}
                <span className="text-white font-medium">
                  Pune Institute of Computer Technology (PICT)
                </span>{' '}
                with a <span className="text-indigo-300 font-medium">9.69 CGPA</span>, following a
                diploma in IT where I graduated with <span className="text-white font-medium">96.06%</span> and
                secured <span className="text-white font-medium">129th State Rank</span> across Maharashtra.
              </p>
              <p className="text-base sm:text-[17px] leading-relaxed text-zinc-400">
                My work spans backend-heavy full-stack applications, real-time multi-client systems,
                security tooling, and automated workflows. Across internships at{' '}
                <span className="text-zinc-200">Sumago Infotech</span> and{' '}
                <span className="text-zinc-200">AWS Cloud Club, PICT</span>, as well as national
                hackathons, I enjoy turning complex requirements into clean, testable architecture.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {MINDSET_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <SpotlightCard
                    key={pillar.title}
                    delay={idx * 0.06}
                    className="rounded-2xl border border-white/[0.08] bg-[#0c0e14]/75 p-5 transition-colors hover:border-white/[0.18]"
                  >
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300 mb-3.5">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-semibold text-white mb-2">{pillar.title}</h3>
                    <p className="text-sm leading-relaxed text-zinc-400">{pillar.detail}</p>
                  </SpotlightCard>
                );
              })}
            </div>
          </motion.div>

          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#0c0e14] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 text-sm font-mono uppercase tracking-wider text-zinc-400 mb-6">
                <GraduationCap className="h-4.5 w-4.5 text-cyan-400" />
                <span>Education</span>
              </div>

              <div className="space-y-6">
                {EDUCATION.map((edu, index) => (
                  <div
                    key={edu.institution}
                    className={`relative pl-5 ${
                      index === 0 ? 'border-l border-indigo-400/50' : 'border-l border-white/10'
                    }`}
                  >
                    <span
                      className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ${
                        index === 0
                          ? 'bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.8)]'
                          : 'bg-zinc-600'
                      }`}
                    />
                    <div className="flex items-baseline justify-between gap-2 flex-wrap">
                      <span className="font-mono text-xs text-zinc-500">{edu.duration}</span>
                      <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-0.5 font-mono text-xs text-emerald-300">
                        {edu.scoreLabel}:{' '}
                        {edu.scoreValue === '9.69' ? (
                          <AnimatedCounter to={9.69} decimals={2} />
                        ) : edu.scoreValue === '96.06%' ? (
                          <AnimatedCounter to={96.06} decimals={2} suffix="%" />
                        ) : (
                          edu.scoreValue
                        )}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-semibold text-white">{edu.degree}</h3>
                    <p className="text-sm sm:text-base text-indigo-300/90 mt-0.5">{edu.institution}</p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{edu.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 text-sm font-mono text-zinc-400">
              <span>Target Roles</span>
              <span className="text-zinc-200">SWE · Backend · Full-Stack</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
