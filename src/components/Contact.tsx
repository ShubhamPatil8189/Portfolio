import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Copy, Check, Github, Linkedin, Download, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-10 border-t border-white/[0.06] overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[380px] w-[760px] rounded-full bg-gradient-to-t from-indigo-500/[0.14] via-cyan-500/[0.06] to-transparent blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-indigo-300/90 mb-4">
            <span className="text-zinc-500">07</span>
            <span className="h-px w-6 bg-white/15" />
            <span>Contact</span>
          </span>

          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-white">
            Have an interesting problem to solve?
          </h2>

          <p className="mt-5 mx-auto max-w-2xl text-base sm:text-xl text-zinc-400 leading-relaxed">
            I’m open to competitive software engineering internships, backend / full-stack roles,
            and challenging distributed systems collaborations.
          </p>

          {/* Direct Email Action Bar */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <MagneticButton
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-base font-semibold text-slate-950 transition-colors hover:bg-zinc-100 shadow-[0_0_28px_rgba(255,255,255,0.12)]"
            >
              <Mail className="h-4.5 w-4.5" />
              <span>Send an Email</span>
              <ArrowUpRight className="h-4.5 w-4.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => void handleCopyEmail()}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-[#0c0e14] px-4 sm:px-6 py-3.5 sm:py-4 font-mono text-xs sm:text-base text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.06] max-w-full break-all"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-300">Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-zinc-400" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>

          {/* Secondary Links: LinkedIn, GitHub, Resume */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-indigo-300" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <Github className="h-4 w-4 text-zinc-200" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.resumeUrl}
              download="Shubham_Patil_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-5 py-2.5 text-sm font-medium text-indigo-200 transition-colors hover:border-indigo-400/55 hover:bg-indigo-500/20"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
