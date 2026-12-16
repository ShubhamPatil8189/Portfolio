import { Trophy, GraduationCap, Code2, Mic } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const CATEGORY_ICON: Record<AchievementItem['category'], typeof Trophy> = {
  Hackathon: Trophy,
  Academic: GraduationCap,
  Engineering: Code2,
  Leadership: Mic,
};

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading
          index="05"
          eyebrow="Achievements & Milestones"
          title="Recognition across hackathons, academics, and internships."
          description="Highlights from national hackathons, university academics, and industry internships."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = CATEGORY_ICON[item.category];
            const isHeroCard = item.highlight;
            return (
              <SpotlightCard
                key={item.title}
                delay={idx * 0.05}
                spotlightColor={
                  isHeroCard ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.07)'
                }
                className={`group rounded-2xl border p-6 transition-colors duration-300 hover:shadow-[0_18px_50px_rgba(0,0,0,0.45)] ${
                  isHeroCard
                    ? 'border-indigo-400/25 bg-gradient-to-br from-indigo-500/[0.09] via-[#0c0e14] to-[#0c0e14] hover:border-indigo-400/45'
                    : 'border-white/[0.08] bg-[#0c0e14] hover:border-white/[0.18]'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                      isHeroCard
                        ? 'border-indigo-400/35 bg-indigo-500/15 text-indigo-200'
                        : 'border-white/[0.08] bg-white/[0.03] text-zinc-300'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                    {item.category}
                  </span>
                </div>

                <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {item.metric}
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-indigo-200/95">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{item.context}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
