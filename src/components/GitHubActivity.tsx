import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, ExternalLink, RefreshCw, Code2 } from 'lucide-react';
import {
  PROFILE,
  FALLBACK_GITHUB_REPOS,
  VERIFIED_REPO_HIGHLIGHTS,
  type RepoArchiveFallback,
} from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { AnimatedCounter } from './AnimatedCounter';

interface GitHubUserSummary {
  public_repos: number;
  followers: number;
  html_url: string;
}

const CACHE_KEY = 'sp_github_snapshot_v2';
const CACHE_TTL_MS = 15 * 60 * 1000;

const HIDDEN_REPOS = new Set(['student_task_manager']);

const LANG_COLORS: Record<string, string> = {
  JavaScript: 'bg-amber-400',
  Python: 'bg-sky-400',
  TypeScript: 'bg-indigo-400',
  Kotlin: 'bg-purple-400',
  Other: 'bg-zinc-500',
};

export function GitHubActivity() {
  const [repos, setRepos] = useState<RepoArchiveFallback[]>(FALLBACK_GITHUB_REPOS);
  const [userSummary, setUserSummary] = useState<GitHubUserSummary>({
    public_repos: 14,
    followers: 1,
    html_url: PROFILE.githubUrl,
  });
  const [dataSource, setDataSource] = useState<'live' | 'cached' | 'verified-snapshot'>('verified-snapshot');
  const [langFilter, setLangFilter] = useState<string>('All');
  const [loading, setLoading] = useState(false);

  const fetchGitHub = async (force = false) => {
    try {
      if (!force) {
        const raw = localStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.repos)) {
            setRepos(parsed.repos);
            if (parsed.user) setUserSummary(parsed.user);
            setDataSource('cached');
            return;
          }
        }
      }

      setLoading(true);
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${PROFILE.githubUsername}`),
        fetch(`https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        setDataSource('verified-snapshot');
        return;
      }

      const userJson = await userRes.json();
      const reposJson = await reposRes.json();

      if (Array.isArray(reposJson)) {
        const cleanRepos: RepoArchiveFallback[] = reposJson
          .filter(
            (r) =>
              r.name !== PROFILE.githubUsername &&
              !r.name.toLowerCase().includes('doosl') &&
              !HIDDEN_REPOS.has(r.name.toLowerCase())
          )
          .map((r) => ({
            name: r.name,
            description: r.description || VERIFIED_REPO_HIGHLIGHTS[r.name] || 'Public repository on GitHub.',
            html_url: r.html_url,
            homepage: r.homepage || null,
            language: r.language || null,
            stargazers_count: r.stargazers_count ?? 0,
            forks_count: r.forks_count ?? 0,
            pushed_at: r.pushed_at,
          }));

        const cleanUser: GitHubUserSummary = {
          public_repos: userJson.public_repos ?? cleanRepos.length,
          followers: userJson.followers ?? 0,
          html_url: userJson.html_url || PROFILE.githubUrl,
        };

        setRepos(cleanRepos);
        setUserSummary(cleanUser);
        setDataSource('live');
        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ timestamp: Date.now(), user: cleanUser, repos: cleanRepos })
        );
      }
    } catch {
      setDataSource('verified-snapshot');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchGitHub(false);
  }, []);

  const languageBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const repo of repos) {
      const lang = repo.language || 'Other';
      counts[lang] = (counts[lang] || 0) + 1;
    }
    const total = repos.length || 1;
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([lang, count]) => ({
        lang,
        count,
        pct: Math.round((count / total) * 100),
      }));
  }, [repos]);

  const filterTabs = useMemo(() => {
    const langs = Array.from(new Set(repos.map((r) => r.language).filter(Boolean))) as string[];
    return ['All', ...langs];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const base = langFilter === 'All' ? repos : repos.filter((r) => r.language === langFilter);
    return base.slice(0, 9);
  }, [repos, langFilter]);

  return (
    <section
      id="github"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <SectionHeading
              index="06"
              eyebrow="GitHub & Open Source"
              title="Public repositories and active engineering footprint."
              description="Open-source repositories, recent builds, and primary languages across my GitHub profile."
            />
          </div>

          <div className="flex items-center gap-2.5 md:mb-16">
            <button
              type="button"
              onClick={() => void fetchGitHub(true)}
              disabled={loading}
              aria-label="Refresh GitHub data"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm font-mono text-zinc-300 transition-colors hover:border-white/25 hover:text-white disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              <span>
                {dataSource === 'live' || dataSource === 'cached'
                  ? 'Synced'
                  : 'Refresh'}
              </span>
            </button>

            <a
              href={userSummary.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-zinc-200"
            >
              <Github className="h-4 w-4" />
              <span>@{PROFILE.githubUsername}</span>
            </a>
          </div>
        </div>

        {/* Summary & Language Distribution Bar */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#0c0e14] p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 flex flex-wrap items-center gap-5 sm:gap-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Public Repos
                </div>
                <div className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
                  <AnimatedCounter to={userSummary.public_repos} />
                </div>
              </div>
              <div className="h-10 w-px bg-white/10" />
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Featured Archive
                </div>
                <div className="mt-1 font-display text-3xl sm:text-4xl font-bold text-indigo-300">
                  <AnimatedCounter to={repos.length} />
                </div>
              </div>
            </div>

            <div className="md:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-mono text-zinc-400 mb-2">
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="h-4 w-4 text-cyan-400" />
                  Primary Repository Languages
                </span>
                <span>Across public repositories</span>
              </div>

              {/* Stacked language bar */}
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                {languageBreakdown.map((item, i) => (
                  <motion.div
                    key={item.lang}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.pct}%` }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    title={`${item.lang}: ${item.count} repos (${item.pct}%)`}
                    className={LANG_COLORS[item.lang] ?? LANG_COLORS.Other}
                  />
                ))}
              </div>

              <div className="mt-3 flex flex-wrap gap-4 text-sm font-mono text-zinc-300">
                {languageBreakdown.map((item) => (
                  <span key={item.lang} className="inline-flex items-center gap-1.5">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        LANG_COLORS[item.lang] ?? LANG_COLORS.Other
                      }`}
                    />
                    <span>{item.lang}</span>
                    <span className="text-zinc-500">({item.count})</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Language filter */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {filterTabs.map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLangFilter(lang)}
              className={`relative rounded-full px-3.5 py-1.5 text-sm font-mono transition-colors ${
                langFilter === lang ? 'text-indigo-100' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {langFilter === lang && (
                <motion.span
                  layoutId="githubLangPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full border border-indigo-400/40 bg-indigo-500/15"
                />
              )}
              <span className="relative z-10">{lang}</span>
            </button>
          ))}
        </div>

        {/* Repository Grid (includes TransitOps, Civic-Voice, Ingredisense-, ExpenseManager) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredRepos.map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.35, delay: idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0c0e14] p-5 transition-colors hover:border-white/[0.2] hover:bg-[#10131c]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-mono text-base font-semibold text-white group-hover:text-indigo-300 transition-colors break-all">
                    {repo.name}
                  </h3>
                  <ExternalLink className="h-4 w-4 text-zinc-500 group-hover:text-zinc-200 shrink-0 mt-0.5" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 line-clamp-3">
                  {repo.description}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-400">
                <div className="flex items-center gap-3">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5 text-zinc-300">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          LANG_COLORS[repo.language] ?? LANG_COLORS.Other
                        }`}
                      />
                      {repo.language}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3 w-3" />
                    {repo.forks_count}
                  </span>
                </div>

                {repo.homepage && (
                  <span className="text-emerald-400/90">Live</span>
                )}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
