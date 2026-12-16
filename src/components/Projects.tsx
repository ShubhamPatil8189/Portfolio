import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Check, Cpu } from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';
import {
  SagePreview,
  FinSensePreview,
  LogAgentPreview,
  PosCafePreview,
  InboxIQPreview,
} from './ProjectPreviews';

function renderPreview(project: ProjectItem) {
  switch (project.previewType) {
    case 'sage':
      return <SagePreview project={project} />;
    case 'finsense':
      return <FinSensePreview />;
    case 'log-agent':
      return <LogAgentPreview />;
    case 'pos-cafe':
      return <PosCafePreview />;
    case 'inbox-iq':
      return <InboxIQPreview />;
  }
}

export function Projects() {
  const [flagship, ...restProjects] = FEATURED_PROJECTS;

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading
          index="03"
          eyebrow="Selected Work"
          title="Selected systems engineered end to end."
          description="A closer look at the architectures, technical trade-offs, and products I’ve built."
        />

        {/* Flagship #1 — Largest visual presence */}
        {flagship && (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-14 rounded-3xl border border-white/[0.1] bg-gradient-to-b from-[#0e1119] to-[#0a0c12] p-5 sm:p-8 lg:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.55)] transition-colors hover:border-white/[0.18] overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-white/[0.08] overflow-hidden"
            >
              <div className="animate-border-beam h-full w-1/3 bg-gradient-to-r from-transparent via-indigo-400 to-cyan-300 opacity-75" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-indigo-400/35 bg-indigo-500/15 px-3.5 py-1 font-mono text-xs font-medium text-indigo-200">
                  {flagship.badge}
                </span>
                <span className="font-mono text-sm text-zinc-400">{flagship.category}</span>
              </div>

              <div className="flex items-center gap-2.5">
                  <a
                    href={flagship.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-sm font-medium text-zinc-100 transition-colors hover:border-white/30 hover:bg-white/[0.09]"
                  >
                  <Github className="h-3.5 w-3.5" />
                  <span>View Repository</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Large visual screenshot showcase */}
              <div className="lg:col-span-7">{renderPreview(flagship)}</div>

              {/* Technical breakdown */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {flagship.title}
                  </h3>
                  <p className="mt-2.5 text-base text-indigo-200/90 leading-relaxed">
                    {flagship.tagline}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <div className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-1.5">
                    Problem Solved
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {flagship.problem}
                  </p>
                </div>

                <ul className="space-y-2.5">
                  {flagship.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
                    >
                      <Check className="h-4 w-4 text-cyan-400 shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 border-t border-white/[0.07]">
                  <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-400 mb-2">
                    <Cpu className="h-4 w-4 text-indigo-300" />
                    <span>Engineering Depth</span>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-400">{flagship.technicalDepth}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {flagship.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Alternating Asymmetrical Product Showcases (#2 - #5) */}
        <div className="space-y-12">
          {restProjects.map((project, index) => {
            const reverse = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-white/[0.08] bg-[#0c0e14]/90 p-5 sm:p-8 transition-colors hover:border-white/[0.18] hover:shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Text Column */}
                  <div className={`lg:col-span-6 space-y-4 ${reverse ? 'lg:order-2' : ''}`}>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {project.badge && (
                        <span
                          className={`rounded-full border px-3 py-0.5 font-mono text-xs ${
                            project.liveUrl
                              ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                              : 'border-indigo-400/30 bg-indigo-500/10 text-indigo-200'
                          }`}
                        >
                          {project.badge}
                        </span>
                      )}
                      <span className="font-mono text-sm text-zinc-500">{project.category}</span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-base text-zinc-400 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                      <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 block mb-1.5">
                        Problem &amp; Architecture
                      </span>
                      <p className="text-sm leading-relaxed text-zinc-300">{project.problem}</p>
                      <p className="mt-2 text-sm leading-relaxed text-indigo-200/85">
                        {project.technicalDepth}
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {project.highlights.slice(0, 3).map((hl) => (
                        <li key={hl} className="flex items-start gap-2 text-sm text-zinc-300">
                          <Check className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 font-mono text-xs text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                      >
                        <Github className="h-4 w-4" />
                        <span>Source Code</span>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-zinc-200"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Interactive Product Preview Column */}
                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                    <TiltCard maxTilt={3} spotlightColor="rgba(34, 211, 238, 0.12)" className="rounded-2xl">
                      {renderPreview(project)}
                    </TiltCard>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
