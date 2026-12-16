import { motion } from 'framer-motion';
import { Briefcase, Award, ArrowRight } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-10 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Hands-on engineering across cloud automation and mobile systems."
          description="Practical internship delivery building real-time APIs, intelligent email workflows, and native Android applications."
        />

        <div className="relative space-y-8">
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block absolute left-[19px] top-4 bottom-4 w-px origin-top bg-gradient-to-b from-indigo-400/60 via-white/15 to-transparent"
          />
          {EXPERIENCES.map((exp, index) => (
            <div key={`${exp.company}-${exp.role}`} className="relative md:pl-14">
              {/* Timeline node */}
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="hidden md:flex absolute left-0 top-6 h-10 w-10 items-center justify-center rounded-full border border-indigo-400/35 bg-[#0c0e14] text-indigo-300 shadow-[0_0_20px_rgba(99,102,241,0.2)]"
              >
                <Briefcase className="h-4 w-4" />
              </motion.div>

              <SpotlightCard
                delay={index * 0.08}
                className="rounded-2xl border border-white/[0.08] bg-[#0c0e14] p-6 sm:p-8 transition-colors hover:border-white/[0.18]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-5 border-b border-white/[0.07]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {exp.role}
                      </h3>
                      <span className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-0.5 font-mono text-xs text-zinc-300">
                        {exp.stackTag}
                      </span>
                    </div>
                    <p className="mt-1 text-base font-medium text-indigo-300">{exp.company}</p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5">
                    <span className="font-mono text-sm text-zinc-400">{exp.duration}</span>
                    {exp.recognition && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-200">
                        <Award className="h-3.5 w-3.5" />
                        {exp.recognition}
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-5 text-base leading-relaxed text-zinc-300">{exp.summary}</p>

                <ul className="mt-4 space-y-2.5">
                  {exp.contributions.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-400 leading-relaxed"
                    >
                      <ArrowRight className="h-4 w-4 text-indigo-400 shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.07] bg-white/[0.025] px-3 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
