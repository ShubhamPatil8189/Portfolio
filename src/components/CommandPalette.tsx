import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  ArrowRight,
  Download,
  Copy,
  Check,
  Github,
  Linkedin,
  ExternalLink,
  X,
} from 'lucide-react';
import { FEATURED_PROJECTS, PROFILE } from '../data/portfolioData';

interface CommandAction {
  id: string;
  group: 'Navigate' | 'Actions' | 'Projects';
  label: string;
  hint?: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export function CommandPalette({ open, onClose, onOpen }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const actions = useMemo<CommandAction[]>(() => {
    const navItems: CommandAction[] = [
      { id: 'nav-home', group: 'Navigate', label: 'Home', hint: '#home', run: () => scrollToSection('home') },
      { id: 'nav-about', group: 'Navigate', label: 'About & Education', hint: '#about', run: () => scrollToSection('about') },
      { id: 'nav-skills', group: 'Navigate', label: 'Technical Stack', hint: '#skills', run: () => scrollToSection('skills') },
      { id: 'nav-projects', group: 'Navigate', label: 'Selected Projects', hint: '#projects', run: () => scrollToSection('projects') },
      { id: 'nav-exp', group: 'Navigate', label: 'Experience', hint: '#experience', run: () => scrollToSection('experience') },
      { id: 'nav-ach', group: 'Navigate', label: 'Achievements', hint: '#achievements', run: () => scrollToSection('achievements') },
      { id: 'nav-gh', group: 'Navigate', label: 'GitHub & Open Source', hint: '#github', run: () => scrollToSection('github') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact', hint: '#contact', run: () => scrollToSection('contact') },
    ];

    const quickActions: CommandAction[] = [
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume (PDF)',
        hint: 'Shubham_Patil_Resume.pdf',
        run: () => {
          const a = document.createElement('a');
          a.href = PROFILE.resumeUrl;
          a.download = 'Shubham_Patil_Resume.pdf';
          a.click();
          onClose();
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: copied ? 'Email Copied!' : 'Copy Email Address',
        hint: PROFILE.email,
        run: () => {
          void navigator.clipboard.writeText(PROFILE.email);
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            onClose();
          }, 750);
        },
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub Profile',
        hint: '@ShubhamPatil8189',
        run: () => {
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com',
        run: () => {
          window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    const projectActions: CommandAction[] = FEATURED_PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      hint: p.liveUrl ? 'Live + Repo' : 'GitHub Repo',
      run: () => {
        window.open(p.liveUrl ?? p.githubUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    }));

    return [...quickActions, ...navItems, ...projectActions];
  }, [copied, onClose]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    onClose();
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || (a.hint && a.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
        else onOpen();
        return;
      }
      if (!open) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].run();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, onOpen, filtered, activeIdx]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const renderIcon = (action: CommandAction) => {
    if (action.id === 'act-resume') return <Download className="h-4 w-4 text-indigo-300" />;
    if (action.id === 'act-email')
      return copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-zinc-400" />;
    if (action.id === 'act-github') return <Github className="h-4 w-4 text-zinc-300" />;
    if (action.id === 'act-linkedin') return <Linkedin className="h-4 w-4 text-indigo-300" />;
    if (action.group === 'Projects') return <ExternalLink className="h-4 w-4 text-cyan-300" />;
    return <ArrowRight className="h-4 w-4 text-zinc-500" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-md pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command menu"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-white/[0.14] bg-[#0c0e14]/95 shadow-[0_32px_100px_rgba(0,0,0,0.75)] overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 text-zinc-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open project, copy email..."
                className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                className="rounded-lg p-1 text-zinc-400 hover:bg-white/[0.06] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-zinc-500">
                  No matching commands.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={item.run}
                      className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        active ? 'bg-indigo-500/15 text-white' : 'text-zinc-300 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {renderIcon(item)}
                        <span className="text-sm font-medium truncate">{item.label}</span>
                      </div>
                      {item.hint && (
                        <span className="font-mono text-xs text-zinc-500 shrink-0">{item.hint}</span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            <div className="border-t border-white/[0.07] px-4 py-2.5 flex items-center justify-between font-mono text-[11px] text-zinc-500 bg-white/[0.015]">
              <span>↑↓ navigate · ↵ select</span>
              <span>esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
