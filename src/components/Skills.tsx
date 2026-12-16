import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Layout, Database, BrainCircuit, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const CATEGORY_ICONS: Record<string, typeof Code> = {
  languages: Code,
  backend: Server,
  frontend: Layout,
  databases: Database,
  ml: BrainCircuit,
  devops: Wrench,
};

const MARQUEE_ROW_1 = [
  'Java',
  'Python',
  'TypeScript',
  'JavaScript',
  'C++',
  'Node.js',
  'Express.js',
  'FastAPI',
  'Flask',
  'React.js',
  'Tailwind CSS',
];

const MARQUEE_ROW_2 = [
  'PostgreSQL',
  'MongoDB',
  'MySQL',
  'TiDB Cloud',
  'Prisma',
  'Socket.IO',
  'Docker',
  'GitHub Actions',
  'Kubernetes',
  'LangGraph',
  'ChromaDB',
];

export function Skills() {
  const [selected, setSelected] = useState<string>('all');

  const visibleCategories =
    selected === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selected);

  return (
    <section id="skills" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <SectionHeading
              index="02"
              eyebrow="Technical Stack"
              title="Core languages, frameworks, and infrastructure."
              description="The stack I use to design APIs, build responsive interfaces, and ship reliable software."
            />
          </div>

          {/* Interactive category filter */}
          <div className="flex flex-wrap gap-1.5 md:mb-16" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selected === 'all'}
              onClick={() => setSelected('all')}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                selected === 'all' ? 'text-indigo-100' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {selected === 'all' && (
                <motion.span
                  layoutId="skillFilterPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full border border-indigo-400/40 bg-indigo-500/15"
                />
              )}
              <span className="relative z-10">All Stack</span>
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected === cat.id}
                onClick={() => setSelected(cat.id)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  selected === cat.id ? 'text-indigo-100' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {selected === cat.id && (
                  <motion.span
                    layoutId="skillFilterPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-indigo-400/40 bg-indigo-500/15"
                  />
                )}
                <span className="relative z-10">{cat.title.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Continuous Kinetic Stack Marquee */}
        <div
          aria-hidden="true"
          className="marquee-track mb-10 space-y-2.5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        >
          <div className="flex w-max gap-3 animate-marquee-left">
            {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((tech, i) => (
              <span
                key={`r1-${i}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0c0e14] px-4 py-1.5 font-mono text-xs sm:text-sm text-zinc-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400/80" />
                {tech}
              </span>
            ))}
          </div>
          <div className="flex w-max gap-3 animate-marquee-right">
            {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((tech, i) => (
              <span
                key={`r2-${i}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0c0e14] px-4 py-1.5 font-mono text-xs sm:text-sm text-zinc-400"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80" />
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div
          className={`grid gap-5 ${
            selected === 'all' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1 max-w-3xl'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code;
            return (
              <SpotlightCard
                key={category.id}
                delay={idx * 0.04}
                className="group rounded-2xl border border-white/[0.08] bg-[#0c0e14] p-6 transition-colors duration-300 hover:border-white/[0.18]"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-indigo-300 transition-colors group-hover:border-indigo-400/30 group-hover:bg-indigo-500/10">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <span className="font-mono text-xs text-zinc-500">
                    {category.skills.length} tools
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed mb-5">
                  {category.subtitle}
                </p>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2, scale: 1.02 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-1.5 text-sm font-medium text-zinc-200 transition-colors hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
